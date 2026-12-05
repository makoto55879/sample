# スマホから同じワークスペースへ

前提の訂正: 作業の本体は **Git リポジトリ `makoto55879/sample`（Cursor のワークスペース）** です。  
Raspberry Pi のホーム／Dev フォルダをトンネル公開する話とは別です。

## 実装

モバイルハブ: [`apps/workspace-hub/`](../../../apps/workspace-hub/)

- リポジトリ内の `docs/` などを `content/` に同期
- スマホでファイル一覧 → Markdown 閲覧
- PR / Repository へのリンク

## アクセス

1. Cursor の Publish App で `apps/workspace-hub` を公開（推奨: private）
2. スマホで公開 URL を開く
3. docs を更新したら `node apps/workspace-hub/scripts/sync-content.mjs` → 再公開
