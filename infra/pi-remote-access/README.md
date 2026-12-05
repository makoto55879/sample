# Pi remote access — スマホから同じ Dev 環境へ

Raspberry Pi 5（`dammy-otoko`）上の既存 Cloudflare Tunnel（`api.dammy-otoko.com`）を拡張し、**スマホブラウザから `/home/damio01/Dev` を見る／少し編集する**ための構成です。

> Cursor IDE 画面そのものの公開は、このマシンでは不可（実測どおり）。スマホで見えるのは **ファイル Web UI / ポータル /（任意）SSH** です。

## 何が入っているか

| パス | 役割 |
| --- | --- |
| `docker-compose.dev-access.yml` | `filebrowser` + モバイル向け `portal` |
| `snippets/cloudflared.ingress.snippet.yml` | `dev.` / `portal.` 用 ingress 追記例（トークンなし） |
| `portal/` | スマホ向けハブページ（リンク集） |
| `filebrowser/` | DB 永続化用ディレクトリ（空で開始） |
| `scripts/apply-checklist.md` | Pi 上での適用チェックリスト |
| `.env.example` | パスワード等のプレースホルダ（秘密は git に入れない） |

## スマホからのアクセス方法（適用後）

1. Cloudflare Access を通して認証する（`dev.*` / `portal.*` に必須推奨）
2. ブラウザで開く:
   - **ハブ:** `https://portal.dammy-otoko.com`
   - **Dev ファイル:** `https://dev.dammy-otoko.com`
3. filebrowser のログイン（初回に設定した admin パスワード）
4. 同じ Wi‑Fi 内なら代替: Termius 等で `damio01@192.168.3.206:22`

## ローカル検証（このリポジトリ上）

```bash
cd infra/pi-remote-access
cp .env.example .env   # FILEBROWSER_PASSWORD を必ず変更
docker compose -f docker-compose.dev-access.yml up -d
# portal:   http://127.0.0.1:8088
# files:    http://127.0.0.1:8089
```

デモでは `../../docs` を `/srv` にマウントします（Pi では `/home/damio01/Dev`）。

## セキュリティ（必須）

- 公開 URL は世界から届く → **Cloudflare Access（メール OTP 等）を `dev` / `portal` に必須**
- filebrowser に **パスワード必須**（デフォルト無認証のまま公開しない）
- マウントは **`/home/damio01/Dev` のみ**（ホーム全体は載せない）
- tunnel token を compose / git / チャットに載せない。ローテーション推奨
- SSH をインターネットに晒すなら鍵のみ・PasswordAuthentication 無効

## Pi への載せ方（要約）

詳細は `scripts/apply-checklist.md`。

1. このディレクトリを Pi の `~/poc-api/remote-access/` 等へコピー（`.env` は手元で作る）
2. `~/poc-api/docker-compose.yml` に `filebrowser` / `portal` をマージ、または  
   `docker compose -f docker-compose.yml -f remote-access/docker-compose.dev-access.yml up -d`  
   （ネットワーク名を `poc-api_default` に合わせる）
3. Cloudflare ダッシュボードのトンネル `716ae640-c39a-4fd0-b41b-a4b63d7a6b0b` に Public Hostname 追加  
   - `dev.dammy-otoko.com` → `http://filebrowser:80`  
   - `portal.dammy-otoko.com` → `http://portal:80`
4. token 起動トンネルは **ダッシュボード側の Hostname が正**になることが多い。`config.yml` だけ直して届かない場合はダッシュボードを確認
5. `https://portal.dammy-otoko.com` をスマホで開く
