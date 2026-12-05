# Workspace Hub（スマホ用）

Cursor / Cloud Agent が開いている **Git リポジトリ（この `sample` ワークスペース）** と同じファイルを、スマホブラウザから読むためのハブです。

Pi の `/home/damio01/Dev` 公開ではありません。

## 使い方

```bash
# リポジトリルートから
node apps/workspace-hub/scripts/sync-content.mjs
python3 -m http.server 8090 --bind 127.0.0.1 --directory apps/workspace-hub
# → http://127.0.0.1:8090
```

公開は Cursor の Publish App（`apps/workspace-hub`）を想定。docs を更新したら sync を再実行してから再公開。

## 含まれるもの

- `content/` … リポジトリの `docs/` と `README.md` のミラー（生成物）
- モバイル向けファイル一覧 + Markdown ビューア
- GitHub repo / PR へのリンク
