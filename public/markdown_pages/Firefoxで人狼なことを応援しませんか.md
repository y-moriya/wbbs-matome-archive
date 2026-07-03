# 火狐で人狼することを応援してみる

人狼BBSブラウザ **JE** ( **JB** 1.1.5改) (※参考：[ツール](ツール.md)) も良いけど、 **Firefox** も良いんじゃまいか、と言ってみる

> [Firefox](http://www.mozilla-japan.org/products/firefox/)　＞　とりあえずインストールしてみる

そのままでは人狼用に快適とは言えないので拡張を追加します

## ●　ログ保存編

> [scrapbook](http://amb.vis.ne.jp/mozilla/scrapbook/index.php?lang=ja)　＞　ログを保存するのに便利な **Firefox** 拡張　※参考：[サーバーに負荷をかけないようにする方法](サーバーに負荷をかけないようにする方法.md)

保存したいページのときに **右クリック** で、 **ページの取り込み** でページを保存します

**ツール(T)＞Scrapbook** 　でも使えますが、 **表示(V)＞ツールバー＞カスタマイズ** 　でツールバーにアイコンを置くのをオススメ

## ●　発言フィルタ編

> [Greasemonkey](http://greasemonkey.mozdev.org/)　＞　指定したホームページに対して、インストールした **スクリプト** で自分の **Firefox** の表示を変更する拡張

**スクリプト** （○○.user.jsファイル）が置かれてる **リンク先** を **右クリック** で **Install User Script...** して **スクリプト** をインストールします
または、 **スクリプト** を **右クリック** で **リンク先を名前を付けて保存** して、スクリプトのファイルをFirefoxのウィンドウ内に **ドラッグ&ドロップ** か、 **ファイル(F)＞ファイルを開く** で

※補足： **Install Greasemonkey …** を押して、拡張のダウンロードが始まらない場合
前のページに戻り、 **Install Greasemonkey …** を **右クリック** で **リンク先を名前を付けて保存** して、xpiファイル（＝拡張のファイル）をFirefoxのウィンドウ内に **ドラッグ&ドロップ** か、 **ファイル(F)＞ファイルを開く** で

### ●　続・発言フィルタ編　〜Firefox拡張Greasemonkey用スクリプト〜

> [Jinroh BBS Helper](http://www.tom.sfc.keio.ac.jp/~sakai/d/?date=20050623#p02)　＞　フィルタ切り替え部分が発言の一番下
> [Jinroh BBS Helper +if 1.5](http://vgr.blog8.fc2.com/blog-entry-74.html)　＞　フィルタ切り替え部分が発言の右上固定。それと個別の発言に対するフィルタ

**scrapbook** で保存したログに適用するには、 **scrapbook** で保存したログを開いて、そのときに出る **URL** を **.../data/*** としてを追加

※補足：[msakai](msakai.md)さんの **Jinroh BBS Helper** ですが、スクリプトの中身の文で、falseやtrueにすることで、多少設定を変更できるようで
うまくスクリプトをインストールできないときは、ツール(T)＞Greasemonkey(G)＞有効のところにチェックが入っているかどうか確認して下さい。

## ●　ちょっとした確認のとき編

> [ライブブックマークを使う](http://www.mozilla-japan.org/products/firefox/live-bookmarks.html)　＞　Firefoxの基本機能なので、拡張なしでなのが良いですな
[sage](http://sage.mozdev.org/)　＞　RSSリーダーとしての機能を便利にする **Firefox** 拡張　※参考：[サーバーに負荷をかけないようにする方法](サーバーに負荷をかけないようにする方法.md)
[infoRSS](http://inforss.mozdev.org/)　＞　 **sage** 同様のRSSリーダーとしての機能を便利にするFirefox拡張

## ●　そのほか

そして拡張していくとキリがないのですが、もう一つで **タブ拡張** ぐらいでしょうか。[Firefoxまとめサイト＞タブ機能の拡張](http://firefox.geckodev.org/index.php?%E3%82%BF%E3%83%96%E6%A9%9F%E8%83%BD%E3%81%AE%E6%8B%A1%E5%BC%B5)あたりを参考にしつつ、「 **Firefox** 」と検索サイトで探してみるのが良いかと思います

では、人狼を **Firefox** でする火狐ユーザーが増えることを願って（説明がへぼへぼだけど、どーでしょー
壁|∀ﾟ)oＯ(それにしても、 **Firefox** で人狼BBS な火狐ユーザーってどのくらいいるんだろ？ **JE** 便利だしなぁ…)

> <span style="color: red"> **※注意１** </span>： **Firefox** の使用及び拡張は自己責任で(´･ω･｀)bｸﾞｯ
<span style="color: red"> **※注意２** </span>：ここで紹介している拡張のバージョンは古いかもしれないです
<span style="color: red"> **※補足** </span>：以上の拡張でも、人狼BBS用に作られた **JE** に軽さ、便利さなどとても及びません。これから導入してみようとする方は、こんな方法もあるんだっていうぐらいの軽い気持ちで考えてくださいね

拡張が更新されたり、他に便利な拡張がありましたら、良かったら、お願いしますm(_ _)m
おっと、<span style="color: red"> **追加** </span>、<span style="color: red"> **修正** </span>のある方はバンバンやっちゃってください。これも、よろしければ、お願いしますm(_ _)m*2

あとがきにかえて、スクリプト作成の[msakai](msakai.md)さん、あとれどさん、そして拡張作成の方々、ホントありがとうございます

## ●　おまけに　JEの改造についての応援として

まず、 **JE** 作成の[eruption](eruption.md)さん、 **JB** 作成の[D_of_I](D_of_I.md)さん、ありがとうございます

> [JEについて](http://www.geocities.jp/jinro_eruption/)　＞　さすが人狼専用ブラウザ。とても便利です
[madp/JE改造実験室](http://wolfbbs.jp/madp.html)　＞　うーむ、なるほど。参考になります
[imo758/JE改造部屋](http://imo.la.coocan.jp/index.php?%BF%CD%CF%B5BBS-imo758%2FJE%B2%FE%C2%A4%C9%F4%B2%B0)　＞　同上

# ご意見箱
（指摘、質問、足跡残しなんでもお願いします）
- Jinroh BBS Helper は Firefox 1.5 に対応しました。 -- [msakai](msakai.md) &new{2005-12-03 12:50 (土)};
- imo758/JE改造部屋は[こちら](http://imo.la.coocan.jp/index.php?%BF%CD%CF%B5BBS-imo758%2FJE%B2%FE%C2%A4%C9%F4%B2%B0)に移動しました -- [imo758](imo758.md) &new{2006-02-16 (木) 04:16};
- JBからJEになってからはずっとフォクすけでやってます。ここをつかわせてもらってます→ttp://kanna.yh.land.to/php/jlviewer.php<br>特に不便は感じたことはないです。JBの文字数カウントできるプレビューは便利だったなあ。と感じるくらいで。長文連投とかはテキストエディターで書いて、実際の発言プレビューで切れ具合を確認しながら調整してます。面倒だけど慣れれば別に普通。 --  &new{2008-06-21 (土) 15:26};

