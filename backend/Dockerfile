FROM node:20-alpine

WORKDIR /app
RUN corepack enable

# Copy workspace root: lockfile + package.json + pnpm-workspace.yaml
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# Copy source code của từng package
COPY backend ./backend

# Cài deps chỉ cho backend (vẫn dùng lockfile của workspace)
RUN pnpm install --filter ./backend... --frozen-lockfile

# Chuyển vào backend để build & run
WORKDIR /app/backend

RUN pnpm prisma:generate
RUN pnpm run build

ENV NODE_ENV=production
ENV PORT=4000

CMD ["node", "dist/src/server.js"]

