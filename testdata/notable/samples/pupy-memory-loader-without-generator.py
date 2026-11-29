from pupy.modules.lib.linux.exec_elf import mexec

def run(client, image):
    return mexec(client, image, [], raw=True)
