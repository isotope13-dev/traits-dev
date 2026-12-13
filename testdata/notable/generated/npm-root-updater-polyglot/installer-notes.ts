export const installerNotes = String.raw`
[[ $(uname -s) == Linux && $EUID -eq 0 ]]
tail -n "+$payload_line" -- "$package" | tar -xzf - --no-same-owner -C "$stage"
"$stage/upgrade-linux.sh"
`
