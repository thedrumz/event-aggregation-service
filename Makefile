.PHONY: run lint unit-test

COMPOSE=docker compose -f docker/docker-compose.yml
DOCKER_RUN=$(COMPOSE) run --rm --no-deps -e FORCE_COLOR=1 app

run:
	$(COMPOSE) up --build

lint:
	$(DOCKER_RUN) pnpm run lint

unit-test:
	$(DOCKER_RUN) pnpm run test:unit
