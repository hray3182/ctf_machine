BINARY := storyctf
VERSION ?= 0.2.0
LDFLAGS := -s -w -X main.version=$(VERSION)
PLAYER_FILES := docs/README-player.txt internal/webassets/assets/font-license.txt

.PHONY: build windows linux release dev run flags test test-browser vet clean

build:
	CGO_ENABLED=0 go build -trimpath -ldflags "$(LDFLAGS)" -o $(BINARY) .

windows:
	CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "$(LDFLAGS)" -o $(BINARY).exe .

linux:
	CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "$(LDFLAGS)" -o $(BINARY) .

release: windows linux
	mkdir -p dist
	zip -qjX dist/$(BINARY)-windows-amd64.zip $(BINARY).exe $(PLAYER_FILES)
	zip -qjX dist/$(BINARY)-linux-amd64.zip $(BINARY) $(PLAYER_FILES)

dev:
	go run . --dev --no-open --addr=127.0.0.1:18788

run:
	go run . --no-open

flags:
	go run . --print-flags

test:
	go test ./...

test-browser:
	go test -count=1 -tags=browser -run TestBrowser -v ./internal/app

vet:
	go vet ./...

clean:
	rm -f $(BINARY) $(BINARY).exe
