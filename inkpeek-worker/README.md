# inkpeek-worker

FastAPI 이미지 처리 워커 (depth map + skin mask 생성). **Stateless** — 이미지를 메모리에서만 처리하고 base64로 즉시 반환, DB/디스크 저장 없음.

## 배포: Google Cloud Run

이 워커는 Google Cloud Run에 배포한다. (region: `asia-northeast3` / Seoul)

```bash
# inkpeek-worker/ 디렉토리에서 실행
gcloud run deploy inkpeek-worker \
  --source . \
  --region asia-northeast3 \
  --platform managed \
  --allow-unauthenticated \
  --memory 2Gi \
  --cpu 2 \
  --timeout 300
```

- 빌드는 [Dockerfile](./Dockerfile)을 사용한다 (Depth-Anything-V2 + rembg 모델을 이미지에 prefetch).
- 배포 후 출력되는 서비스 URL(`https://inkpeek-worker-...run.app`)을 Vercel 환경변수 `NEXT_PUBLIC_WORKER_URL`에 설정해야 프론트엔드가 워커를 호출할 수 있다. (`NEXT_PUBLIC_` 변수는 빌드 시점에 박히므로 변경 후 Vercel 재배포 필요.)

## 로컬 실행

```bash
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

`http://localhost:8000/health` 가 `{"status":"ok"}` 를 반환하면 정상.
