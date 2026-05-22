"""Depth Anything V2 Base 모델을 사용한 depth map 추정 서비스."""

from __future__ import annotations

import io
import logging
from typing import Optional

import numpy as np
import torch
from PIL import Image
from transformers import AutoImageProcessor, AutoModelForDepthEstimation

_processor: Optional[AutoImageProcessor] = None
_model: Optional[AutoModelForDepthEstimation] = None
_MODEL_ID = "depth-anything/Depth-Anything-V2-Base-hf"
logger = logging.getLogger(__name__)


def _get_device() -> str:
    if torch.cuda.is_available():
        return "cuda"
    if torch.backends.mps.is_available():
        return "mps"
    return "cpu"


def _load_model() -> tuple[AutoImageProcessor, AutoModelForDepthEstimation]:
    global _processor, _model
    if _processor is None or _model is None:
        device = _get_device()
        print(f"[depth] Loading Depth Anything V2 Base model on device={device} ...", flush=True)
        _processor = AutoImageProcessor.from_pretrained(
            _MODEL_ID,
            local_files_only=True,
        )
        _model = AutoModelForDepthEstimation.from_pretrained(
            _MODEL_ID,
            local_files_only=True,
        )
        _model = _model.to(device)
        _model.eval()
        print(f"[depth] ✅ Depth Anything V2 Base loaded successfully on {device}", flush=True)
    return _processor, _model


def _estimate_depth_fallback(image: Image.Image) -> np.ndarray:
    """모델이 없을 때 사용하는 빠른 fallback depth.

    밝기와 저주파 정보를 섞어 단순한 depth-like map을 만든다.
    정확도는 낮지만 편집 흐름이 멈추는 문제는 피할 수 있다.
    """
    from PIL import ImageFilter

    gray = image.convert("L").filter(ImageFilter.GaussianBlur(radius=6))
    depth_array = np.array(gray, dtype=np.float32)

    d_min, d_max = depth_array.min(), depth_array.max()
    if d_max > d_min:
      depth_array = (depth_array - d_min) / (d_max - d_min) * 255.0
    else:
      depth_array = np.zeros_like(depth_array, dtype=np.float32)

    return depth_array.astype(np.uint8)


def estimate_depth(image_bytes: bytes) -> bytes:
    """이미지의 depth map을 추정하여 grayscale PNG bytes를 반환한다.

    반환값은 0~255로 정규화된 grayscale PNG이다.
    밝을수록 카메라에 가까운 영역이다.
    """
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    try:
        processor, model = _load_model()

        inputs = processor(images=image, return_tensors="pt")

        device = _get_device()
        inputs = {k: v.to(device) for k, v in inputs.items()}

        with torch.no_grad():
            outputs = model(**inputs)
            predicted_depth = outputs.predicted_depth

        depth = predicted_depth.squeeze().cpu().numpy()
        depth_image = Image.fromarray(depth).resize(image.size, Image.BILINEAR)
        depth_array = np.array(depth_image, dtype=np.float32)

        d_min, d_max = depth_array.min(), depth_array.max()
        if d_max > d_min:
            depth_normalized = ((depth_array - d_min) / (d_max - d_min) * 255).astype(np.uint8)
        else:
            depth_normalized = np.zeros_like(depth_array, dtype=np.uint8)
        print(
            f"[depth] 🎯 Depth Anything V2 generated depth map "
            f"(size={image.size[0]}x{image.size[1]}, range={float(d_min):.2f}~{float(d_max):.2f})",
            flush=True,
        )
    except Exception as exc:
        print(f"[depth] ⚠️ Depth model unavailable, using FALLBACK depth map: {exc}", flush=True)
        depth_normalized = _estimate_depth_fallback(image)

    # Gaussian blur — uint8(L 모드)로 변환 후 적용 (F 모드는 GaussianBlur 미지원)
    from PIL import ImageFilter
    depth_l = Image.fromarray(depth_normalized, mode="L")
    depth_l = depth_l.filter(ImageFilter.GaussianBlur(radius=2))
    depth_normalized = np.array(depth_l)

    result = Image.fromarray(depth_normalized, mode="L")
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    return buf.getvalue()


def compute_normal_map(image_bytes: bytes) -> bytes:
    """원본 사진 bytes → RGB normal map PNG bytes.

    원본 이미지를 grayscale로 변환 후 Sobel 필터로 표면 법선 벡터를 RGB로 인코딩한다.
    R=nx, G=ny, B=nz (-1..1 → 0..255 매핑).
    밝은 곳(128)이 법선이 카메라 방향을 가리키는 평탄한 면이다.
    """
    from PIL import ImageFilter
    depth_img = Image.open(io.BytesIO(image_bytes)).convert("L")
    # Gaussian 블러로 노이즈 제거 → 부드러운 법선 벡터 생성
    depth_img = depth_img.filter(ImageFilter.GaussianBlur(radius=4))
    depth = np.array(depth_img, dtype=np.float32) / 255.0

    # 3×3 Sobel 필터 (numpy로 직접 구현, scipy/OpenCV 불필요)
    pad = np.pad(depth, 1, mode="edge")
    dzdx = (
        -pad[:-2, :-2] - 2 * pad[1:-1, :-2] - pad[2:, :-2]
        + pad[:-2, 2:] + 2 * pad[1:-1, 2:] + pad[2:, 2:]
    )
    dzdy = (
        -pad[:-2, :-2] - 2 * pad[:-2, 1:-1] - pad[:-2, 2:]
        + pad[2:, :-2] + 2 * pad[2:, 1:-1] + pad[2:, 2:]
    )

    # 표면 법선: n = normalize(-dzdx, -dzdy, 1/scale)
    # scale이 낮을수록 법선이 depth gradient에 더 민감하게 반응
    z_scale = 5.0
    nx = -dzdx
    ny = -dzdy
    nz = np.ones_like(nx) / z_scale

    length = np.sqrt(nx ** 2 + ny ** 2 + nz ** 2)
    length = np.maximum(length, 1e-6)
    nx /= length
    ny /= length
    nz /= length

    # RGB 인코딩: -1..1 → 0..255
    r = np.clip(nx * 127.5 + 127.5, 0, 255).astype(np.uint8)
    g = np.clip(ny * 127.5 + 127.5, 0, 255).astype(np.uint8)
    b = np.clip(nz * 127.5 + 127.5, 0, 255).astype(np.uint8)

    normal_img = np.stack([r, g, b], axis=-1)
    result = Image.fromarray(normal_img, mode="RGB")
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    return buf.getvalue()
