package platform

// TouchTime is when the finger was where the event says, in seconds of the
// host's monotonic clock.
type SurfaceEvent struct {
	Touch     bool
	TouchTime float64
}

func pointer(e Native) SurfaceEvent {
	return SurfaceEvent{Touch: true, TouchTime: e.Time}
}

type Native struct{ Time float64 }
