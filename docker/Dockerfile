FROM node:22-alpine

WORKDIR /app

ENV HUSKY=0

RUN npm install -g pnpm@9.15.5

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY .env.default ./.env
COPY tsconfig.base.json tsconfig.json tsconfig.build.json tsconfig.jest.json ./
COPY babel.config.cjs eslint.config.js jest.config.cjs nodemon.json ./
COPY src ./src
COPY tests ./tests

RUN pnpm run build

ENV NODE_ENV=production
ENV API_PORT=8080

USER node

EXPOSE 8080

CMD ["node", "dist/index.js"]
