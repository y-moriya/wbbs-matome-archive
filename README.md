# 人狼BBSまとめサイト Archive

「人狼BBSまとめサイト」の非公式アーカイブプロジェクトです。
抽出されたバックアップHTMLから最新のPukiWikiソースを取り出し、Markdownに一括変換してSPA構成でモダンに再構築しました。

## 特徴
- 24,000ページ以上のコンテンツを高速・軽量に閲覧可能
- React + Vite による快適なSPA（シングルページアプリケーション）
- サイドバーからのページ名インクリメンタルサーチ
- ガラスモーフィズムを用いたリッチなダークモードUI

## 技術スタック
- Vite
- React
- React Router
- React Markdown (remark-gfm)
- GitHub Markdown CSS

## ローカルでの実行

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# プロダクションビルド
npm run build
```

## デプロイについて
Vercel, Netlify など、静的サイトホスティングサービスへのデプロイを推奨します。
GitHub等のリポジトリにプッシュし、Vercelと連携させるだけで公開が可能です。
