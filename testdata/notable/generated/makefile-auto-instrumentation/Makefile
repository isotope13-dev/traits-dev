ARCH=amd64
INSTALL_DIR=/usr/lib/x

all: so/libagent.so

so:
	@mkdir -p so

obj:
	@mkdir -p obj

obj/main.o: obj src/main.c
	gcc -c -Wall -Werror -fpic -o obj/main.o src/main.c

so/libagent.so: obj so obj/main.o
	gcc -shared -o so/libagent.so obj/main.o

.PHONY: install
install: all uninstall
	mkdir -p $(INSTALL_DIR)
	cp agent.jar $(INSTALL_DIR)
	cp so/libagent.so $(INSTALL_DIR)
	echo $(INSTALL_DIR)/libagent.so > /etc/ld.so.preload

.PHONY: uninstall
uninstall:
	rm -f /etc/ld.so.preload
	rm -f $(INSTALL_DIR)/agent.jar
	rm -f $(INSTALL_DIR)/libagent.so
