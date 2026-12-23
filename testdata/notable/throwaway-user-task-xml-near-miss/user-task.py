# Synthetic positive: a task XML with a user principal is registered, run once
# with an argument list, then deleted. Names are placeholders.
import subprocess


def _schtasks(args):
    return subprocess.run(['schtasks.exe', *args], capture_output=True).returncode


def launch_once(name, command):
    xml = (
        '<Task version="1.2">\n'
        '  <Principals><Principal id="Author">\n'
        '    <UserId>S-1-5-21-1000-2000-3000-1001</UserId>\n'
        '    <RunLevel>HighestAvailable</RunLevel>\n'
        '  </Principal></Principals>\n'
        f'  <Actions><Exec><Command>{command}</Command></Exec></Actions>\n'
        '</Task>\n'
    )
    with open(name + '.xml', 'w', encoding='utf-16') as f:
        f.write(xml)
    _schtasks(['/Create', '/TN', name, '/XML', name + '.xml', '/F'])
    _schtasks(['/Run', '/TN', name])
    _schtasks(['/Delete', '/TN', name, '/F'])
