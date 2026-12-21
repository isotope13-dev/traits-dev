export const instructions = String.raw`
[[ $(uname -s) == Linux && $EUID -eq 0 ]]
tail -n "+$payload_line" -- "$package" | tar -xzf - -C "$stage"
"$stage/upgrade-linux.sh"
`;
