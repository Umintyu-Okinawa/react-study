# 犬の画像ギャラリーアプリ（MVP）

React + TypeScriptで実装された犬の画像ギャラリーアプリケーションです。The Dog APIを使用して犬の画像を表示し、お気に入り機能を提供します。

## 技術スタック

- React 19.2.3
- TypeScript 4.9.5
- React Router (react-router-dom)
- useContext（状態管理）
- localStorage（お気に入りの永続化）

## 起動手順

1. 依存関係のインストール
```bash
npm install
```

2. 環境変数の設定

プロジェクトルートに `.env` ファイルを作成し、以下の内容を記述してください：

```env
# Viteを使用する場合
VITE_DOG_API_KEY=your_api_key_here

# Create React Appを使用する場合（現在のプロジェクト）
REACT_APP_DOG_API_KEY=your_api_key_here
```

**重要**: 
- APIキーは [The Dog API](https://thedogapi.com/) で取得してください
- `.env` ファイルは `.gitignore` に含まれていることを確認してください
- 実際のAPIキーをリポジトリにコミットしないでください

3. 開発サーバーの起動
```bash
npm start
```

4. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## 機能一覧

### 1. 犬の画像一覧（/dogs）
- 初回ロード時にThe Dog APIから画像リストを取得して表示
- 各カードに画像、犬種名（N/A対応）、お気に入りトグルボタンを表示
- 画像クリックで詳細ページへ遷移
- 一覧データはContextに保持（ページ遷移しても保持）

### 2. 犬の画像詳細（/dogs/:imageId）
- 選択された画像と詳細情報（犬種、体重、体高、原産国、気質等）を表示
- 詳細情報はAPIから取得
- 「別の画像を見る」ボタンで同じ犬種の別画像を取得（最大3回リトライ）
- お気に入りトグルボタン

### 3. お気に入り（/favorites）
- お気に入り画像一覧を表示
- トグルで解除（削除）可能
- localStorageとContextが同期（再読込でも保持）

### 4. グローバルメニュー
- 常時表示のヘッダー
- 「犬の画像一覧」「お気に入り」へのリンク

## ディレクトリ構成

```
src/
├── api/
│   └── dogApi.ts                    # The Dog API クライアント
├── components/
│   ├── AppLayout.tsx                # レイアウト（Header + Outlet）
│   ├── AppLayout.css
│   ├── GlobalNav.tsx                # グローバルナビゲーション
│   ├── GlobalNav.css
│   ├── DogCard.tsx                  # 画像カード
│   ├── DogCard.css
│   ├── DogGrid.tsx                  # グリッドレイアウト
│   ├── DogGrid.css
│   ├── FavoriteButton.tsx           # お気に入りボタン
│   ├── FavoriteButton.css
│   ├── DetailPanel.tsx              # 詳細パネル
│   ├── DetailPanel.css
│   ├── Loading.tsx                  # ローディング表示
│   ├── Loading.css
│   ├── ErrorMessage.tsx             # エラーメッセージ
│   └── ErrorMessage.css
├── contexts/
│   └── DogGalleryContext.tsx        # 状態管理Context
├── pages/
│   ├── DogsListPage.tsx             # 一覧ページ
│   ├── DogsListPage.css
│   ├── DogDetailPage.tsx           # 詳細ページ
│   ├── DogDetailPage.css
│   ├── FavoritesPage.tsx            # お気に入りページ
│   ├── FavoritesPage.css
│   ├── NotFoundPage.tsx             # 404ページ
│   └── NotFoundPage.css
├── types/
│   ├── dog.ts                       # Dog API型定義
│   └── favorites.ts                 # お気に入り型定義
├── App.tsx                           # ルーティング設定
└── index.tsx                         # エントリーポイント
```

## ルーティング

- `/` → `/dogs` にリダイレクト
- `/dogs` → 犬の画像一覧
- `/dogs/:imageId` → 犬の画像詳細
- `/favorites` → お気に入り
- その他 → 404 Not Found

## API仕様

### The Dog API

- **画像検索**: `GET https://api.thedogapi.com/v1/images/search`
  - パラメータ: `limit`, `size`, `has_breeds`（オプション）
  - ヘッダ: `x-api-key`

- **画像詳細**: `GET https://api.thedogapi.com/v1/images/{image_id}`
  - ヘッダ: `x-api-key`

- **同犬種の別画像**: `GET https://api.thedogapi.com/v1/images/search?breed_ids={breedId}&limit=1`
  - ヘッダ: `x-api-key`

## 状態管理

- **Context**: 一覧データ、詳細キャッシュ、お気に入り（メモリ）
- **localStorage**: お気に入りのみ永続化（キー: `dog-gallery:favorites`）

## セキュリティ

- 外部リンクを開く場合は `target="_blank" rel="noopener noreferrer"` を必ず付与

## 手動テスト手順（DoD対応）

1. **環境変数設定の確認**
   - `.env` ファイルにAPIキーが設定されていることを確認
   - アプリ起動時にAPIが正常に呼び出されることを確認

2. **一覧ページの動作確認**
   - 初回ロード時に画像一覧が表示されることを確認
   - 各カードに画像、犬種名（N/A対応）、お気に入りボタンが表示されることを確認
   - 画像クリックで詳細ページに遷移することを確認
   - ページ遷移後も一覧データが保持されることを確認

3. **お気に入り機能の確認**
   - 一覧ページでお気に入りボタンをクリック → お気に入りに追加されることを確認
   - 再度クリック → お気に入りから削除されることを確認
   - お気に入りページで追加した画像が表示されることを確認

4. **詳細ページの動作確認**
   - 詳細ページで画像、犬種名、体重、体高、原産国、気質が表示されることを確認
   - 情報がない項目は 'N/A' と表示されることを確認
   - お気に入りボタンが機能することを確認

5. **別画像取得機能の確認**
   - 詳細ページで「別の画像を見る」ボタンをクリック
   - 同じ犬種の別画像が表示されることを確認
   - 同じ画像IDが返ってきた場合は最大3回リトライされることを確認

6. **localStorage永続化の確認**
   - お気に入りを追加後、ブラウザをリロード
   - お気に入りが保持されていることを確認
   - お気に入りページで正しく表示されることを確認

7. **ルーティングの確認**
   - `/` にアクセス → `/dogs` にリダイレクトされることを確認
   - 存在しないパスにアクセス → 404ページが表示されることを確認
   - グローバルメニューのリンクが機能することを確認

8. **エラーハンドリングの確認**
   - APIキーが無効な場合、エラーメッセージが表示されることを確認
   - ネットワークエラー時に適切なエラー表示がされることを確認

9. **空値耐性の確認**
   - 犬種情報がない画像でも 'N/A' と表示され、アプリが正常に動作することを確認
   - 詳細情報の各項目が空の場合も 'N/A' と表示されることを確認

10. **操作動画の撮影（チェック項目）**
    - 一覧ページの表示とお気に入り追加
    - 詳細ページの表示と別画像取得
    - お気に入りページの表示と削除
    - ブラウザリロード後のお気に入り保持確認

## 操作動画の撮り方

以下の手順で2〜3分の操作動画を撮影してください：

1. **準備**
   - 画面録画ツールを起動（例: OBS Studio、Windows標準の録画機能等）
   - ブラウザでアプリを開く

2. **撮影内容（順序通り）**
   - 一覧ページの表示（画像が読み込まれる様子）
   - お気に入りボタンをクリックして追加
   - 画像をクリックして詳細ページへ遷移
   - 詳細情報の確認（犬種名、体重、体高等）
   - 「別の画像を見る」ボタンをクリック
   - お気に入りページへ遷移
   - お気に入り一覧の確認
   - お気に入りを削除
   - ブラウザをリロード
   - お気に入りが保持されていることを確認

3. **チェック項目**
   - すべての機能が正常に動作していること
   - エラーが発生していないこと
   - UIが適切に表示されていること
