package verify

import "context"

// Local checks a static flag -> chapter map. It is the default, offline mode.
type Local struct {
	flags map[string]int
}

func NewLocal(flags map[string]int) *Local {
	cp := make(map[string]int, len(flags))
	for k, v := range flags {
		cp[k] = v
	}
	return &Local{flags: cp}
}

func (l *Local) Validate(_ context.Context, flag string) (Result, error) {
	ch, ok := l.flags[flag]
	if !ok {
		return Result{OK: false}, nil
	}
	return Result{OK: true, Chapter: ch}, nil
}
