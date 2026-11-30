package reader
import ("os"; "io"; "bufio")
func tail(path string) string {
 f, _ := os.OpenFile(path, os.O_RDONLY, 0)
 defer f.Close()
 f.Seek(0, io.SeekEnd)
 r := bufio.NewReader(f)
 line, _ := r.ReadString('\n')
 return line
}
