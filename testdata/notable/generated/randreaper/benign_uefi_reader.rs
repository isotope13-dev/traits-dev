use uefi::proto::media::block::BlockIO;
use uefi::proto::media::fs::SimpleFileSystem;

pub fn read_partition_header(bio: &BlockIO, buf: &mut [u8; 512]) {
    let _ = bio.read_blocks(bio.media().media_id(), 0, buf);
}
