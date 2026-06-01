FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY web/core-api/package.json web/core-api/

RUN npm ci --workspaces --include-workspace-root

COPY shared/ shared/
COPY web/core-api/ web/core-api/

FROM node:24-alpine AS production

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

WORKDIR /app

RUN chown nodejs:nodejs /app

USER nodejs

COPY --from=builder --chown=nodejs:nodejs /app .

ENV NODE_ENV=production

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

ENTRYPOINT ["node", "--experimental-strip-types", "web/core-api/app.ts"]
