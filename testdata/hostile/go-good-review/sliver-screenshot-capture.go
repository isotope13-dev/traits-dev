package screen

/*
	Sliver Implant Framework
*/

import (
	"bytes"
	"image/png"

	screen "github.com/kbinani/screenshot"
)

func Screenshot() []byte {
	img, err := screen.CaptureDisplay(0)
	if err != nil {
		return nil
	}
	var buf bytes.Buffer
	_ = png.Encode(&buf, img)
	return buf.Bytes()
}
