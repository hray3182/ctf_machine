BINARY := storyctf
VERSION ?= 0.2.0
LDFLAGS := -s -w -X main.version=$(VERSION)
PLAYER_FILES := docs/README-player.txt internal/webassets/assets/font-license.txt
CHALLENGE := dist/corner-challenge
CHALLENGE_FLAGS := -s -w -X main.edition=challenge
CHALLENGE_FILES := docs/README-challenge.txt internal/webassets/assets/font-license.txt internal/webassets/trial/three-license.txt

.PHONY: build windows linux release dev run flags test test-browser vet clean challenge room stills release-challenge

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

challenge:
	go run . --challenge --dev --no-open --addr=127.0.0.1:18789

.PHONY: play play-scene play-stills test-play test-play-3d release-play
PLAY := dist/corner-play
PLAY_FILES := docs/README-play.txt internal/webassets/assets/font-license.txt internal/webassets/trial/three-license.txt internal/book/www/go-jose-license.txt internal/restore/www/x-image-license.txt

play:
	go run ./cmd/play --dev --no-open

play-scene:
	npm run build:play --prefix tools/room

play-stills: play-scene
	CORNER_STILLS=1 go test -count=1 -tags=browser -run TestChapterStills ./internal/restore

test-play:
	go test -count=1 -tags=browser -v ./internal/restore

test-play-3d:
	CORNER_3D=1 go test -count=1 -tags=browser -timeout 5m -v -run TestChapterWebGL ./internal/restore

release-play:
	mkdir -p dist
	CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o $(PLAY).exe ./cmd/play
	CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o $(PLAY) ./cmd/play
	zip -qjX $(PLAY)-windows-amd64.zip $(PLAY).exe $(PLAY_FILES)
	zip -qjX $(PLAY)-linux-amd64.zip $(PLAY) $(PLAY_FILES)

.PHONY: book book-scene book-stills test-book release-book
BOOK := dist/corner-1951
BOOK_FILES := docs/README-book.txt internal/webassets/assets/font-license.txt internal/webassets/trial/three-license.txt internal/book/www/go-jose-license.txt internal/book/www/jose-license.txt

book:
	go run ./cmd/book --dev --no-open

book-scene:
	npm run build:book --prefix tools/room

book-stills:
	CORNER_STILLS=1 go test -count=1 -tags=browser -run TestBookStills ./internal/book
	npm run build:book --prefix tools/room

test-book:
	go test -count=1 -tags=browser -v ./internal/book

release-book:
	mkdir -p dist
	CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o $(BOOK).exe ./cmd/book
	CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "-s -w" -o $(BOOK) ./cmd/book
	zip -qjX $(BOOK)-windows-amd64.zip $(BOOK).exe $(BOOK_FILES)
	zip -qjX $(BOOK)-linux-amd64.zip $(BOOK) $(BOOK_FILES)

room:
	npm run build --prefix tools/room

stills: room
	CORNER_STILLS=1 go test -count=1 -tags=browser -run TestRenderRoom ./internal/app

release-challenge:
	mkdir -p dist
	CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "$(CHALLENGE_FLAGS)" -o $(CHALLENGE).exe .
	CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags "$(CHALLENGE_FLAGS)" -o $(CHALLENGE) .
	zip -qjX $(CHALLENGE)-windows-amd64.zip $(CHALLENGE).exe $(CHALLENGE_FILES)
	zip -qjX $(CHALLENGE)-linux-amd64.zip $(CHALLENGE) $(CHALLENGE_FILES)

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
