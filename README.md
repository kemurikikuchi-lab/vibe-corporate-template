# Vibe Corporate — Bootcamp Template

Vibe Coding Bootcampで使う、1ページのコーポレートサイトテンプレートです。会社情報、サービス・実績、問い合わせフォームを、自分の仕事に合わせてAIと一緒に変えられます。

## まず動かす

### 1. 環境変数ファイルを作る

ターミナルで次を実行します。

```bash
cp .env.example .env.local
```

### 2. Supabaseで問い合わせの保存場所を作る

1. [Supabase](https://supabase.com)で新しいプロジェクトを作ります。
2. 左の **SQL Editor** を開きます。
3. `supabase/contacts.sql` の内容を全て貼り付けて、**Run** を押します。
4. **Project Settings → API** を開き、Project URLとanon / publicキーをコピーします。
5. `.env.local` に次のように貼ります。

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

> `service_role` と書かれた値は、絶対に貼りません。AIチャットにも渡しません。問い合わせ内容を守るための管理用の値です。

### 3. 起動する

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。ASTER WORKSのページが見えたら起動できています。

## 変える場所

最初は `src/content/site-content.ts` を開きます。ここに次の内容をまとめています。

| 変えたいもの | 場所 |
| --- | --- |
| 会社名・キャッチコピー・メール・所在地 | `company` と `hero` |
| サービスのカード | `services` |
| 実績のカード | `works` |
| 会社紹介・問い合わせ欄の文章 | `about` と `contact` |

AIへ依頼するときは、次のように伝えます。

```text
【読むもの】src/content/site-content.ts を読んでください。

【やること】
① 会社名とキャッチコピーを私の事業に変える
② サービス3件を実際の内容に変える
③ 連絡先メールアドレスを変える

【守ること】app/page.tsx の1ページ構成を保ちます。変更前にIssueを作り、Planを出して承認を待ってください。
```

## 問い合わせが保存できたか確かめる

1. ページ下部のフォームへ、自分で確認できる内容を入れて送信します。
2. Supabaseの **Table Editor → contacts** を開きます。
3. 入れた内容が1行増えていれば成功です。

このテンプレートは、フォームから**追加だけ**できる設定です。送信した人は他の問い合わせを読んだり書き換えたりできません。

> 実際のお客様から問い合わせを受ける前には、CAPTCHAや送信回数の制限を別途検討してください。この研修では、保存までを必須のゴールにしています。

## Vercelへ公開する

1. GitHubに自分のリポジトリを作り、このテンプレートを保存します。
2. [Vercel](https://vercel.com)で **Add New... → Project → Import Git Repository** と進みます。
3. 対象リポジトリの **Import** を選びます。
4. **Environment Variables** に `.env.local` の2つの値を同じ名前で登録します。
5. **Deploy** を押します。
6. 発行された `*.vercel.app` のURLをスマホでも開き、問い合わせを1件送って保存を確認します。

`NEXT_PUBLIC_` で始まる2つの値は公開用の接続情報です。`service_role` の値や管理用パスワードはVercelにも登録しません。

## コマンド

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```

## ファイル構成

```text
app/page.tsx                 # 1ページの構成
components/ContactForm.tsx   # 問い合わせフォーム
src/content/site-content.ts  # 変えやすい会社情報とカード
lib/supabase/client.ts       # 公開キーだけでSupabaseにつなぐ処理
supabase/contacts.sql        # 問い合わせ保存テーブルと追加だけ許可する設定
AGENTS.md                    # AIが変更するときの約束
```
