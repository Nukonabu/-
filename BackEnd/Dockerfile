FROM node:22

WORKDIR /app

RUN apt-get update && apt-get install -y default-mysql-client

# package.json系をコピーする
COPY package*.json ./

RUN npm install

# ライブラリインストール
RUN npm install express cors prisma @prisma/client mysql2 dotenv

COPY . .

EXPOSE 3000


