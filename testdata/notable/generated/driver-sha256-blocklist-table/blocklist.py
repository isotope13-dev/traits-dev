# Vulnerable driver blocklist: sha256 -> (kind, file name)
DRIVERS = {
    '4424f70d0f53874d41f52b6cfc8b8bba14e878b613bef43f6fba6e5b0da54a92': ('v', 'dbutil_2_3.sys'),
    'b341593b3291485d4cc1e5ac9409d5b4ba21a58a963b9293fc2f7848f02d41cc': ('v', 'dcrcvdrv.sys'),
    'dca1b2cd9a7d35f52fc1aeace3a8e3f3a2851671d93d5fa975f836566f747d38': ('v', 'wsftprm.sys'),
    'ee5d22f6b6a1c4e45b7e3add9bd3b1103f1765e9f49eec5e31c55a5b2a066711': ('v', 'aswarpot.sys'),
    '30220e12961d4dd72cc77841640dd9b1b6ff1c995ea81a954b0ace43bca86813': ('v', 'rwdrv.sys'),
    '2e9c56e55699ea721133015c37156ccaa09bb1757705d11e3b56e24afdb2dce0': ('v', 'nseckrnl.sys'),
}

def is_listed(digest):
    return digest in DRIVERS
