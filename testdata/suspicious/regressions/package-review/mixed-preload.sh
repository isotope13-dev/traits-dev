#!/bin/sh
echo "/usr/\${LIB}/libeatmydata.so" | sudo tee -a /etc/ld.so.preload
#!/bin/sh
echo "/opt/libaudit.so" | sudo tee -a /etc/ld.so.preload
