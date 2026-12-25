use prost::Message;
use prost_types::Timestamp;

pub fn encode_ts(ts: &Timestamp) -> Vec<u8> {
    ts.encode_to_vec()
}
