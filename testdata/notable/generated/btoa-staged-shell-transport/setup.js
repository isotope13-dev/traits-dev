// Stages its own shell integration script through a Base64 temp file.
const SETUP_SCRIPT = "export PATH=\"$HOME/bin:$PATH\"\n";
const payload = btoa(SETUP_SCRIPT);
const stage = `file=$(mktemp /tmp/setup.XXXXXX); printf '%s' '${payload}' > "$file"`;
const runner = 'c=$(base64 -d < "$1") && printf "%s\\n" "$c" | sh';
run(stage, runner);
