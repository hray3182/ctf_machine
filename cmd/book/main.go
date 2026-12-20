// Command book serves the self-contained 19:51 vignette on loopback.
package main

import (
	"flag"
	"fmt"
	"log"
	"net"
	"net/http"
	"os/exec"
	"runtime"
	"time"

	"storyctf/internal/book"
)

func main() {
	port := flag.Int("port", 18790, "loopback port")
	dev := flag.Bool("dev", false, "serve the front end from disk")
	manual := flag.Bool("no-open", false, "do not open the browser")
	flag.Parse()
	h, err := book.Handler(*dev)
	if err != nil {
		log.Fatal(err)
	}
	ln, err := net.Listen("tcp4", fmt.Sprintf("127.0.0.1:%d", *port))
	if err != nil {
		log.Fatal(err)
	}
	url := "http://" + ln.Addr().String() + "/"
	fmt.Printf("CORNER  19:51\n%s\nCtrl+C to stop\n", url)
	if !*manual {
		go func() {
			var cmd *exec.Cmd
			switch runtime.GOOS {
			case "windows":
				cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
			case "darwin":
				cmd = exec.Command("open", url)
			default:
				cmd = exec.Command("xdg-open", url)
			}
			if err := cmd.Run(); err != nil {
				log.Printf("Please visit %s", url)
			}
		}()
	}
	server := &http.Server{Handler: h, ReadHeaderTimeout: 5 * time.Second, IdleTimeout: 60 * time.Second}
	log.Fatal(server.Serve(ln))
}
