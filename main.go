package main

import (
	"crypto/sha256"
	"flag"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"time"

	"storyctf/internal/app"
	"storyctf/internal/chapters"
	"storyctf/internal/verify"
)

var (
	version        = "0.2.0"
	progressSecret = "dev-progress-secret-change-me"
)

func main() {
	var (
		addr            = flag.String("addr", "127.0.0.1:18787", "listen address (fixed port; localStorage is origin-bound)")
		dataDir         = flag.String("data", "", "data directory (default: user cache dir/StoryCTF)")
		dev             = flag.Bool("dev", false, "reload templates and frontend assets from the project directory")
		noOpen          = flag.Bool("no-open", false, "do not open the browser")
		validatorMode   = flag.String("validator", "local", "flag validator: local or cloud")
		validatorURL    = flag.String("validator-url", "", "cloud validator URL (Apps Script /exec)")
		validatorSecret = flag.String("validator-secret", "", "cloud validator shared secret")
		printFlags      = flag.Bool("print-flags", false, "print flags, SHA-256 hashes and deploy key, then exit")
		resetData       = flag.Bool("reset", false, "delete the data directory before starting")
	)
	flag.Parse()

	if *printFlags {
		printFlagsAndExit()
		return
	}

	host, port, err := net.SplitHostPort(*addr)
	if err != nil {
		log.Fatalf("invalid --addr %q: %v", *addr, err)
	}
	if port == "0" {
		log.Fatal("please use a fixed port: localStorage is bound to the origin (host and port)")
	}
	if host == "" || host == "0.0.0.0" || host == "::" {
		host = "127.0.0.1"
	}
	baseURL := "http://" + net.JoinHostPort(host, port)

	dir := *dataDir
	if dir == "" {
		cache, err := os.UserCacheDir()
		if err != nil {
			log.Fatal(err)
		}
		dir = filepath.Join(cache, "StoryCTF")
	}
	if *resetData {
		if err := os.RemoveAll(dir); err != nil {
			log.Fatalf("reset: %v", err)
		}
	}

	var v verify.Validator
	switch *validatorMode {
	case "local":
		v = verify.NewLocal(chapters.All())
	case "cloud":
		if *validatorURL == "" {
			log.Fatal("--validator=cloud requires --validator-url")
		}
		v = verify.NewCloud(*validatorURL, *validatorSecret)
	default:
		log.Fatalf("unknown validator %q (use local or cloud)", *validatorMode)
	}

	application, err := app.New(app.Config{
		DataDir:        dir,
		BaseURL:        baseURL,
		Version:        version,
		ProgressSecret: progressSecret,
		Validator:      v,
		Dev:            *dev,
	})
	if err != nil {
		log.Fatal(err)
	}

	ln, err := net.Listen("tcp", *addr)
	if err != nil {
		log.Fatalf("listen on %s: %v\n(is another copy already running?)", *addr, err)
	}

	fmt.Printf("StoryCTF %s\n", version)
	fmt.Printf("  url:       %s\n", baseURL)
	fmt.Printf("  data:      %s\n", dir)
	fmt.Printf("  validator: %s\n", *validatorMode)
	fmt.Printf("  stop:      Ctrl+C\n\n")

	if !*noOpen {
		go openBrowser(baseURL)
	}

	srv := &http.Server{
		Handler:           application.Handler(),
		ReadHeaderTimeout: 5 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	log.Fatal(srv.Serve(ln))
}

func printFlagsAndExit() {
	for i := 1; i <= 3; i++ {
		f := chapters.Flag(i)
		sum := sha256.Sum256([]byte(f))
		fmt.Printf("ch%d\t%s\t%x\n", i, f, sum)
	}
	fmt.Printf("deploy\t%s\n", chapters.DeployKey())
}

func openBrowser(u string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", u)
	case "darwin":
		cmd = exec.Command("open", u)
	default:
		cmd = exec.Command("xdg-open", u)
	}
	if err := cmd.Start(); err != nil {
		log.Printf("open browser: %v", err)
	}
}
