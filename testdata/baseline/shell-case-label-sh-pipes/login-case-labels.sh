#!/sbin/sh
#
# Login shell setup: run the system profile only for interactive shells.
case "$0" in
-sh | -ksh | -ksh93 | -jsh | -bash | -zsh)
	if [ ! -f .hushlogin ]
	then
		/usr/bin/cat motd
	fi
	;;
esac
