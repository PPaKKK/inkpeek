from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import process

app = FastAPI(title="inkPEEK Worker", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(process.router, prefix="/process")


@app.get("/")
async def root():
    return {"status": "ok"}


@app.get("/health")
async def health():
    return {"status": "ok"}
