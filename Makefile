.PHONY: env build run lint unit-test integration-test e2e-test db-reset

COMPOSE=docker compose --project-directory . -f docker/docker-compose.yml
DOCKER_RUN=$(COMPOSE) run --rm --no-deps -e FORCE_COLOR=1 app

env:
	@test -f .env || cp .env.default .env

build: env
	$(COMPOSE) build app

run: env
	$(COMPOSE) up --build

lint: env
	$(DOCKER_RUN) pnpm run lint

unit-test: env
	$(DOCKER_RUN) pnpm run test:unit

integration-test: env
	$(COMPOSE) run --rm --build -e FORCE_COLOR=1 app pnpm run test:integration

e2e-test: env
	$(COMPOSE) run --rm --build -e FORCE_COLOR=1 app pnpm run test:e2e

db-reset: env
	$(COMPOSE) down -v
