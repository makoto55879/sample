# AIDLC 参照ソース（調査メモ）

調査日: 2026-12-03

## 一次資料

| 資料 | URL | 使いどころ |
| --- | --- | --- |
| AI-DLC Workflows ホーム | https://awslabs.github.io/aidlc-workflows/ | 全体・インストール・ハーネス |
| Phases and Stages | https://awslabs.github.io/aidlc-workflows/guide/04-phases-and-stages/ | 5フェーズ / 33ステージ地図 |
| Inception Stage Reference | https://awslabs.github.io/aidlc-workflows/reference/04-stages/inception/ | 2.1–2.9 詳細 |
| Construction Stage Reference | https://awslabs.github.io/aidlc-workflows/reference/04-stages/construction/ | Unitループ / 3.1–3.7 |
| Ideation Stage Reference | https://awslabs.github.io/aidlc-workflows/reference/04-stages/ideation/ | 1.1–1.7 |
| AI-DLC v2 Core Concepts (Builder Center) | https://builder.aws.com/content/3GnQs6zaYp4mAx9FWBulDkhWnBo/ai-dlc-v2-core-concepts | エンジン思想・スコープ |
| Inception Phase 解説 (Builder Center 日本語) | https://builder.aws.com/content/3HdLWWykH0dvmoEDMJu6WCq9RT9/ai-dlc-workflow-v2inception-phase | 日本語でのInception理解 |
| 5フェーズ全体地図 (Builder Center 日本語) | https://builder.aws.com/content/3HU2wjxnwqfb11aVvPFfW0upmbP/ai-dlc-workflow-v2533 | スコープ別の使い分け |
| Bedrock AgentCore × AI-DLC ブログ | https://aws.amazon.com/blogs/machine-learning/ai-driven-development-lifecycle-using-amazon-bedrock-agentcore/ | 構築パターン参考 |
| Collaborative AI-DLC sample | https://github.com/aws-samples/sample-collaborative-ai-dlc | Intent・並列レーン・人間ゲート |
| AIDLC Platform sample | https://github.com/aws-samples/sample-ai-driven-development-lifecycle-platform | マルチエージェント参考実装 |

## 本プロジェクトへの取り込み方針

- いまは `/aidlc` エンジン必須にしない（空の sample リポジトリで計画を先行）
- 用語・ステージ名・ゲート習慣は公式に合わせる
- 成果物は `docs/ai-ear/` に手動配置し、後で aidlc ディレクトリ規約へ移行可能にする

## 隣接プロダクト調査（Build vs Buy 用・浅掘り）

耳の周辺には dictation / meeting transcription 系が既にある。差別化仮説は「エージェント投入ワークフロー（範囲選択→プロンプト）」と「インセプション集合運用」。

- OpenWhispr, VoxType, Dikt, TranscriptionSuite など（詳細比較は Feasibility ステージで）
