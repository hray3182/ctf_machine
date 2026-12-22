# syntax=docker/dockerfile:1

FROM golang:1.24-alpine AS builder
WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY cmd/scoreboard ./cmd/scoreboard
COPY internal/scoreboard ./internal/scoreboard

RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/corner-scoreboard ./cmd/scoreboard

FROM alpine:3.21
RUN apk add --no-cache tzdata ca-certificates \
    && adduser -D -H -u 10001 scoreboard \
    && mkdir -p /data \
    && chown scoreboard:scoreboard /data

ENV TZ=Asia/Taipei \
    ADDR=:8090 \
    DATA_FILE=/data/scoreboard.json

COPY --from=builder /out/corner-scoreboard /usr/local/bin/corner-scoreboard

USER scoreboard
WORKDIR /data
VOLUME ["/data"]
EXPOSE 8090

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8090/healthz >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/usr/local/bin/corner-scoreboard"]
