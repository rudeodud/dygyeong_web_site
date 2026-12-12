# GitHub Actions → EC2 SSH 배포

`main` 브랜치에 push하거나 Actions 화면에서 수동 실행하면, Actions가 `npm ci`와 `npm run build`를 검사합니다. 성공하면 SSH로 `~/dygyeong-web-site`에 소스를 전송하고 EC2에서 `docker compose up -d --build --wait`를 실행합니다. Docker 이미지 빌드에는 EC2의 Docker가 사용됩니다. ECR과 AWS 액세스 키는 필요하지 않습니다.

## 1. EC2 준비

EC2에 SSH로 접속해 운영체제를 확인합니다.

```bash
cat /etc/os-release
```

Ubuntu라면 [Docker 공식 Ubuntu 설치 안내](https://docs.docker.com/engine/install/ubuntu/)에 따라 Docker 저장소를 등록하고 Engine과 Compose 플러그인을 설치합니다. 기존 Docker 패키지가 설치되어 충돌한다면 공식 안내의 충돌 패키지 제거 절차를 먼저 확인하세요.

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl rsync
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
sudo tee /etc/apt/sources.list.d/docker.sources >/dev/null <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
```

Amazon Linux 2023이라면 Docker Engine과 rsync를 설치하고, [Docker 공식 Linux 설치 안내](https://docs.docker.com/compose/install/linux/) 방식으로 현재 사용자의 Compose 플러그인을 설치합니다.

```bash
sudo dnf install -y docker rsync curl
mkdir -p "$HOME/.docker/cli-plugins"
curl -fSL "https://github.com/docker/compose/releases/latest/download/docker-compose-linux-$(uname -m)" -o "$HOME/.docker/cli-plugins/docker-compose"
chmod +x "$HOME/.docker/cli-plugins/docker-compose"
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
```

그룹 권한이 적용되도록 **SSH 접속을 끊고 다시 접속**한 뒤 아래 명령이 모두 성공해야 합니다.

```bash
docker ps
docker compose version
rsync --version
```

EC2 보안 그룹에는 배포를 위한 SSH 포트(기본 22)와 사이트 접속용 HTTP 포트 80 및 HTTPS 포트 443의 인바운드 규칙이 필요합니다. `dygyeong.kr`의 A 레코드는 EC2의 고정 IP를 가리켜야 합니다. Caddy가 HTTPS 인증서를 자동 발급하고 갱신하며 HTTP 요청을 HTTPS로 보냅니다. 인증서 데이터는 Docker의 `caddy_data` 볼륨에 보관됩니다. 배포 사용자는 홈 디렉터리에 쓰기 권한과 Docker 실행 권한이 있어야 합니다. Docker 그룹은 높은 권한을 부여하므로 배포 전용 사용자를 사용하는 것이 좋습니다.

## 2. SSH 배포 키 준비

로컬 컴퓨터에서 배포 전용 키를 만듭니다. Actions가 무인 접속해야 하므로 이 키의 암호는 비워 두고 개인키를 GitHub Secret으로만 관리합니다. 이미 사용할 키가 있다면 생성 단계는 생략할 수 있습니다.

```bash
ssh-keygen -t ed25519 -f ~/.ssh/dygyeong-ec2-deploy -C dygyeong-ec2-deploy
```

공개키(`~/.ssh/dygyeong-ec2-deploy.pub`)의 **한 줄 전체**를 EC2 배포 사용자의 `~/.ssh/authorized_keys`에 추가합니다. 처음 접속할 때 쓰던 EC2 키로 접속하여 다음처럼 설정할 수 있습니다.

```bash
mkdir -p ~/.ssh
chmod 700 ~/.ssh
echo '여기에_배포_공개키_한_줄' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

로컬에서 새 키로 접속이 되는지 확인합니다.

```bash
ssh -i ~/.ssh/dygyeong-ec2-deploy -p 22 ubuntu@EC2_PUBLIC_IP 'docker compose version'
```

`ubuntu`는 Ubuntu의 일반적인 사용자 예시입니다. Amazon Linux 2023은 보통 `ec2-user`를 사용합니다.

## 3. GitHub Actions Secrets 등록

저장소 **Settings → Secrets and variables → Actions → New repository secret**에서 다음을 등록합니다.

| 이름 | 값 |
| --- | --- |
| `EC2_HOST` | EC2의 고정 퍼블릭 IP 또는 도메인 |
| `EC2_USER` | SSH 사용자 이름 (예: `ubuntu`, `ec2-user`) |
| `EC2_SSH_KEY` | 배포 **개인키** 파일의 전체 내용 (`BEGIN ... PRIVATE KEY`부터 마지막 줄까지) |
| `EC2_KNOWN_HOSTS` | 검증한 EC2 SSH 호스트 키의 `known_hosts` 한 줄 |
| `EC2_PORT` | SSH 포트를 22에서 바꿨을 때만 등록 |

`EC2_KNOWN_HOSTS`는 로컬에서 다음 명령으로 얻을 수 있습니다. `ssh-keygen -lf`가 출력한 지문을 EC2에서 `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`로 확인한 값과 대조한 후, `cat`이 출력하는 한 줄을 Secret에 등록하세요. 호스트에 ED25519 키가 없으면 서버에 있는 호스트 키 유형을 사용하면 됩니다.

```bash
ssh-keyscan -p 22 -t ed25519 EC2_PUBLIC_IP > /tmp/dygyeong-ec2-known-hosts
ssh-keygen -lf /tmp/dygyeong-ec2-known-hosts
cat /tmp/dygyeong-ec2-known-hosts
```

개인키는 저장소 파일이나 채팅에 올리지 말고 GitHub Secret에만 등록하세요. EC2 주소가 변경되면 `EC2_HOST`와 `EC2_KNOWN_HOSTS`를 함께 갱신해야 합니다.

## 4. 실행과 확인

`.github/workflows/deploy-ec2.yml`을 `main`에 push하면 자동 실행됩니다. 또는 GitHub 저장소의 **Actions → Build and deploy to EC2 → Run workflow**에서 수동 실행할 수 있습니다. 완료 후 `https://dygyeong.kr`로 확인합니다.

EC2에서 상태와 로그를 보려면 다음을 실행합니다.

```bash
cd ~/dygyeong-web-site
docker compose ps
docker compose logs --tail=100 web
docker compose logs --tail=100 caddy
```

서버에 Node.js, npm, React를 따로 설치할 필요는 없습니다. Dockerfile 안에서 빌드합니다. 기존 `compose.prod.yaml`은 ECR 방식용이며 이 파이프라인에서는 사용하지 않습니다.
