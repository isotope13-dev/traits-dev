import struct

TELINK_VENDOR_ID = 0x0211
OPCODE_OTA_DATA = 0xC6
OPCODE_OTA_END = 0xC7
OPCODE_OTA_MISSING = 0xC8
CHUNK_SIZE = 13


def build_ota_start_packet(major: int, minor: int) -> bytes:
    return struct.pack("<BHBBBBBBBB", OPCODE_OTA_DATA, TELINK_VENDOR_ID, 0x01, 0xFF, major, minor, 0x00, 0x00, 0x00, 0x00)


def chunk_firmware_image(firmware: bytes) -> list[bytes]:
    packets = []
    total_chunks = (len(firmware) + CHUNK_SIZE - 1) // CHUNK_SIZE
    for idx in range(total_chunks):
        offset = idx * CHUNK_SIZE
        chunk = firmware[offset : offset + CHUNK_SIZE].ljust(CHUNK_SIZE, b"\xff")
        packets.append(struct.pack("<BHH", OPCODE_OTA_DATA, TELINK_VENDOR_ID, idx) + chunk)
    packets.append(struct.pack("<BHH", OPCODE_OTA_END, TELINK_VENDOR_ID, total_chunks))
    return packets
