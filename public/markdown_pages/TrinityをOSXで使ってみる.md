Total: &counter; (Today: &counter(today); / Yesterday: &counter(yesterday);)

時刻アンカーから発言ポップアップ等できる便利なツール・[Trinity - extensions for werewolves](http://pixygarden.net/hm/wolf/?p=Trinity)。
WebアプリケーションなのでWinだけでなくMacやUNIXでも使用できるようですが、MacやUNIXではサーバを構築するという一手間が必要になります。
ありがたいことにMacOSXには標準でその機能が付いています。ここではローカルサーバを構築しTrinityが動くまでの方法を、簡単にですが解説していきます。

なお、あくまで私の環境（OSX10.4.11(PPC)）での事例になりますので、各自の環境による差違はご容赦ください。またアプリの使い方等細かいことは、ぐぐる先生にでもお尋ねください。


# 用意するもの
- [Trinity - extensions for werewolves](http://pixygarden.net/hm/wolf/?p=Trinity) 本体
- テキストエディタ （[mi](http://mimikaki.net/index.html) など ※改行コードは必ず「LF(UNIX)」で）
- パーミッション変更できるアプリ （[Fugu](http://rsug.itd.umich.edu/software/fugu/)、[BatChmod](http://www.macchampion.com/arbysoft/Welcome.html) 等。ターミナルでも可能）
- [TinkerTool](http://www.bresink.com/osx/TinkerTool.html) （システム関連の隠し機能をいじるためのアプリ。[MainMenu](http://www.santasw.com/)等でも可能）
- 最後までやり遂げようとする意志

# ローカルサーバ構築
- テキストエディタで /etc/httpd/users/ユーザ名.conf を書き換える
（参考：http://homepage1.nifty.com/glass/tom_neko/web/web_cgi_osx.html）
さらに「Options MultiViews ExecCGI Includes」（<span style="color: red"> **Indexes** </span>を削る）とするのも忘れずに

- システム環境設定の「共有」でパーソナルWeb共有を「開始」


# Trinity設置
- /Users/ユーザ名/Sites/ に 解凍した中身を置く
フォルダ名が長いので「Trinity」に。
index.cgiを消去してindex.rbをindex.cgiにリネーム。
（Trinity Server (SHTTPD).exe はWin以外では必要ないので消去しても可）

- リネームしたindex.cgi をテキストエディタで開き、冒頭を「#!/usr/bin/ruby」に変更して保存

- パーミッション設定
|  |  |
| --- | --- |
| index.cgi、toolsフォルダ、viewフォルダ | 755 |
| privateフォルダ、private/imgフォルダ、private/logフォルダ | 777 |
| private/user.cfg、private/log/Trinity.log | 666 |
| その他 | 644 |

- [TinkerTool](http://www.bresink.com/osx/TinkerTool.html)で「隠されたファイルおよびシステムファイルを表示」する

- .htaccess作成
テキストエディタで新規書類を作り（改行コードはLF(UNIX)に）、

>  DirectoryIndex index.cgi

　　と書きこんで .htaccess と言う名前（頭の「<span style="color: red"> **.** </span>」を忘れずに）で Trinityディレクトリに保存


- Webブラウザで http://localhost/~ユーザ名/Trinity/ にアクセス
公式には「IE 6.x 及び Firefox 1.5.x or 2.x 専用」となっていますが、私の環境ではSafari3（Mac版） でも動作しました。

# おまけ
表示されるキャラ画像は、一度起動するとprivate/imgディレクトリに書きこまれます。
ここのface*.jpgを置き換えれば、旧キャラ画像等自分の好きな画像に変えることができます。入れ替えても変化しないときは、ブラウザのキャッシュを消去してリロードしましょう。

# おわりに
上記の方法でTrinityは一応動きます（時刻アンカーポップアップなど）が、書き込み等の確認はしていません。バグ・改善・要望等は[作者さんのページ](miyamo.md)へどうぞ。
しかしなにぶん素人仕事なので、なにかおかしいところがあるかもしれません。ご意見・ご感想等ありましたら是非お願いします。

最後までご拝読ありがとうございました。


- うろ覚えで書くけど、index.cgiは確かWindows用のexeになってると思うから、index.cgiを消してindex.rbをindex.cgiにリネームで幾つかの工程は省略できるんじゃないかな。 --  &new{2008-06-20 (金) 19:19};
    - ご指摘ありがとうございます。なるほど、そうだったんですか＞index.cgiはWindows用のexe<br>確認してみたところ、その方法で動きましたので訂正しました。手間は少ない方がいいですよね。ありがとうございました！ --  &new{2008-06-20 (金) 23:40};

