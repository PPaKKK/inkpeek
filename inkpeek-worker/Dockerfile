FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 libglib2.0-0 libgomp1 \
    libglvnd0 libgles2 libegl1 libopengl0 libglx0 \
    libegl-mesa0 libgl1-mesa-dri \
    && ldconfig \
    && rm -rf /var/lib/apt/lists/*

ENV LIBGL_ALWAYS_SOFTWARE=1
ENV MEDIAPIPE_DISABLE_GPU=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

RUN python -c "from transformers import AutoImageProcessor, AutoModelForDepthEstimation; \
    AutoImageProcessor.from_pretrained('depth-anything/Depth-Anything-V2-Base-hf'); \
    AutoModelForDepthEstimation.from_pretrained('depth-anything/Depth-Anything-V2-Base-hf')"

# Prefetch rembg model (179MB) so it's baked into the image
RUN python -c "from rembg import new_session; new_session('isnet-general-use')"

COPY . .

EXPOSE 8000
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
