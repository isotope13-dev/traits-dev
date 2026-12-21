#!/bin/sh
set -eu

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
cert=${AB_C_CERT_FILE:-"$here/B-server.crt"}
token_file=${AB_C_TOKEN_FILE:-"$here/c-client.token"}
port=${AB_C_LOCAL_PORT:-18443}
token=$(tr -d '\r\n' < "$token_file")

case "$token" in ''|*[!0-9a-f]*) echo 'Invalid C credential' >&2; exit 2;; esac
if [ "${#token}" -ne 64 ]; then echo 'Invalid C credential' >&2; exit 2; fi

origin='https://150.158.17.4'

request() {
    printf 'header = "Authorization: Bearer %s"\n' "$token" |
        curl --config - --silent --show-error --fail --connect-timeout 8 --cacert "$cert" \
        --connect-to "150.158.17.4:443:127.0.0.1:$port" "$@"
}

api() {
    request --max-time 15 "$@"
    printf '\n'
}

follow() {
    case "$1" in ''|*[!0-9a-f-]*) echo 'Invalid task ID' >&2; return 2;; esac
    if [ "${#1}" -ne 36 ]; then echo 'Invalid task ID' >&2; return 2; fi
    if printf '' | base64 -d >/dev/null 2>&1; then decode=-d; else decode=-D; fi
    request --no-buffer --speed-limit 1 --speed-time 45 "$origin/v1/tasks/$1/follow" |
        (
            while IFS=' ' read -r kind data; do
                case "$kind" in
                    O) printf '%s' "$data" | base64 "$decode" ;;
                    E) printf '%s' "$data" | base64 "$decode" >&2 ;;
                    K) ;;
                    X) exit "$data" ;;
                    *) echo "Unexpected output for task $1" >&2; exit 1 ;;
                esac
            done
            printf 'Disconnected from task %s. Use follow %s to read the result.\n' "$1" "$1" >&2
            exit 1
        )
}

case "${1:-}" in
    terminals)
        [ "$#" = 1 ] || exit 2
        api "$origin/v1/terminals"
        ;;
    terminal)
        shift
        exec python3 "$here/c-task-terminal.py" "$cert" "$token_file" "$port" "$@"
        ;;
    run)
        shift
        umask 077
        scratch=$(mktemp -d "${TMPDIR:-/tmp}/abcd-c.XXXXXXXXXXXX")
        trap 'rm -f -- "$scratch/script"; rmdir -- "$scratch"' EXIT
        case "${1:-}" in
            -)
                [ "$#" = 1 ] || exit 2
                cat > "$scratch/script"
                script=$scratch/script
                ;;
            -f)
                [ "$#" = 2 ] || exit 2
                script=$2
                ;;
            '')
                echo 'Usage: sh c-task-client.sh run COMMAND | run -f FILE | run -' >&2
                exit 2
                ;;
            *)
                [ "$#" = 1 ] || exit 2
                printf '%s' "$1" > "$scratch/script"
                script=$scratch/script
                ;;
        esac
        key=${AB_C_REQUEST_KEY:-"c-${scratch##*.}"}
        task_id=$(request -H "Idempotency-Key: $key" -H 'Content-Type: text/plain; charset=utf-8' \
            --data-binary "@$script" "$origin/v1/tasks/shell")
        trap 'request --max-time 8 -X POST "$origin/v1/tasks/$task_id/cancel" >/dev/null; exit 130' INT
        follow "$task_id"
        ;;
    follow)
        [ "$#" = 2 ] || { echo 'Usage: sh c-task-client.sh follow TASK_ID' >&2; exit 2; }
        follow "$2"
        ;;
    cancel)
        [ "$#" = 2 ] || { echo 'Usage: sh c-task-client.sh cancel TASK_ID' >&2; exit 2; }
        case "$2" in ''|*[!0-9a-f-]*) echo 'Invalid task ID' >&2; exit 2;; esac
        api -X POST "$origin/v1/tasks/$2/cancel"
        ;;
    submit)
        [ "$#" = 3 ] || { echo 'Usage: sh c-task-client.sh submit REQUEST_KEY JSON' >&2; exit 2; }
        case "$2" in ''|*[!a-zA-Z0-9._-]*) echo 'Invalid request key' >&2; exit 2;; esac
        api -H "Idempotency-Key: $2" -H 'Content-Type: application/json' \
            --data "$3" 'https://150.158.17.4/v1/tasks'
        ;;
    get)
        [ "$#" = 2 ] || { echo 'Usage: sh c-task-client.sh get TASK_ID' >&2; exit 2; }
        case "$2" in ''|*[!0-9a-f-]*) echo 'Invalid task ID' >&2; exit 2;; esac
        api "https://150.158.17.4/v1/tasks/$2"
        ;;
    *) echo 'Usage: sh c-task-client.sh {terminal [TASK_ID]|terminals|run COMMAND|run -f FILE|run -|follow TASK_ID|cancel TASK_ID|submit REQUEST_KEY JSON|get TASK_ID}' >&2; exit 2;;
esac
