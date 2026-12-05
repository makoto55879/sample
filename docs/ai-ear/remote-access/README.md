# AI Ear × スマホ同一環境アクセス

インセプション中、Cursor（PC）で作業している内容を、スマホから同じ Dev ツリーで確認・軽編集できるようにする。

## 方針（実機調査に基づく）

| 事実 | 意味 |
| --- | --- |
| Pi 上に Cursor 画面トンネル設定はない | IDE 画面そのものは公開しない |
| `api.dammy-otoko.com` は FastAPI 専用で稼働中 | Dev UI は別ホスト名で拡張 |
| Cloudflare Tunnel + `poc-api_default` が既にある | **既存トンネル拡張（案 A）が最短** |

実装物はリポジトリの [`infra/pi-remote-access/`](../../../infra/pi-remote-access/)。

## スマホでの開き方（適用後）

1. `https://portal.dammy-otoko.com`（ハブ）
2. 「Dev を開く」→ `https://dev.dammy-otoko.com`（filebrowser）
3. 同じ Wi‑Fi なら `damio01@192.168.3.206` へ SSH（Termius 等）

詳細手順: [`infra/pi-remote-access/scripts/apply-checklist.md`](../../../infra/pi-remote-access/scripts/apply-checklist.md)

## AI Ear 本体との関係

- これは **耳プロダクト本体ではなく**、インセプション／並列レビューを支えるアクセス面
- Windows 向け AI Ear MVP（トレイ＋ホットキー）とは別 Unit 候補として Delivery Planning で扱う
- Raspberry Pi は「常設 Dev + トンネル」側。耳の第一ターゲット OS は Round1 どおり Windows
