Add-Type -TypeDefinition @'
using System.Runtime.InteropServices;
class Input {
 [DllImport("user32.dll")] static extern uint SendInput(uint n, INPUT[] inputs, int size);
}
'@
