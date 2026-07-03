



***

# 自分のこと

[人狼戦績:euro](http://waoon.net/record/result.php?id_0=euro)
[Twitter:@euro_s](http://twitter.com/euro_s)
[Blog:群青日和](http://www.gunjobiyori.com)
[自己紹介兼おすすめログ](http://www.gunjobiyori.com/?p=308)


# 人狼BBS関係で作ったもの

個人的な wiki を設置していたのですが、 spam にやられ放題だったので一旦こちらに避難させていただきます。。

## 人狼BBS:G アンカーポップアップスクリプト - Gpopup
人狼BBS:Gになってアンカーがついたということで、ポップアップさせてみました。

### アップデート情報
- 20180428 動いてなかったので、修正しました。
- 20141028 お引っ越し。
- 20100312 日付またぎアンカーもポップアップするようになった。
- 20100310 前日以前のログでも、同日へのアンカーなら機能するようにした。
- 20100308 とりあえずリリース。

### スクリーンショット
![gpopup2.png](http%3A/euros.sakura.ne.jp/data_attachment_gpopup2.png)

### 使い方
アンカーをクリックすればポップアップします。
ポップアップしたアンカーのキャラ名の部分をクリックするとそのポップアップは消えます。

- 動作するブラウザ
以下のブラウザで動作を確認しています。
インストールに進む前にお使いのブラウザを確認してください。
Google Chrome & Tampermonkey と Firefox & GreaseMonkey

- インストール
[Gpopup](http://euros.sakura.ne.jp/data/gpopup.user.js)
クリックすればインストール出来たり出来なかったりします。
出来ない場合はブラウザ名とuserscriptとかでググってなんとかしてください。

### To Do
とくになし。
強いて言えばポップアップしたものの表示を消す×ボタンがほしい気もする。

### 参考にしたもの
勝手にいろいろパクったりしました。ありがとうございます。
Pixiv Thumbnail Popup http://userscripts.org/scripts/show/28560

### Comment
何かあれば。
# 人狼クローン関係で作ったもの

上に同じく、こちらに避難します。
情報がかなり古いので、ご注意ください。

## 人狼物語 アンカーポップアップスクリプト - Sow Popup
userscriptでjqueryを使う方法を目にしたので、瓜科国などを議事ASとかリア充国風にポップアップさせてみました。
瓜だとアクションなどもポップアップします。

### アップデート情報
- 20141217 お引っ越し。
- 2010くらい つくった。

### スクリーンショット
![sowpopup.png](http%3A/euros.sakura.ne.jp/data_attachment_sowpopup.png)

### 使い方
アンカーをクリックすればポップアップします。
もう一度アンカーをクリックするか、×ボタンをクリックすると消えます。
消えるときの挙動がたまにおかしいのはデフォです。

### 対応している物語一覧
[議事標準](http://utage.sytes.net/wolf/sow.cgi)
[瓜科国](http://melon-cirrus.sakura.ne.jp/sow/sow.cgi)
[狼と踊れ](http://hamyoron.s262.xrea.com/sow/sow.cgi)
[天空の回廊](http://endlessloop.skr.jp/sow/sow.cgi)
[執事国](http://sebas.chips.jp/sow/sow.cgi)
[薔薇の下](http://lup.lunare.org/sow/sow.cgi)

### 動作するブラウザ
以下のブラウザで動作を確認しています。
インストールに進む前にお使いのブラウザを確認してください。
Google Chrome と Firefox & GreaseMonkey

Sleipnir、Operaは動作未確認です。

### インストール
[Sow Popup](http://euros.sakura.ne.jp/data/sowpopup.user.js)
クリックすればインストール出来たり出来なかったりします。
出来ない場合はブラウザ名とuserscriptとかでググってなんとかしてください。

### 参考にしたもの
[人狼議事All☆Star](http://jinro.jksy.org/~nanakorobi/sow.cgi)

## 人狼物語 個別発言抽出スクリプト - Sow Pno Filter

### これなあに？
瓜科国やリア充国や議事国で実装されている個別発言フィルタを他の国にも適用出来るスクリプトです。
物語スクリプトに元からあるフィルター部に「Attention」のリンクが表示されるので、各リンクをクリックすることで個別に抽出することが出来ます。
javascriptで絞り込むのではなく物語スクリプト自身に抽出させているため、お手軽かつ高速に抽出できます。

### アップデート情報
- 20141217 お引っ越し。
- 2010くらい つくった。

### スクリーンショット
※画像ではフィルターを左側に固定していますが、下に移動させてももちろん使用可能です。
![sowpnofilter.png](http%3A/euros.sakura.ne.jp/data_attachment_sowpnofilter.png)

### 動作するブラウザ
以下のブラウザで動作を確認しています。
インストールに進む前にお使いのブラウザを確認してください。

- Google Chrome 4.0.249.78
- Sleipnir 2.9.2 & SeaHorse 1.1.2
- Firefox 3.5.7 & Greasemonkey 0.8.20091209.4
- Opera 10.10

SleipnirやFirefoxはそれぞれ対応したプラグインやアドオンをまずインストールする必要があります。（Seahorse or Greasemonkey)

### インストール
[Sow Pno Filter](http://euros.sakura.ne.jp/data/sowpnofilter.user.js)
クリックすればインストール出来たり出来なかったりします。
出来ない場合はブラウザ名とuserscriptとかでググってなんとかしてください。
[瓜科の多段ポップアップスクリプトに関する解説](http://melon-cirrus.sakura.ne.jp/sow/sow.cgi?cmd=customize#019)が役に立つかもしれません。
向こうに書いてある「設定ファイル」が上のリンクのファイルになります。

### FAQ
Q. なんで英語なんですか？
A. UTFにするとSleipnirで化けるわS-JISにするとChromeで化けるわしやがったからです。

### 対応している国一覧
[議事標準](http://utage.sytes.net/wolf/sow.cgi)
[議事RP:Braid crazy](http://crazy-crazy.sakura.ne.jp/crazy/sow.cgi)
[瓜科国](http://melon-cirrus.sakura.ne.jp/sow/sow.cgi)☆
[物語@欧州](http://euros.sakura.ne.jp/sow/sow.cgi)☆
[リア充国](http://euros.sakura.ne.jp/real/sow.cgi)☆
[狼と踊れ](http://hamyoron.s262.xrea.com/sow/sow.cgi)
[執事国](http://sebas.chips.jp/sow/sow.cgi)
[青玲学園](http://seileitoh.sakura.ne.jp/sow/sow.cgi)
[暗黒編](http://o8o8.o0o0.jp/wolf/sow.cgi)
[天空の回廊](http://endlessloop.skr.jp/sow/sow.cgi)
[ぽわわ](http://test-kunitori.ddo.jp/jinro/sow/sow.cgi)
[薔薇の下](http://lup.lunare.org/sow/sow.cgi)
[人狼輪廻](http://monooki.sakura.ne.jp/sow/sow.cgi)
[幻夢](http://schicksal.sakura.ne.jp/sow/sow.cgi)
[あず本国](http://asbntby.sakura.ne.jp/sow/sow.cgi)
[黒白国](http://wolf.nacht.jp/sw/sow.cgi)

☆がついている国はプロローグでも抽出が可能です。
ついていない国はプロローグでは抽出できません。

### つぶやき

まあやってることはつまりcgiにpnoを投げるリンクを置いてるだけなので、たいしたことないスクリプトです。
人狼物語に元からこのボタンがついていてほしかった。
