# Docker 배포

## 로컬 확인

```bash
docker compose up --build -d
docker compose ps
```

브라우저에서 `http://localhost`로 확인합니다.

## EC2 운영

EC2에는 이미지를 빌드하지 않고 ECR에서 내려받아 실행합니다.

```bash
cp .env.example .env
# .env의 ECR_IMAGE를 실제 ECR 이미지 주소와 변경

aws ecr get-login-password --region ap-northeast-2 \
  | docker login --username AWS --password-stdin ACCOUNT_ID.dkr.ecr.ap-northeast-2.amazonaws.com

docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
docker compose -f compose.prod.yaml ps
```

`restart: unless-stopped`가 적용되어 컨테이너가 비정상 종료되거나 EC2가 재부팅되면 자동으로 다시 실행됩니다. Docker 서비스도 부팅 시 시작되도록 설정합니다.

```bash
sudo systemctl enable --now docker
```

새 버전 배포는 `.env`의 이미지 태그를 변경한 뒤 `pull`과 `up -d`를 다시 실행합니다.
