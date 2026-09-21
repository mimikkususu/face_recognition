FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# TypeScript をビルド
RUN npm run build

EXPOSE 3001

# dist/app.js を実行
CMD ["node", "dist/app.js"]
