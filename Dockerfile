# syntax=docker/dockerfile:1
# bct-website — Next.js 16 (output: standalone), port dari web-starter (referensi platform VPS,
# ADR 2026-09-26). Base `node:24.24.0-alpine` di-pin tag + digest index multi-arch (sama dengan
# web-starter/control-plane).
#
# KONTRAK runtime (dipakai templates/web-client di repo infra):
#   port 3000 (HOSTNAME=0.0.0.0) · GET /api/health → 200 {"status":"ok"} · uid:gid 1001:1001 ·
#   rootfs read-only; hanya /tmp dan /app/.next/cache yang writable (tmpfs) ·
#   env: SITE_URL (wajib); CONTACT_ENABLED + SMTP_HOST/PORT/USER/FROM_ADDRESS/PASSWORD_FILE (kanal email
#   /api/lead, kontrak web-starter); LEAD_WEBHOOK_URL (opsional). Tanpa kanal → /api/lead 503.
#   TURNSTILE_SITE_KEY + TURNSTILE_SECRET_FILE (opsional, berpasangan; salah satu saja → exit 1; G-43).
#   UMAMI_SCRIPT_URL + UMAMI_WEBSITE_ID (opsional, berpasangan, dibaca saat request; G-47).
#   Container TIDAK boleh diberi port publik: IP klien rate limit dipercaya dari Traefik.
ARG NODE_IMAGE=node:24.24.0-alpine@sha256:15a7b52d570fc0d3f2a7700d7d7cbaefb5817d388bc0c93a895678c402e965a8

# ---- deps: dependency lengkap (devDeps dibutuhkan untuk build) ----
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

# ---- build: next build (standalone). next/font mengunduh font Google di tahap ini. ----
FROM ${NODE_IMAGE} AS build
WORKDIR /app
# NODE_ENV=production eksplisit: 'unsafe-eval' CSP hanya boleh ada di `next dev` (G-14/G-15);
# jangan pernah membangun artefak deploy dengan NODE_ENV=development / --debug-prerender.
ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Beda dari web-starter: `sharp` (+ libvips @img/*) TIDAK dibuang — optimasi next/image dipakai
# untuk foto hero beranda (next.config.ts). Cache hasil optimasi → /app/.next/cache (tmpfs).
RUN npm run build

# ---- runner: tanpa npm/devDeps, user non-root ----
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

# G-52: busybox di base image resmi masih 1.38.0-r9 (Trivy HIGH CVE-2026-124747 dkk., perbaikan
# di repo Alpine 1.38.0-r13). Upgrade hanya paket busybox di image runtime; hapus baris ini setelah
# base image node:24.x-alpine membawa versi yang sudah ditambal.
# hadolint ignore=DL3018
RUN apk upgrade --no-cache busybox busybox-binsh ssl_client

# User non-root (uid/gid 1001); npm/corepack dihapus dari image runtime (tidak dipakai).
RUN addgroup -S -g 1001 nextjs \
 && adduser -S -D -H -u 1001 -G nextjs -s /sbin/nologin nextjs \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack

# Standalone tidak menyalin public/ dan .next/static → salin manual (docs output.md).
# assets/fonts/ ikut ter-trace ke standalone (components/og/fonts.ts), padahal 7 kartu OG + /icon
# dirender statis saat build — tidak dibaca saat runtime; dibiarkan (±240 KB, lisensi OFL ikut).
COPY --from=build --chown=root:root /app/.next/standalone ./
COPY --from=build --chown=root:root /app/.next/static ./.next/static
COPY --from=build --chown=root:root /app/public ./public

# File aplikasi milik root (read-only bagi uid 1001). Cache Next → tmpfs di compose.
# Mode 1777 (seperti /tmp): `--tmpfs /app/.next/cache` menyalin MODE direktori image tetapi
# pemiliknya root:root — dengan 755 uid 1001 tidak bisa menulis (temuan smoke test web-starter).
RUN mkdir -p /app/.next/cache && chown nextjs:nextjs /app/.next/cache && chmod 1777 /app/.next/cache

USER 1001:1001
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]

CMD ["node", "server.js"]
