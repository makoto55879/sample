# Scope Definition 草案（MVP）— Gate 1 未承認

> Status: **DRAFT — defaults proposed for human confirmation**

## In Scope（MVP）

0. **ターゲット: Windows デスクトップ**（Raspberry Pi は後続候補）
1. **セッション型 Always-on capture**
   - 明示的な Start / Stop（グローバルホットキー可）
   - Start中はフォーカスに関係なく継続録音・文字起こし
2. **トレイ常駐 + グローバルホットキー**
   - 前面にいなくても開始/停止/範囲コピーが使える
3. **タイムラインUI**
   - 時刻付きテキストの連続表示
   - 範囲選択（ドラッグまたはマークイン/アウト）
4. **Prompt handoff**
   - 選択範囲を整形（時刻付き）
   - ホットキーでクリップボードへ → 任意IDEへペースト
5. **マイク選択**
   - Windows の入力デバイス一覧から選択
6. **日本語クラウドSTT**（ローカルは後続）
7. **最小のプライバシー制御**
   - セッション音声の保持/破棄トグル
   - 画面上の REC インジケータ

**MVPに含めない:** 話者分離・特定話者の重み付け（バイアスになり得るため後続で任意検討）

## Walking Skeleton（Bolt 0 候補）

```
Start session → continuous transcript timeline → select range → hotkey copy/paste into Cursor prompt
```

これが通るまで、話者分離高度化・クラウド同期・ハードボタン等は着手しない。

## Out of Scope（MVP）

| 項目 | 理由 |
| --- | --- |
| 専用ハードウェア（マクロボタン端末） | ソフトウェア価値検証が先 |
| Cursor/Kilo 内部APIフック必須化 | まずエージェント非依存 |
| 高精度話者分離・声紋 | コスト高。手動ラベルで代替可 |
| 24時間バックグラウンド常時録音 | プライバシー/ストレージ |
| Bedrockエージェント実装そのもの | 別イニシアティブ |
| レビュー動画自動生成 | 開発プロセス支援であり耳の本質ではない |
| モバイルアプリ | 集合インセプションはPC前提 |

## インセプション伴走インフラ（本PRで追加）

- Pi 既存 Cloudflare Tunnel を拡張し、スマホから同じ Dev（`/home/damio01/Dev`）へ
- 成果物: `infra/pi-remote-access/`（portal + filebrowser + 適用手順）
- Cursor 画面そのものの公開は対象外（実機制約）

## 後続候補（Intent backlog 仮）

- P1: 話者diarization本格化
- P1: Cursor拡張によるワンクリック投入
- P2: 物理ボタン / Stream Deck 連携
- P2: チーム共有タイムライン
- P3: オンデバイスSTT完全移行
- P2: code-server（VS Code 風）を portal から選択可能に

## 非目標の明確化

本プロダクトは「開発速度全体の方法論」ではなく、そのうち **人間→エージェントの音声インターフェース層** に限定する。
