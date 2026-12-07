if (U16(pe, 0) != 0x5A4D) return;
if (U32(pe, lfanew) != 0x00004550) return;
Marshal.Copy(pe, 0, map, (int)hdrSz);
static T D<T>(IntPtr p) => Marshal.GetDelegateForFunctionPointer<T>(p);
