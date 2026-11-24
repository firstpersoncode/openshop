.PHONY: dev build lint typecheck test test-go vet-go fmt-go

dev:
	pnpm dev

build:
	pnpm build

lint:
	pnpm lint

typecheck:
	pnpm typecheck

test: test-go

test-go:
	cd services/backend && go test ./...

vet-go:
	cd services/backend && go vet ./...

fmt-go:
	cd services/backend && test -z "$$(gofmt -l .)"
