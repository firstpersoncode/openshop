FROM golang:1.27.4 AS builder

WORKDIR /src

COPY go.mod ./
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/openshop-api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot

COPY --from=builder /out/openshop-api /openshop-api

EXPOSE 8080
USER nonroot:nonroot
ENTRYPOINT ["/openshop-api"]
