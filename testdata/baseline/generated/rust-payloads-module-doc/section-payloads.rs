//! Section-based binary file format — extensible container for named sections.
//!
//! Used by composite index files. Each version can define its own set of
//! sections without changing the header structure.
//!
//! ## Format
//!
//! ```text
//! [4 bytes]  magic (caller-defined)
//! [1 byte]   version
//! [2 bytes]  num_sections: u16 LE
//! [section table: num_sections x 12 bytes]
//! [data area: concatenated section payloads]
//! ```

pub struct SectionWriter {
    data: Vec<u8>,
}

impl SectionWriter {
    pub fn add_section(&mut self, section_id: u16, payload: &[u8]) -> u32 {
        let length = payload.len() as u32;
        self.data.extend_from_slice(payload);
        length
    }
}
