FROM node:24-alpine AS build
WORKDIR /repo
RUN npm install -g pnpm@11
COPY . .
RUN pnpm install --frozen-lockfile
RUN VITE_API_MODE=http pnpm --filter @zeyna/contracts generate && VITE_API_MODE=http pnpm --filter @zeyna/web build

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html
