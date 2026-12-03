# AI Ear への AIDLC 適用方針

参照: [awslabs/aidlc-workflows](https://awslabs.github.io/aidlc-workflows/)、[Phases and Stages](https://awslabs.github.io/aidlc-workflows/guide/04-phases-and-stages/)、AWS Builder Center「AI-DLC Workflow V2」シリーズ。

## ライフサイクル（短縮理解）

```
Initialization → Ideation → Inception → Construction → Operation
```

| Phase | 目的 | このプロダクトでの扱い |
| --- | --- | --- |
| Initialization | ワークスペース検出 | Greenfield（本リポジトリはほぼ空） |
| Ideation | 意図・実現性・スコープ・承認 | **いまここ**。mvp 相当で回す |
| Inception | 要件→ストーリー→設計→Unit→Bolt計画 | Gate 1 承認後 |
| Construction | Unitごとに設計・実装・検証 | Walking Skeleton を最初に通す |
| Operation | 配備・フィードバック | 実インセプション現場での利用 |

## スコープ選択: `mvp`

AIDLC の `mvp` は Ideation で Intent / Feasibility / Scope / Rough Mockups、Inception で要件〜Delivery Planning まで通す深さ。Enterprise の全セレモニーは省略し、**人間承認ゲートは残す**。

## 運用ルール（手動オーケストレーション）

フル `/aidlc` エンジン導入前でも、次を守る。

1. **ステージごとに成果物を書く**（推測で Construction に飛ばない）
2. **各ゲートで人間承認**（Approve / Request Changes）
3. **不明点は質問として明示**し、前提は確認されるまで「仮定」ラベルを付ける
4. **Unit 分割後**に初めて並列（サブエージェント / worktree）を使う
5. **Walking Skeleton**: 常時文字起こし → 範囲選択 → プロンプト投入、の一本を先に通す

## Construction での並列（後続）

ユーザーが言及した加速手段は、Inception 完了後に使う。

- サブエージェント: Unit 単位
- Git worktree: Unit / Bolt 単位の並列実装
- Playwright 等の動画説明: 人間レビュー用の証拠（耳プロダクト自体のスコープ外でも、開発プロセスとしては採用可）

## Intent の単位

本イニシアティブの第一 Intent 名（仮）:

`ai-ear-mvp-always-on-capture-to-prompt`
