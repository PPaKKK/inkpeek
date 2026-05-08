"""MediaPipe Multi-class Selfie Segmenter를 사용한 피부 마스크 생성 서비스.

처리 흐름:
1. MediaPipe Multi-class Selfie Segmenter로 카테고리 분류
   - 0: background, 1: hair, 2: body-skin, 3: face-skin, 4: clothes, 5: others
2. category 2(body-skin) + 3(face-skin) 픽셀 추출
3. morphology + gaussian blur 후처리로 경계 보완

모델 파일: selfie_multiclass_256x256.tflite
  다운로드: https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite
  배치 위치: apps/worker/ (worker 실행 루트)
"""

from __future__ import annotations

import io
import os

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
from PIL import Image

_segmenter: vision.ImageSegmenter | None = None
_MODEL_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "selfie_multiclass_256x256.tflite")
)

_CATEGORY_BODY_SKIN = 2
_CATEGORY_FACE_SKIN = 3


def _load_segmenter() -> vision.ImageSegmenter:
    global _segmenter
    if _segmenter is None:
        base_options = python.BaseOptions(
            model_asset_path=_MODEL_PATH,
            delegate=python.BaseOptions.Delegate.CPU,
        )
        options = vision.ImageSegmenterOptions(
            base_options=base_options,
            running_mode=vision.RunningMode.IMAGE,
            output_category_mask=True,
        )
        _segmenter = vision.ImageSegmenter.create_from_options(options)
    return _segmenter


def create_skin_mask(image_bytes: bytes) -> bytes:
    """피부 영역만 포함한 마스크를 생성하여 RGBA PNG bytes를 반환한다.

    MediaPipe Multi-class Selfie Segmenter로 body-skin(2) + face-skin(3) 카테고리를 직접 추출한다.
    반환값: RGBA PNG (피부 영역 alpha=255, 비피부 alpha=0)
    """
    segmenter = _load_segmenter()

    pil_image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image_rgb = np.array(pil_image)
    h, w = image_rgb.shape[:2]

    mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=image_rgb)
    segmentation_result = segmenter.segment(mp_image)

    # category_mask: uint8 (h, w) — 각 픽셀의 카테고리 인덱스
    category_mask = segmentation_result.category_mask.numpy_view()

    skin_mask = np.where(
        (category_mask == _CATEGORY_BODY_SKIN) | (category_mask == _CATEGORY_FACE_SKIN),
        np.uint8(255),
        np.uint8(0),
    )

    # morphology 후처리 (256x256 모델의 경계 거칠음 보완)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    skin_mask = cv2.morphologyEx(skin_mask, cv2.MORPH_OPEN, kernel, iterations=1)
    skin_mask = cv2.morphologyEx(skin_mask, cv2.MORPH_CLOSE, kernel, iterations=3)
    skin_mask = cv2.GaussianBlur(skin_mask, (11, 11), 0)
    _, skin_mask = cv2.threshold(skin_mask, 127, 255, cv2.THRESH_BINARY)

    # PixiJS 마스킹은 알파 채널 기준으로 클리핑한다.
    # 피부 영역 alpha=255, 비피부 영역 alpha=0 인 RGBA PNG로 저장.
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, 0] = 255
    rgba[:, :, 1] = 255
    rgba[:, :, 2] = 255
    rgba[:, :, 3] = skin_mask

    out_image = Image.fromarray(rgba, mode="RGBA")
    buf = io.BytesIO()
    out_image.save(buf, format="PNG")
    return buf.getvalue()
