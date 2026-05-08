"""rembg를 사용한 배경 제거 서비스."""

from __future__ import annotations

import io

from PIL import Image
from rembg import new_session, remove

_session = None


def _get_session():
    global _session
    if _session is None:
        _session = new_session("isnet-general-use")
    return _session


def remove_background(image_bytes: bytes) -> bytes:
    """이미지 배경을 제거하여 투명 PNG bytes를 반환한다."""
    session = _get_session()
    input_image = Image.open(io.BytesIO(image_bytes)).convert("RGBA")
    output_image = remove(input_image, session=session)
    buf = io.BytesIO()
    output_image.save(buf, format="PNG")
    return buf.getvalue()
