"""신체 사진 처리 라우터 — DB 없이 depth map + skin mask를 base64로 반환."""

from __future__ import annotations

import asyncio
import base64
import io
import logging

from fastapi import APIRouter, File, HTTPException, UploadFile
from PIL import Image
from pydantic import BaseModel

router = APIRouter()
logger = logging.getLogger(__name__)


class ProcessBodyDirectResponse(BaseModel):
    depth_map_b64: str
    skin_mask_b64: str
    width: int
    height: int


@router.post("/body-direct", response_model=ProcessBodyDirectResponse)
async def process_body_direct(image: UploadFile = File(...)) -> ProcessBodyDirectResponse:
    """신체 사진을 받아 depth map + skin mask를 base64 PNG로 즉시 반환.

    DB 저장 없음 — 처리 후 클라이언트에 직접 반환한다.
    """
    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty image file")

    try:
        img = Image.open(io.BytesIO(image_bytes))
        width, height = img.size
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image: {exc}") from exc

    loop = asyncio.get_running_loop()

    try:
        from app.services import depth_estimation, skin_mask

        depth_bytes, mask_bytes = await asyncio.gather(
            loop.run_in_executor(None, depth_estimation.estimate_depth, image_bytes),
            loop.run_in_executor(None, skin_mask.create_skin_mask, image_bytes),
        )
    except Exception as exc:
        logger.error("Processing failed: %s", exc, exc_info=True)
        raise HTTPException(status_code=500, detail=f"Processing failed: {exc}") from exc

    return ProcessBodyDirectResponse(
        depth_map_b64=base64.b64encode(depth_bytes).decode(),
        skin_mask_b64=base64.b64encode(mask_bytes).decode(),
        width=width,
        height=height,
    )


class ProcessTattooDirectResponse(BaseModel):
    cutout_b64: str


@router.post("/tattoo-direct", response_model=ProcessTattooDirectResponse)
async def process_tattoo_direct(image: UploadFile = File(...)) -> ProcessTattooDirectResponse:
    """타투 이미지 배경을 제거하여 투명 PNG를 base64로 반환."""
    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty image file")

    loop = asyncio.get_running_loop()
    try:
        from app.services import bg_removal

        cutout_bytes = await loop.run_in_executor(None, bg_removal.remove_background, image_bytes)
    except Exception as exc:
        logger.error("Background removal failed: %s", exc, exc_info=True)
        raise HTTPException(status_code=500, detail=f"Background removal failed: {exc}") from exc

    return ProcessTattooDirectResponse(cutout_b64=base64.b64encode(cutout_bytes).decode())
