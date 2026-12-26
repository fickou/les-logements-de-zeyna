ARG APP
FROM node:24-alpine AS build
ARG APP
WORKDIR /repo
RUN npm install -g pnpm@11
COPY . .
RUN pnpm install --frozen-lockfile --filter "@zeyna/${APP}..."
RUN pnpm --filter "@zeyna/${APP}" build
RUN pnpm --filter "@zeyna/${APP}" deploy --legacy --prod /out

FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out .
USER node
CMD ["node", "dist/main.js"]
