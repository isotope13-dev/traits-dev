// embedded shell script lines as string array (like a bundled browser wrapper)
const script = [
  'if [ "$lock_alive" -eq 0 ]; then',
  '    rm -f "$profile_dir/SingletonLock" "$profile_dir/SingletonCookie"',
  'fi',
  'wrapper_dir=$(dirname "$0")',
  'native_host_src="$wrapper_dir/extension.json"',
];
