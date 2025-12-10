FROM node:20-alpine AS build

WORKDIR /app
RUN corepack enable

# Copy workspace root
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# Copy source code cho cả backend & frontend (để workspace hiểu đủ)
COPY frontend ./frontend

# Cài deps chỉ cho frontend
RUN pnpm install --filter ./frontend... --frozen-lockfile

WORKDIR /app/frontend

ENV VITE_API_URL=$VITE_API_URL

RUN pnpm run build

FROM nginx:alpine
COPY --from=build /app/frontend/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
