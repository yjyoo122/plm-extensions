# Fusion Manage UX

[English](../.github/README.md) · **日本語** · [한국어](../docs/README-ko.md)

<!-- version -->
**最新バージョン: Version 4** (2026-12-22) · [ダウンロード](https://github.com/yjyoo122/plm-extensions/releases/latest) · [変更内容](../CHANGELOG.md#日本語)<br>
ベース: オリジナルの 2026-12-17 版、コミット [`0287f47`](https://github.com/dickmans/plm-extensions/commit/0287f47)
<!-- /version -->

お使いの Autodesk Fusion Manage テナントですぐに使える Web アプリ集です。PLM ポータル、BOM エディタ、ダッシュボード、管理ツールが含まれます。

本エディションは、Sven Dickmans 氏の [plm-extensions](https://github.com/dickmans/plm-extensions) をもとにしています。アプリ本体はそのままに、簡単に始められる Windows 用パッケージ、セットアップウィザード、日本語と韓国語の画面表示を追加しました。

> 本ソフトウェアは **Autodesk の公式製品ではありません**。現状のまま提供され、保証やサポートはありません。

## クイックスタート（Windows）

1. [最新バージョン](https://github.com/yjyoo122/plm-extensions/releases/latest)のページから zip ファイルをダウンロードします。
2. 任意のフォルダに展開し、`Start.cmd` をダブルクリックします。
3. ブラウザでセットアップウィザードが開きます。画面の案内に沿って、お使いのテナントに接続します。
4. ウィザードが完了したら、概要ページ（`http://localhost:8080`）でアプリを選びます。

PC へのインストールは不要で、PC の管理者権限も必要ありません。所要時間は約 10 分です。各手順は[インストールと利用の手引き](../docs/INSTALL-ja.md)で詳しく説明しています。

テナントの一般設定で Client ID を許可する権限、または代わりに設定してくれる管理者が必要です。また、BOM 関連のアプリには `Tree Navigator` という名前の BOM ビューが必要です（手引きを参照）。

## ドキュメント

| ドキュメント | 内容 |
| -- | -- |
| [インストールと利用の手引き](../docs/INSTALL-ja.md) | 導入手順、日常の使い方、トラブルシューティング、更新方法 |
| [複数のテナントを使い分ける](../docs/TENANTS-ja.md) | 複数のテナントを保存し、切り替える方法 |
| [ブラウザ拡張機能](../docs/CHROME-EXTENSION.md#日本語) | Chrome からアプリを開く、起動する、停止する方法 |
| [管理ユーティリティ](../docs/ADMIN-UTILITIES-ja.md) | 2 つの管理ツールに必要な、2 つ目の APS アプリケーションの設定 |
| [バージョン履歴](../CHANGELOG.md#日本語) | 各バージョンの変更内容 |

開発者向け（英語のみ）: [オリジナルの README](../README.md)、[フレームワークのドキュメント](../claude)、[翻訳の仕組み](../docs/I18N.md)、[オリジナルの更新の取り込み](../docs/UPDATING.md)

## 本エディションで追加した機能

- **Windows 用パッケージ**: 展開してダブルクリックするだけで使えます。Node.js も同梱しています。
- **セットアップウィザード**: テナント名と Client ID を入力すると、テナントのワークスペースを自動で検出します。どの Fusion Manage テナントでも使えます。
- **英語、日本語、韓国語に対応**: 画面上部でいつでも言語を切り替えられます。
- **ブラウザ拡張機能**: Fusion Manage のメニューに項目を追加し、起動と停止のボタンも使えます。
- **便利なボタン**: ホーム、フルスクリーン、設定のボタンに加え、アイテムが必要なアプリにはアイテム選択画面を用意しました。

## 使用中のバージョンの確認方法

- アプリの概要ページ左側のボタン欄に**インストール済みバージョン**が表示されます。セットアップウィザードの上部にも表示されます（Version 4 以降）。
- このページ上部の最新バージョンと比べてください。すべてのバージョンは [Releases](https://github.com/yjyoo122/plm-extensions/releases) と[バージョン履歴](../CHANGELOG.md#日本語)で確認できます。
- 各バージョンには、もとにしたオリジナルの日付とコミットも記載しているため、どのコードから作られたかをいつでもたどれます。

## アプリケーション一覧

| 画面 | アプリケーション |
| -- | -- |
| <img src="../public/images/app-portal.jpg" width="420"> | **PLMポータル**<br>たまにしかPLMを使わない方でも、最新の製品データをすばやく確認できます。タブレットでも快適に使えます。<br>[▶ 動画（英語）](https://youtu.be/xSsV0A1iMLs) |
| <img src="../public/images/app-product-catalog.png" width="420"> | **製品ポートフォリオカタログ**<br>営業チームが製品カテゴリや製品ラインから製品を探し、技術仕様、ドキュメント、BOMを確認できます。<br>[▶ 動画（英語）](https://youtu.be/hroRMjZzueQ) |
| <img src="../public/images/app-workspace-navigator.png" width="420"> | **ワークスペースナビゲータ**<br>ワークスペースビュー、ブックマーク、最近表示したレコードをもとに、複数のレコードをまとめて表示、比較、一括編集できます。<br>[▶ 動画（英語）](https://youtu.be/jHBkAuEh32g) |
| <img src="../public/images/app-mobile-client.png" width="420"> | **モバイルクライアント**<br>スマートフォンで製品データの確認と入力、ドキュメント管理、ワークフローアクションの実行、新しいプロセスの開始ができます。 |
| <img src="../public/images/app-services-portal.png" width="420"> | **サービスポータル**<br>サービスチームがBOMをたどってドキュメントを入手し、スペアパーツリクエストや問題レポートを作成できます。<br>[▶ 動画（英語）](https://youtu.be/VV68HAJaeF4) |
| <img src="../public/images/app-process-dashboard.png" width="420"> | **プロセス ダッシュボード**<br>問題レポートの登録など、1つの業務プロセスだけに絞ったシンプルな画面です。製造、サービス、サプライヤ、顧客が使えます。<br>[▶ 動画（英語）](https://youtu.be/VkxJXRQ9Pmg) |
| <img src="../public/images/app-product-data-explorer.png" width="420"> | **製品データエクスプローラ**<br>KPI、チャート、3Dのハイライト表示で設計を確認し、足りないデータを一括編集で補えます。<br>[▶ 動画（英語）](https://youtu.be/hLNB3z_lp2k) |
| <img src="../public/images/app-reports-dashboard.png" width="420"> | **レポート ダッシュボード**<br>PLMの複数のグラフと表形式のレポートを、常に最新の状態で1画面に表示します。<br>[▶ 動画（英語）](https://youtu.be/quNaLQLAT3Q) |
| <img src="../public/images/app-projects-dashboard.png" width="420"> | **プロジェクト ダッシュボード**<br>すべてのプロジェクトの進捗を1画面で把握できます。 |
| <img src="../public/images/app-compare.png" width="420"> | **BOM比較**<br>2つのBOMを、連動する3Dビューアとともに並べて比較できます。<br>[▶ 動画（英語）](https://youtu.be/LCwprtYzqqg) |
| <img src="../public/images/app-mbom-editor.png" width="420"> | **製造BOMエディタ**<br>生産技術者がエンジニアリングBOMをもとに製造BOMを作成できます。拠点ごとの製造BOMにも対応します。<br>[▶ 動画（英語）](https://youtu.be/qVhhKlrf1S0) |
| <img src="../public/images/app-sbom-editor.png" width="420"> | **サービスBOMエディタ**<br>エンジニアリングBOMをもとに、スペアパーツ、サービスキット、サービス内容を定義できます。<br>[▶ 動画（英語）](https://youtu.be/zVnsrQyO-1o) |
| <img src="../public/images/app-variant-manager.png" width="420"> | **バリアントマネージャ**<br>色や材質などのプロパティをもとに、既存の設計からBOMのバリアントを作成できます。<br>[▶ 動画（英語）](https://youtu.be/v6ZZN3Xo-BM) |
| <img src="../public/images/app-instances.png" width="420"> | **BOMインスタンスエディタ**<br>BOM内の同じアイテムの1個1個について、シリアル番号などの属性を管理できます。 |
| <img src="../public/images/app-abom.png" width="420"> | **As-Built BOMエディタ**<br>特定の1台のBOMを作成し、実際の部品を製造から廃棄まで追跡できます。 |
| <img src="../public/images/app-class-browser.png" width="420"> | **分類ブラウザ**<br>分類データから類似部品を探し、再利用につなげられます。<br>[▶ 動画（英語）](https://youtu.be/uOyj52kFLlE) |
| <img src="../public/images/app-editor.png" width="420"> | **仕様エディタ**<br>構造化された要件をもとに製品仕様を作成できます。<br>[▶ 動画（英語）](https://youtu.be/hW_XPat_Zgw) |
| <img src="../public/images/app-design-review.png" width="420"> | **デザインレビュー**<br>顧客をデザインレビューに招き、フィードバック、ファイル共有、マークアップからのタスク作成ができます。<br>[▶ 動画（英語）](https://youtu.be/AU--qJIMmlE) |
| <img src="../public/images/app-impact-analysis.png" width="420"> | **変更影響分析**<br>変更がBOM、ファイル、関連アイテムに与える影響を、承認前に確認できます。<br>[▶ 動画（英語）](https://youtu.be/6A9ZNCxqRKg) |

## 管理ユーティリティ一覧

| 画面 | ユーティリティ |
| -- | -- |
| <img src="../public/images/admin-data.png" width="420"> | **データマネージャ**<br>既存データの整理と修正を一括で行えます。<br>[▶ 動画（英語）](https://youtu.be/hL4UblHbXw0) |
| <img src="../public/images/admin-insights.png" width="420"> | **テナントインサイト**<br>ユーザのアクティビティとデータの変更をグラフで確認できます。システム管理者権限が必要です。<br>[▶ 動画（英語）](https://youtu.be/WZXGfDKGRHY) |
| <img src="../public/images/admin-comparison.png" width="420"> | **テナント比較**<br>2つのテナント、または選択したワークスペースの構成を比較できます。<br>[▶ 動画（英語）](https://youtu.be/m6bT6zMB0YY) |
| <img src="../public/images/admin-shortcuts.png" width="420"> | **管理ショートカット**<br>ワークスペース、ピックリスト、スクリプト、ロールの設定画面へ直接移動できます。<br>[▶ 動画（英語）](https://youtu.be/D_qFX90CGAI) |
| <img src="../public/images/admin-outstanding-work.png" width="420"> | **未処理作業レポート**<br>全ユーザの未処理作業を確認できます。2つ目のAPSアプリケーションが必要です（手引きを参照）。<br>[▶ 動画（英語）](https://youtu.be/zUIfiiAVwVQ) |
| <img src="../public/images/admin-users.png" width="420"> | **ユーザ設定マネージャ**<br>ワークスペースビュー、ダッシュボードのチャート、テーマを他のユーザに配布できます。2つ目のAPSアプリケーションが必要です（手引きを参照）。<br>[▶ 動画（英語）](https://youtu.be/hJjxoovwbS8) |
