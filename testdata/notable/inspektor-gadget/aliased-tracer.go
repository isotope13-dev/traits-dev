package monitor

import observer "github.com/inspektor-gadget/inspektor-gadget/pkg/gadgets/trace/exec/tracer"

func start() {
    observer.NewTracer(nil, nil, nil)
}
