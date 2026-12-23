impl IScriptThreads_Vtbl {
    pub const fn new<Identity: IScriptThreads_Impl, const OFFSET: isize>() -> Self {
        unsafe extern "system" fn CreateThread<Identity: IScriptThreads_Impl, const OFFSET: isize>(this: *mut core::ffi::c_void, handle: u64, start: u64) -> windows_core::HRESULT {
            unsafe {
                let this: &Identity = &*((this as *const *const ()).offset(OFFSET) as *const Identity);
                IScriptThreads_Impl::CreateThread(this, core::mem::transmute_copy(&handle), core::mem::transmute_copy(&start)).into()
            }
        }
        Self { base__: windows_core::IUnknown_Vtbl::new::<Identity, OFFSET>(), CreateThread: CreateThread::<Identity, OFFSET> }
    }
}
