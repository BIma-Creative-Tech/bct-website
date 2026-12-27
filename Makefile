# Kontrak standar kit: CI, hook kit, dan Claude memanggil target ini.
# Proyek butuh Node 24 (`engines` >=24 <25). Bila `node` di host bukan 24 (mis. host VPS: Node 22),
# perintah npm dijalankan di container NODE_IMAGE dengan repo di-mount, dibatasi CPUS/MEM supaya
# tidak mengganggu container produksi di host yang sama.
.PHONY: setup dev lint test build push up down logs

NODE_IMAGE ?= node:24.24.0-bookworm-slim
IMAGE ?= bct-website
IMAGE_TAG ?= local
SITE_URL ?= http://localhost:3000
CPUS ?= 1
MEM ?= 2g

NODE_MAJOR := $(shell node -p 'process.versions.node.split(".")[0]' 2>/dev/null)
ifeq ($(NODE_MAJOR),24)
RUN :=
RUN_DEV :=
else
DOCKER_NODE := docker run --rm --cpus=$(CPUS) --memory=$(MEM) -v "$(CURDIR):/app" -w /app \
	-e NEXT_TELEMETRY_DISABLED=1 -e SITE_URL=$(SITE_URL)
RUN := $(DOCKER_NODE) $(NODE_IMAGE)
RUN_DEV := $(DOCKER_NODE) -it -p 127.0.0.1:3000:3000 $(NODE_IMAGE)
endif

# npm ci hanya bila lockfile lebih baru dari node_modules.
node_modules: package-lock.json
	$(RUN) npm ci --no-audit --no-fund
	@touch node_modules

setup: node_modules   ## pasang dependency + hook gitleaks pre-commit
	git config core.hooksPath .githooks

dev: node_modules     ## dev server di http://localhost:3000 (SITE_URL wajib)
	$(RUN_DEV) npm run dev -- -H 0.0.0.0

lint: node_modules    ## eslint (0 warning) + typecheck
	$(RUN) sh -c 'npm run lint && npm run typecheck'

test: node_modules    ## vitest (tests/unit), tanpa container tambahan
	$(RUN) npm test

build:                ## image Docker lokal (CI yang membangun image rilis)
	docker build -t $(IMAGE):$(IMAGE_TAG) .

push:                 ## tidak dipakai: CI push ke ghcr.io/bima-creative-tech/bct-website
	@echo "n/a: image rilis di-push oleh CI (.github/workflows/ci.yml)"

up:                   ## uji kontrak image lokal (docker-compose.yml, port 127.0.0.1:3000)
	docker compose up -d --build

down:
	docker compose down

logs:
	docker compose logs -f --tail=100
