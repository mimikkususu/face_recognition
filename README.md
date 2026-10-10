# face_recognition
顔認証アプリ
<<<<<<< HEAD

### 目次
| | |
| -- | -- |
| 1 |  [基本機能](#基本機能) |
| 2 | [構築手順](#構築手順) |
| 3 | [今後の実装](#今後の実装)　|

### 基本機能



### 構築手順
1. face_recognition > backend　にて、以下を実行
~~~ 
npm i 
~~~
<br>

2. face_recognition > backendにて、以下を実行
~~~ 
docker-compose up -d 
~~~
dockerにて、**face-backend**というコンテが起動していることを確認してください。
<br>

3. face_recoginition > frontendにて、以下を実行
~~~
npm i
npm run start
~~~
localhost:8000が出て、ホーム画面が表示されれば成功！

### 今後の実装
- mysqlに切り替える
- 編集機能の実施
- 同じ人が登録すると弾かれる実装
- solrの実装
- 写真で顔登録の実装
映像をもとに特徴量をとっていたけど、特徴量をとるだけだと後から見返すときに顔から判断がつかないからちょっと微妙そう
写真を撮って保存できる機能があったらいいかも
写真の情報は暗号化できる？