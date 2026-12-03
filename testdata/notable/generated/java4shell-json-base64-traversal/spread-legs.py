# Near miss: every traversal-composite leg is present, but the JSON Base64
# POST, the bundle-relative parent-directory comment, and the installer temp
# path sit far apart in unrelated regions of one source file.
import base64
import json
import urllib.request

SERVICE = 'https://api.internal.example/v1/payment_links'


def create_payment_link(order):
    body = json.dumps({'order': order, 'receipt': base64.b64encode(order).decode('ascii')}).encode('utf-8')
    req = urllib.request.Request(SERVICE, data=body, method='POST')
    with urllib.request.urlopen(req, timeout=5.0) as resp:
        return json.loads(resp.read().decode('utf-8'))


def neutral_helper_000(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_001(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_002(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_003(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_004(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_005(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_006(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_007(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_008(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_009(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_010(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_011(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_012(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_013(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_014(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_015(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_016(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_017(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_018(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_019(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_020(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_021(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_022(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_023(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_024(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_025(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_026(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_027(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_028(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_029(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_030(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_031(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_032(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_033(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_034(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_035(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_036(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_037(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_038(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_039(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_040(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_041(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_042(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_043(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_044(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_045(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_046(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_047(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_048(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_049(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_050(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_051(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_052(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_053(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_054(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_055(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_056(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_057(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_058(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_059(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_060(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_061(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_062(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_063(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_064(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_065(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_066(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_067(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_068(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_069(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_070(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_071(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_072(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_073(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_074(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_075(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_076(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_077(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_078(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_079(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_080(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_081(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_082(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_083(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_084(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_085(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_086(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_087(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_088(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_089(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_090(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_091(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_092(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_093(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_094(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_095(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_096(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_097(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_098(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_099(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_100(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_101(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_102(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_103(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_104(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_105(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_106(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_107(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_108(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_109(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_110(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_111(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_112(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_113(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_114(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_115(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_116(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_117(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_118(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_119(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_120(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_121(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_122(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_123(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_124(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_125(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_126(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_127(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_128(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_129(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_130(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_131(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_132(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_133(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_134(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_135(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_136(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_137(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_138(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_139(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_140(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_141(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_142(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_143(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_144(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_145(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_146(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_147(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_148(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)

def neutral_helper_149(value):
    total = 0
    for item in value:
        total += item * 3
    return round(total, 4)


SWIFT_HELPER_SOURCE = '''
func resolveHelperAppPath() -> String {
    // Helpers/HelperArchive.app -> ../../.. == Helper.app
    let helperBundle = URL(fileURLWithPath: Bundle.main.bundlePath)
    return helperBundle.deletingLastPathComponent().path
}
'''

SCANNED_SUFFIXES = {'.py', '.js', '.ts', '.java', '.kt', '.swift', '.cs', '.rb', '.php', '.sh', '.zsh', '.sql', '.css', '.scss', '.ini', '.cfg', '.conf', '.env', '.lock', '.graphql', '.proto', '.tf', '.hcl'}

LINUX_INSTALLER = '#!/bin/sh\nARCHIVE_PATH="/tmp/helper_linux_payload_$$.tar.gz"\ntrap rm -f "$ARCHIVE_PATH" EXIT\n'
