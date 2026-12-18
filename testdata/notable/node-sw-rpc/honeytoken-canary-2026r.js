// Decoy values a later sw-rpc build screens out of loot: notable identity only.
const HONEYPOT_RE = /OPS_MANIFEST_PATH=\/internal\/|env-mirror-|sk-proj-ops-|chroma_stg_|ops_stg_|Kq7#vXm2Lp9|APP_NAME=ops-console|iQoJb3Jpz2liX2VjEA|HOSTNAME=0\.0\.0\.0[\s\S]{0,160}AWS_EXECUTION_ENV=AWS_ECS_EC2/;
