# Unifiedpost practice backend
FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY src ./src
# COPY .env.example ./.env.example

EXPOSE 3000
CMD ["node", "src/app.js"]

