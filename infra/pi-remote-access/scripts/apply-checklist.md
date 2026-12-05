# Pi 適用チェックリスト

対象ホスト: `dammy-otoko`（Raspberry Pi 5, wlan0 `192.168.3.206`）  
既存: `poc-api` + `cloudflared` on `poc-api_default`、`https://api.dammy-otoko.com/ping` = 200

## 1. ファイル配置

```bash
# 例: リポジトリを clone したあと
mkdir -p ~/poc-api/remote-access
cp -a infra/pi-remote-access/. ~/poc-api/remote-access/
cd ~/poc-api/remote-access
cp .env.example .env
# .env の FILEBROWSER_PASSWORD を強い値に変更
```

## 2. filebrowser 初期化

```bash
chmod +x scripts/bootstrap-filebrowser.sh
DEV_HOST_PATH=/home/damio01/Dev FB_UID=$(id -u) FB_GID=$(id -g) \
  ./scripts/bootstrap-filebrowser.sh
```

## 3. Compose 起動（既存網へ接続）

```bash
export DEV_HOST_PATH=/home/damio01/Dev
export FB_UID=$(id -u)
export FB_GID=$(id -g)
docker compose \
  -f docker-compose.dev-access.yml \
  -f docker-compose.pi-network.yml \
  up -d
```

`filebrowser` / `portal` が `poc-api_default` に載っていること:

```bash
docker network inspect poc-api_default --format '{{range .Containers}}{{.Name}} {{end}}'
```

## 4. Cloudflare

1. Zero Trust → Networks → Tunnels → `716ae640-c39a-4fd0-b41b-a4b63d7a6b0b`
2. Public Hostname 追加:
   - `dev.dammy-otoko.com` → `http://filebrowser:80`
   - `portal.dammy-otoko.com` → `http://portal:80`
3. DNS は Cloudflare 管理の `dammy-otoko.com` でトンネルへ
4. **Access アプリケーション**を `dev` / `portal` に必須（メール OTP 等）
5. 必要なら `snippets/cloudflared.ingress.snippet.yml` を `~/poc-api/cloudflared/config.yml` に反映して cloudflared を再起動  
   （token 起動時はダッシュボードが正になることが多い）

## 5. スマホ確認

1. `https://portal.dammy-otoko.com` → Access → ハブ表示
2. 「Dev を開く」→ filebrowser ログイン（admin）
3. `/home/damio01/Dev` 相当のファイルが見えること
4. 任意: `https://api.dammy-otoko.com/ping` が 200

## 6. やってはいけないこと

- Cursor 画面のトンネル公開を期待する（不可）
- `api.dammy-otoko.com` を Dev UI に流用する
- ルータで 22/8000 をインターネットにポート開放する
- tunnel token / filebrowser パスワードを git にコミットする
- ホームディレクトリ全体をマウントする
