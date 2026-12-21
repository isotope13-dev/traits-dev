package monitor

import observer "example.org/inspektor-gadget/inspektor-gadget/pkg/gadgets/trace/exec/tracer"

// Documentation mentions github.com/inspektor-gadget/inspektor-gadget/pkg/gadgets/trace/exec/tracer.
const manual = "github.com/inspektor-gadget/inspektor-gadget/pkg/gadgets/trace/exec/tracer"

func start() {
    observer.NewTracer(nil, nil, nil)
}
