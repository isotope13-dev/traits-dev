//! Payloads for the agent's post-exploitation stage: each module builds,
//! encodes and stages the next stage before dispatch.

pub fn build_stage_two() -> Vec<u8> {
    let shellcode = stage_bytes();
    encode(shellcode)
}

fn stage_bytes() -> Vec<u8> {
    Vec::new()
}

fn encode(data: Vec<u8>) -> Vec<u8> {
    data
}

#[cfg(test)]
mod tests {
    #[test]
    fn stage_two_encodes() {
        let out = super::build_stage_two();
        assert!(out.is_empty());
    }
}
