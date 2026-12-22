// Command scoreboard serves the Flag submission and 4-stage live leaderboard for Corner.
package main

import (
	"context"
	"errors"
	"flag"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"storyctf/internal/scoreboard"
)

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func main() {
	defaultAddr := envOr("ADDR", "")
	if defaultAddr == "" {
		if port := os.Getenv("PORT"); port != "" {
			defaultAddr = ":" + port
		} else {
			defaultAddr = ":8090"
		}
	}
	addr := flag.String("addr", defaultAddr, "HTTP listen address (env: ADDR or PORT)")
	dataPath := flag.String("data", envOr("DATA_FILE", "scoreboard.json"), "path to JSON persistence file (env: DATA_FILE)")
	adminKey := flag.String("admin-key", os.Getenv("ADMIN_KEY"), "optional key enabling /api/admin/export.csv and /api/admin/reset (env: ADMIN_KEY)")
	flag.Parse()

	store, err := scoreboard.NewStore(*dataPath)
	if err != nil {
		log.Fatalf("init store: %v", err)
	}
	srv := scoreboard.NewServer(store, *adminKey)
	httpSrv := &http.Server{
		Addr:              *addr,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 5 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	done := make(chan os.Signal, 1)
	signal.Notify(done, syscall.SIGINT, syscall.SIGTERM)
	go func() {
		<-done
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = httpSrv.Shutdown(ctx)
	}()

	log.Printf("Corner scoreboard listening on %s (data=%s, admin=%v)", *addr, *dataPath, *adminKey != "")
	if err := httpSrv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}
