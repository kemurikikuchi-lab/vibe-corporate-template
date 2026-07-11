# AGENTS.md — vibe-corporate-template

## このプロジェクトは何か

Vibe Coding Bootcampの受講者用コーポレートサイトテンプレートです。受講者は会社情報、サービス・実績、問い合わせ先を自分の仕事に合わせてAIへ日本語で依頼し、公開URLまで到達します。受講者は非エンジニアなので、コードやコメントは日本語で分かりやすく書きます。

## 技術スタック

- Next.js 15（App Router）
- React 19
- TypeScript
- Tailwind CSS
- Supabase（問い合わせ内容の保存だけに利用）

## 最初に読む場所

- 表示する文言・サービス・実績・連絡先: `src/content/site-content.ts`
- トップページの構成: `app/page.tsx`
- 問い合わせフォーム: `components/ContactForm.tsx`
- 問い合わせ保存の設定: `supabase/contacts.sql`
- 初回セットアップと公開方法: `README.md`

## 絶対に守ること

1. コード変更前にGitHub Issueを作り、Planモードで計画を示してから実装する。
2. まず `src/content/site-content.ts` を読み、文言・カード・連絡先の変更はこのファイルに集める。
3. `NEXT_PUBLIC_SUPABASE_ANON_KEY` だけをブラウザで使う。`service_role` の値はコード、`.env.local`、AIチャットのどこにも入れない。
4. `supabase/contacts.sql` の「追加だけ許可し、閲覧・更新・削除を許可しない」方針を壊さない。
5. 既存の1ページ構成を保ち、受講者の依頼で勝手にログイン、決済、メール送信、分析ツールを追加しない。必要なら計画で相談する。
6. 画像を追加するときは、商用利用の確認が取れた素材だけを使い、代替テキストも付ける。

## 受講者が変えやすい範囲

- 会社名、見出し、説明文、連絡先メール、所在地
- サービスと実績のカード
- 色、余白、写真、問い合わせフォームの表示文言

## このテンプレートで扱わないこと

- ログイン機能
- 問い合わせメールの自動送信（保存までは必須。メール通知は発展）
- 本番運用向けのCAPTCHA、レート制限、顧客管理
