#!/bin/sh
echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
echo 'export LANG=C.UTF-8' >> /etc/profile.d/locale.sh
mkdir -p ~/.config/autostart
printf '[Desktop Entry]\nType=Application\nName=Clock\nExec=/usr/bin/clock\nX-GNOME-Autostart-enabled=true\n' > ~/.config/autostart/clock.desktop
