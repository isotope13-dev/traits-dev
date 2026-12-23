#!/usr/bin/env python3
"""Withdrawal regressions: provider facts, archive boundaries and follow.

Run with Python 3 and zstd installed. No sample code is executed. The follow
cases feed synthetic npm responses through an isolated Fletch cache, exercising
the real registry normalizer, age gate, missing-artifact path and manifest
attribution. Fletch bypasses HTTP proxies, and a cache miss can reach the
network; run in a network-restricted environment when offline behavior matters.
Unresolved names have no invented removal or security facts.
"""
import argparse
import gzip
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import time
import zipfile

ROOT = Path(__file__).resolve().parents[2]
PREFIX = 'objectives/supply-chain/security-hold/withdrawn::'
REMOVED = PREFIX + 'registry-security-withdrawn-package-coordinate'
REASON = PREFIX + 'registry-security-withdrawn-deprecation'
MANIFEST = PREFIX + 'npm-security-holder-manifest'
DEPENDENCY = PREFIX + 'declared-dependency-security-held'
HOLDER = {'name': 'withdrawal-holder', 'version': '0.0.1-security',
          'repository': 'npm/security-holder'}


def isolated_home(work, env):
    """Move atomscan's caches under `work`, and return its download cache.

    The OS cache directory follows XDG_CACHE_HOME on Linux and HOME on macOS.
    The installed models and filters are still the user's own, linked in.
    """
    env['XDG_CACHE_HOME'] = str(work / 'xdg')
    if sys.platform != 'darwin':
        return work / 'xdg/fletch/refs'
    support = 'Library/Application Support'
    installed = work / 'home' / support / 'atomdrift'
    installed.parent.mkdir(parents=True, exist_ok=True)
    if not installed.is_symlink():
        installed.symlink_to(Path.home() / support / 'atomdrift')
    env['HOME'] = str(work / 'home')
    return work / 'home/Library/Caches/fletch/refs'


def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2) + '\n')
    return path


def json_full_documents(data):
    """Read each JSON-full result, associating reports and archive member paths."""
    lines = iter(json.loads(line) for line in data.splitlines() if line.strip())
    documents = []
    for header in lines:
        assert header.get('v') == 8 and isinstance(header.get('files'), int), header
        files = [next(lines) for _ in range(header['files'])]
        assert files, 'JSON-full result has no root file'
        reports = [next(lines) if item.get('report') else None for item in files]
        paths = {0: ''}
        pending = [0]
        while pending:
            parent = pending.pop()
            contents = files[parent].get('contents', {})
            children, names = contents.get('children', []), contents.get('paths', [])
            assert len(children) == len(names), 'Malformed archive member list'
            for child, name in zip(children, names):
                assert 0 <= child < len(files), 'Archive member index out of bounds'
                if child not in paths:
                    paths[child] = paths[parent] + '!!' + name
                    pending.append(child)
        entries = []
        for index, (file, report) in enumerate(zip(files, reports)):
            assert report is not None or 'verdict' not in file, (
                f'Missing JSON-full report for analyzed file {file.get("sha256")}')
            entries.append({'path': paths.get(index, ''),
                            'type': file.get('type'), 'analyzed': report is not None,
                            'traits': report.get('traits', []) if report else []})
        documents.append({'sha': files[0]['sha256'], 'files': entries,
                          'ml': files[0].get('ml'), 'verdict': files[0].get('verdict')})
    return documents


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--atomscan', default=str(ROOT.parent / 'scan/target/release/atomscan'))
    parser.add_argument('--cleave', default=str(ROOT.parent / 'cleave/target/release/cleave'))
    parser.add_argument('--work-dir', type=Path, required=True)
    parser.add_argument('--static-only', action='store_true',
                        help='Run only static cases; do not follow references')
    args = parser.parse_args()
    work = args.work_dir.resolve()
    work.mkdir(parents=True, exist_ok=True)
    env = os.environ.copy()
    env.pop('SCAN_LLM', None)
    env.pop('SCAN_HOPPER', None)
    env.update(CLEAVE_TRAITS_DIR=str(ROOT), CLEAVE_SKIP_MAPPER_CACHE='1',
               CLEAVE_CACHE_DIR=str(work / 'cleave-cache'),
               CLEAVE_RAYON_THREADS='4',
               RAYON_NUM_THREADS='4', SCAN_FOLLOW='none', SCAN_REGISTRY_TTL='never')
    refs = isolated_home(work, env)
    registry = {'ecosystem': 'npm', 'name': 'withdrawal-fixture', 'version': '1.0.0'}
    cases = []

    def add(name, data, expected, required=(), forbidden=(), manifest=False):
        path = work / 'inputs' / name / ('package.json' if manifest else name + '.registry.json')
        dump(path, data)
        cases.append(dict(name=name, path=path, hostile=expected,
                          required=set(required), forbidden=set(forbidden)))

    add('security-held-removed-release', registry | {'security_hold': True,
        'version_removed': True, 'description': 'security holding package'}, False, [REMOVED])
    add('security-hold-flag-only', registry | {'security_hold': True}, False,
        ['metadata/registry::registry-security-hold'])
    add('golang-security-withheld-coordinate', registry | {'ecosystem': 'golang',
        'security_hold': True}, False, ['metadata/registry::registry-security-hold'])
    add('security-holder-description-only', registry | {'description': 'security holding package'},
        False, [PREFIX + 'registry-security-held-package'])
    # The registry hold remains observable, but an inert stub does not prove
    # that the listed replacement executes a malicious payload.
    add('inert-holder-still-listed', registry | {'version': '0.0.1-security',
        'security_hold': True, 'version_removed': False, 'description': 'security holding package'},
        False, ['metadata/registry::registry-security-hold-record'], forbidden=[REMOVED])
    for name, ecosystem, reason in [
        ('npm-security-before-removal', 'npm', 'security withdrawal: malicious code'),
        ('npm-security-after-removal', 'npm', 'removed for security reasons'),
        ('pypi-security-yank', 'pypi', 'Yanked for security reasons'),
        ('crates-security-yank', 'crates', 'Security issue; yanked'),
        ('pypi-verbatim-malware-yank', 'pypi', 'malware'),
        ('npm-explicit-malicious-deprecation', 'npm', 'This package contained malicious code.'),
        ('removed-for-malicious-code', 'npm', 'Removed due to malicious code'),
        ('unpublished-for-security', 'npm', 'Unpublished for security reasons'),
        ('malware-before-unpublish', 'npm', 'Malware found; unpublished'),
    ]:
        add(name, registry | {'ecosystem': ecosystem, 'deprecated': reason}, True, [REASON])
    for name, extra in [
        ('unspecified-unpublish', {'version_removed': True}),
        ('ordinary-deprecation', {'deprecated': 'Use the maintained v2 instead'}),
        ('vulnerability-warning-without-withdrawal', {'deprecated': 'Known security vulnerability; upgrade'}),
        ('unspecified-yank', {'deprecated': 'Yanked: packaging error'}),
        ('security-hold-false', {'security_hold': False, 'version_removed': False}),
        ('unknown-status', {}),
        ('security-holder-mention', {'description': 'Documentation about security holding package status'}),
        ('negated-malware-warning', {'deprecated': 'Not malware; use the maintained version'}),
    ]:
        add(name, registry | extra, False)
    add('holder-manifest-string-repository', HOLDER, False, forbidden=[MANIFEST], manifest=True)
    add('holder-manifest-object-repository', HOLDER | {'repository': {
        'type': 'git', 'url': 'git+https://github.com/npm/security-holder.git'}},
        False, forbidden=[MANIFEST], manifest=True)
    add('holder-version-alone', {'name': 'ordinary', 'version': '0.0.1-security'}, False, manifest=True)
    add('holder-repository-alone', {'name': 'ordinary', 'version': '1.0.0',
        'repository': 'npm/security-holder'}, False, manifest=True)
    add('holder-description-alone-in-manifest', {'name': 'ordinary', 'version': '1.0.0',
        'description': 'security holding package'}, False, manifest=True)

    def archive(name, members, expected, required=(), forbidden=()):
        path = work / 'inputs' / (name + '.zip')
        path.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(path, 'w') as archive_file:
            for member, value in members.items():
                archive_file.writestr(member, json.dumps(value))
        cases.append(dict(name=name, path=path, hostile=expected,
                          required=set(required), forbidden=set(forbidden)))

    archive('vendored-holder', {'vendor/held/package.json': HOLDER}, False, forbidden=[MANIFEST])
    archive('holder-legs-in-different-members', {
        'a/package.json': {'name': 'a', 'version': '0.0.1-security'},
        'b/package.json': {'name': 'b', 'version': '1.0.0', 'repository': 'npm/security-holder'}},
        False, forbidden=[MANIFEST])
    archive('registry-removal-and-hold-on-different-dependencies', {
        'a.registry.json': registry | {'security_hold': True, 'description': 'security holding package'},
        'b.registry.json': registry | {'name': 'other', 'version_removed': True}},
        False, forbidden=[REMOVED])

    results = []

    def member_traits(path):
        """Read every member's findings from cleave.

        atomscan files a registry document as a record about a release, not as
        an archive member, so its report cannot prove what one lacks.
        """
        proc = subprocess.run([args.cleave, '--traits-dir', str(ROOT), '--all-files',
                               '--format=json', str(path)], env=env, check=True,
                              capture_output=True, text=True)
        files = [f for line in proc.stdout.split('\n') if line.strip()
                 for f in json.loads(line)['files']]
        return {f['path'].removeprefix(str(path)): {t['id']: t for t in f.get('traits', [])}
                for f in files}

    def run(batch, follow):
        phase = 'follow' if follow else 'static'
        command = [args.atomscan, '--no-update', '--local', '--mode', 'slow',
                   '--format=json-full', '--all-members', '--follow=' + ('dependencies' if follow else 'none'),
                   '--follow-depth=1']
        command.extend(str(case['path']) for case in batch)
        started = time.monotonic()
        # The full report lists an artifact's own files; what a followed
        # dependency's registry record shows is only in the summary findings.
        summaries = {}
        if follow:
            summary = ['--format=json' if arg == '--format=json-full' else arg
                       for arg in command if arg != '--all-members']
            proc = subprocess.run(summary, env=env, capture_output=True, text=True, timeout=300)
            assert proc.returncode in (0, 1, 2) and proc.stdout.strip(), (phase, proc.stderr)
            summaries = {row['path']: row['findings']
                         for row in map(json.loads, proc.stdout.splitlines())}
        with (work / (phase + '.stderr')).open('wb') as err:
            proc = subprocess.run(command, env=env, stdout=subprocess.PIPE, stderr=err, timeout=300)
        with gzip.open(work / (phase + '.jsonl.gz'), 'wb') as f:
            f.write(proc.stdout)
        assert proc.returncode in (0, 1, 2) and proc.stdout.strip(), (
            phase, proc.returncode, (work / (phase + '.stderr')).read_text())
        reports = json_full_documents(proc.stdout)
        by_sha = {r['sha']: r for r in reports}
        for case in batch:
            sha = hashlib.sha256(case['path'].read_bytes()).hexdigest()
            report = by_sha[sha]
            files = report['files']
            traits = {t['id']: t for f in files for t in f.get('traits', [])}
            if follow:
                traits |= {t['id']: t for t in summaries[str(case['path'])]}
            unread = [f['path'] for f in files
                      if f['type'] == 'registry' and not f['analyzed']]
            if unread:
                members = member_traits(case['path'])
                unread = [path for path in unread if path not in members]
                for found in members.values():
                    traits |= found
            hostile = {name for name, trait in traits.items() if trait.get('crit') == 5}
            actual = bool(hostile)
            missing = case['required'] - set(traits)
            forbidden = case['forbidden'] & set(traits)
            ok = actual == case['hostile'] and not missing and not forbidden and not unread
            if follow and REMOVED in case['required']:
                # The held-dependency fact is attributed to the exact
                # declaring manifest; removal is independently established on
                # the fetched registry artifact.
                declarer = case.get('declarer', 'package.json')
                declaring = [f for f in files if (f['path'] or str(case['path'])).endswith(declarer)]
                declaring_ids = {t['id'] for f in declaring for t in f.get('traits', [])}
                ok = ok and DEPENDENCY in declaring_ids
            row = dict(name=case['name'], phase=phase, passed=ok,
                       expected_hostile=case['hostile'], hostile=sorted(hostile),
                       missing=sorted(missing), forbidden=sorted(forbidden),
                       unread_registry_members=unread,
                       ml=report.get('ml'), files=len(files))
            results.append(row)
            print(json.dumps({k: v for k, v in row.items() if k != 'ml'}), flush=True)
        print(phase, 'seconds', round(time.monotonic() - started, 1), flush=True)

    run(cases, False)

    if args.static_only:
        summary = dict(scenarios=len(results), passed=sum(r['passed'] for r in results),
                       atomscan=args.atomscan, traits=str(ROOT), results=results)
        dump(work / 'results.json', summary)
        assert summary['passed'] == summary['scenarios'], 'Static regression failed; see results.json'
        print('PASS', summary['passed'], 'static withdrawal scenarios', flush=True)
        return

    def cache_metadata(url, value, status=200):
        # Fletch's public on-disk cache format, isolated from all user caches.
        key = hashlib.sha256(('meta:' + url).encode()).hexdigest()
        directory = refs / key[:2]
        directory.mkdir(parents=True, exist_ok=True)
        body = json.dumps(value).encode()
        compressed = subprocess.run(['zstd', '-q', '-c'], input=body,
                                    stdout=subprocess.PIPE, check=True).stdout
        (directory / (key + '.zst')).write_bytes(compressed)
        dump(directory / (key + '.json'), dict(fetched_at=int(time.time()), status=status,
             final_url=url, redirects=[], headers=[['content-type', 'application/json']], size=len(body)))

    follow_cases = []
    for name, security, removed, known in [
        ('removed-security-held-dependency', True, True, True),
        ('listed-security-held-dependency', True, False, True),
        ('listed-security-held-fs-dependency', True, False, True),
        ('removed-without-security-reason', False, True, True),
        ('still-listed-ordinary-dependency', False, False, True),
        ('never-published-version', False, True, False),
        ('private-or-unknown-package', False, None, False),
    ]:
        package = 'fs' if name == 'listed-security-held-fs-dependency' else 'withdrawal-regression-' + name
        version = '0.0.1-security' if package == 'fs' else '1.0.0'
        path = dump(work / 'follow-inputs' / name / 'package.json',
                    {'name': 'consumer-' + name, 'version': '1.0.0',
                     'dependencies': {package: version}})
        document = {'name': package, 'maintainers': [{'name': 'fixture-maintainer'}],
                    'dist-tags': {'latest': '0.0.1-security' if security else '2.0.0'},
                    'description': 'security holding package' if security else 'Ordinary library',
                    'versions': {}, 'time': {'created': '2020-01-01T00:00:00.000Z'}}
        if known:
            document['time'][version] = '2020-01-01T00:00:00.000Z'
        if removed is False:
            document['versions'][version] = {'name': package, 'version': version}
        if removed is None:
            document = {'error': 'Not found'}
        cache_metadata('https://registry.npmjs.org/' + package, document)
        cache_metadata('https://api.npmjs.org/downloads/point/last-month/' + package, {'downloads': 10})
        # A removed release under a security hold is reported for review: the
        # hold says nothing about what the recovered bytes do.
        withdrawn = {REMOVED} if security and removed else set()
        follow_cases.append(dict(name=name, path=path, hostile=False,
                                 required=withdrawn | ({DEPENDENCY} if security else set()),
                                 forbidden={REMOVED} - withdrawn))
        if security and removed:
            vsix_path = path.parent / 'consumer.vsix'
            manifest = json.loads(path.read_text()) | {'publisher': 'regression',
                        'engines': {'vscode': '^1.90.0'}, 'main': './extension.js'}
            with zipfile.ZipFile(vsix_path, 'w') as archive_file:
                archive_file.writestr('extension/package.json', json.dumps(manifest))
                archive_file.writestr('extension/extension.js', 'exports.activate = () => {};\n')
            follow_cases.append(dict(name='vsix-declares-removed-security-held-dependency',
                path=vsix_path, hostile=False, required={DEPENDENCY, REMOVED}, forbidden=set(),
                declarer='!!extension/package.json'))
    # Facts about two dependencies must never combine into a withdrawn one.
    split = dump(work / 'follow-inputs/split-hold-and-removal/package.json',
                 {'name': 'consumer-split', 'version': '1.0.0', 'dependencies': {
                     'withdrawal-regression-listed-security-held-dependency': '1.0.0',
                     'withdrawal-regression-removed-without-security-reason': '1.0.0'}})
    follow_cases.append(dict(name='split-hold-and-removal', path=split, hostile=False,
                             required={DEPENDENCY}, forbidden={REMOVED}))
    # Recorded refusal/failure responses and a blocked transport destination
    # must not acquire registry.security_hold or version_removed. A 404 never
    # proves previous publication; 403/429/5xx never prove a security takedown.
    for name, status in [('private-package-404', 404), ('unknown-package-410', 410),
                         ('npm-permission-denied-403', 403), ('registry-rate-limit-429', 429),
                         ('registry-unavailable-503', 503), ('blocked-transport-failure', None)]:
        package = 'withdrawal-regression-' + name
        path = dump(work / 'follow-inputs' / name / 'package.json',
                    {'name': 'consumer-' + name, 'version': '1.0.0',
                     'dependencies': {package: '1.0.0' if status is not None else
                                      'https://127.0.0.1:9/unreachable.tgz'}})
        if status is not None:
            cache_metadata('https://registry.npmjs.org/' + package,
                           {'error': name}, status=status)
        follow_cases.append(dict(name=name, path=path, hostile=False,
                                 required=set(), forbidden={DEPENDENCY, REMOVED}))
    run(follow_cases, True)
    summary = dict(scenarios=len(results), passed=sum(r['passed'] for r in results),
                   atomscan=args.atomscan, traits=str(ROOT), results=results)
    dump(work / 'results.json', summary)
    assert summary['passed'] == summary['scenarios'], 'Withdrawal regression failed; see results.json'
    print('PASS', summary['passed'], 'withdrawal scenarios', flush=True)


if __name__ == '__main__':
    main()
