// Command play serves the Corner restoration job on a local port.
package main

import (
	"flag"
	"fmt"
	"log"
	"net"
	"net/http"
	"os/exec"
	"runtime"
	"strings"
	"time"

	"storyctf/internal/restore"
)

func main() {
	addr := flag.String("addr", "127.0.0.1:18791", "listen address; use 0.0.0.0:18791 for a LAN demo")
	dev := flag.Bool("dev", false, "read the interface from the working tree")
	manual := flag.Bool("no-open", false, "do not launch a browser")
	flag.Parse()

	h, err := restore.Handler(*dev)
	if err != nil {
		log.Fatal(err)
	}
	ln, err := net.Listen("tcp", *addr)
	if err != nil {
		log.Fatal(err)
	}
	host, port, _ := net.SplitHostPort(ln.Addr().String())
	shown := net.JoinHostPort(host, port)
	if host == "0.0.0.0" || host == "::" {
		shown = net.JoinHostPort("127.0.0.1", port)
	}
	url := "http://" + shown + "/desk/"
	fmt.Printf("CORNER   /   site incident\n%s\nCtrl+C to stop\n", url)
	if strings.HasPrefix(host, "0.0.0.0") || host == "::" {
		fmt.Printf("LAN: http://<this host>:%s/  (cookies are per host)\n", port)
	}
	if !*manual {
		go func() {
			if err := open(url); err != nil {
				log.Printf("Please open %s", url)
			}
		}()
	}
	srv := &http.Server{Handler: h, ReadHeaderTimeout: 5 * time.Second, IdleTimeout: 60 * time.Second}
	log.Fatal(srv.Serve(ln))
}

func open(u string) error {
	var c *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		c = exec.Command("rundll32", "url.dll,FileProtocolHandler", u)
	case "darwin":
		c = exec.Command("open", u)
	default:
		c = exec.Command("xdg-open", u)
	}
	return c.Run()
}
