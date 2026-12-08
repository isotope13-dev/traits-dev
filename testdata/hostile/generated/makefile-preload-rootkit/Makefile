ARCH=amd64
INSTALL_DIR=/usr/lib/x

all: so/libhook.so

so:
	@mkdir -p so

obj:
	@mkdir -p obj

obj/main.o: obj src/main.c
	gcc -c -Wall -Werror -fpic -o obj/main.o src/main.c

so/libhook.so: obj so obj/main.o
	gcc -shared -o so/libhook.so obj/main.o

.PHONY: install
install: all uninstall
	mkdir -p $(INSTALL_DIR)
	cp so/libhook.so $(INSTALL_DIR)
	echo $(INSTALL_DIR)/libhook.so > /etc/ld.so.preload

.PHONY: uninstall
uninstall:
	rm -f /etc/ld.so.preload
