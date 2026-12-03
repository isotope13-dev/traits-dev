# /// script
# dependencies = ["pyyaml"]
# ///
"""Split an oversized leaf by moving rule text blocks into child leaves.

Usage:
  uv run scripts/review/split-leaf.py plan LEAF [-o PLAN.yaml]
  uv run scripts/review/split-leaf.py apply PLAN.yaml [--diff]   # dry run
        [--write --record /var/tmp/claude-triage/myfiles.txt]
  uv run scripts/review/split-leaf.py selectors DIR
  uv run scripts/review/split-leaf.py count LEAF... | --list FILE | --all [--min 80]

`plan` writes a skeleton plan: every rule in LEAF with its kind, file,
criticality and description, plus SHA-256 hashes of the leaf's YAML files.
Fill in `children` (rationale per child) and the destination of each rule:

  rules:
    some-id: objectives/x/leaf/child            # keep the source filename
    other-id: {dest: objectives/x/leaf/child, file: native.yaml}
    misplaced-id: {dest: micro-behaviors/y/z, reason: matcher is a capability}

`apply` moves each rule's text (leading comments included) into the
destination file, carries the source file's header comments and `defaults:`,
reconciles defaults so every effective predicate is unchanged, rewrites every
`old/dir::id` reference in the checkout to `new/dir::id`, qualifies bare
references that became cross-directory, deletes emptied source files, writes
taxonomy-migration/reviews/cap-99/<batch>/{before,moves}.json for
check-taxonomy-move-preservation.py and reports directory selectors whose
membership changed. It refuses to run when a leaf file changed since the plan
was written, and reports "already applied" when it finds the finished state.
"""
from __future__ import annotations

import argparse
import difflib
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from dataclasses import dataclass, field
from pathlib import Path

import yaml

LOADER = getattr(yaml, 'CSafeLoader', yaml.SafeLoader)
ROOT = Path(__file__).resolve().parents[2]
KINGDOMS = ('metadata', 'micro-behaviors', 'objectives', 'well-known')
KINDS = ('traits', 'composite_rules')
AUDITS = ROOT / 'taxonomy-migration/reviews/cap-99'
CLEAVE_SRC = Path(os.environ.get('CLEAVE_SRC', Path.home() / 'src/cleave/src'))
LEAF_BUDGET = 80          # TAXONOMY: keep new and reorganized leaves below 80
LEAF_CEILING = 93         # cleave MAX_TRAITS_PER_DIRECTORY
HOISTABLE = ('platforms', 'for', 'mbc', 'attack')   # cleave defaults-hoist lint
INHERITABLE = ('for', 'platforms', 'arch', 'crit', 'conf', 'mbc', 'attack',
               'size_min', 'size_max', 'entropy_min', 'entropy_max')
ID_CHARS = r'A-Za-z0-9_.\-'
TOP_KEY = re.compile(r'^([A-Za-z_][A-Za-z0-9_]*):(\s|$)')
REF_RE = re.compile(r'(?P<pre>(?:^|[\s{,\-])id:\s*)(?P<q>[\'"]?)(?P<val>[A-Za-z0-9_.\-/:]+)(?P=q)'
                    r'(?=\s*(?:$|#|,|\}))')


def die(message: str) -> None:
    sys.exit(f'split-leaf: {message}')


def sha(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()


def rel(path: Path) -> str:
    return str(path.resolve().relative_to(ROOT))


def load(text: str):
    return yaml.load(text, Loader=LOADER)


def flow(key: str, value) -> str:
    """One `key: value` line in flow style, verified to round-trip."""
    text = yaml.safe_dump({key: value}, default_flow_style=True, width=10**6,
                          sort_keys=False).strip()
    assert text.startswith('{') and text.endswith('}'), text
    line = text[1:-1]
    assert load(line) == {key: value}, (key, value, line)
    return line


# --------------------------------------------------------------------------
# Line-level YAML file model


@dataclass
class Item:
    kind: str
    local: str
    lines: list[str]          # leading comments + item text, original indent
    data: dict
    indent: int               # column of the item's `- `
    source: 'RuleFile'

    @property
    def text(self) -> str:
        return ''.join(self.lines)


@dataclass
class Section:
    kind: str
    key_line: str
    pre: list[str] = field(default_factory=list)   # comments before the key
    items: list[Item] = field(default_factory=list)
    indent: int = 0
    blank_between: bool = False
    tail: list[str] = field(default_factory=list)  # comments after the last item


class RuleFile:
    def __init__(self, path: Path, text: str | None = None):
        self.path = path
        self.text = path.read_text() if text is None else text
        self.hash = sha(self.text)
        self.doc = load(self.text) or {}
        if not isinstance(self.doc, dict):
            die(f'{rel(path)}: top level is not a mapping')
        self.dir = str(Path(rel(path)).parent)
        self.header: list[str] = []
        self.defaults_lines: list[str] = []   # the `defaults:` block, key included
        self.defaults_pre: list[str] = []
        self.sections: dict[str, Section] = {}
        self.order: list[str] = []             # top-level keys in file order
        self.other: dict[str, list[str]] = {}
        self._parse()

    @property
    def defaults(self) -> dict:
        return self.doc.get('defaults') or {}

    def _parse(self) -> None:
        lines = self.text.splitlines(keepends=True)
        starts = [i for i, line in enumerate(lines) if TOP_KEY.match(line)]
        if not starts:
            self.header = lines
            return
        self.header = lines[:starts[0]]
        # Comments directly above a top-level key belong to that key.
        blocks = []
        for n, start in enumerate(starts):
            end = starts[n + 1] if n + 1 < len(starts) else len(lines)
            blocks.append((TOP_KEY.match(lines[start]).group(1), start, end))
        pending: list[str] = []
        for key, start, end in blocks:
            body = lines[start:end]
            # Move trailing comments/blank lines at column 0 to the next key.
            cut = len(body)
            while cut > 1 and (not body[cut - 1].strip() or body[cut - 1].startswith('#')):
                cut -= 1
            trailing = body[cut:]
            body = body[:cut]
            self.order.append(key)
            if key == 'defaults':
                self.defaults_pre, self.defaults_lines = pending, body
            elif key in KINDS:
                self.sections[key] = self._section(key, body, pending)
            else:
                self.other[key] = pending + body
            pending = trailing
        if pending:
            last = self.order[-1]
            if last in self.sections:
                self.sections[last].tail = pending
            else:
                self.other.setdefault('__tail__', []).extend(pending)
        self._verify()

    def _section(self, kind: str, body: list[str], pre: list[str]) -> Section:
        section = Section(kind, body[0], pre)
        values = self.doc.get(kind) or []
        if body[0].split(':', 1)[1].strip() not in ('', ):
            if values:
                die(f'{rel(self.path)}: flow-style `{kind}:` is not supported')
            return section
        rest = body[1:]
        item_re = None
        for line in rest:
            m = re.match(r'^(\s*)- ', line)
            if m and not line.lstrip().startswith('#'):
                section.indent = len(m.group(1))
                item_re = re.compile('^' + ' ' * section.indent + r'- ')
                break
        if item_re is None:
            if values:
                die(f'{rel(self.path)}: cannot find items of `{kind}:`')
            return section
        starts = [i for i, line in enumerate(rest) if item_re.match(line)]
        chunks = []
        for n, start in enumerate(starts):
            end = starts[n + 1] if n + 1 < len(starts) else len(rest)
            chunks.append(rest[start:end])
        lead = rest[:starts[0]]
        for n, chunk in enumerate(chunks):
            # Trailing comments at or left of the item column lead the next item.
            cut = len(chunk)
            while cut > 1:
                line = chunk[cut - 1]
                stripped = line.lstrip()
                if not stripped.strip():
                    cut -= 1
                    continue
                if stripped.startswith('#') and len(line) - len(stripped) <= section.indent:
                    cut -= 1
                    continue
                break
            trailing = chunk[cut:]
            body_lines = lead + chunk[:cut]
            if n + 1 < len(chunks):
                if any(not line.strip() for line in trailing):
                    section.blank_between = True
                lead = [line for line in trailing]
                # Blank lines are separators; keep only the comment lines.
                while lead and not lead[0].strip():
                    lead.pop(0)
            else:
                section.tail = trailing
            data = load('k:\n' + ''.join(body_lines))['k'][0]
            section.items.append(Item(kind, str(data['id']), body_lines, data,
                                      section.indent, self))
        return section

    def _verify(self) -> None:
        for kind in KINDS:
            want = self.doc.get(kind) or []
            got = [item.data for item in self.sections[kind].items] if kind in self.sections else []
            if want != got:
                die(f'{rel(self.path)}: could not segment `{kind}` into item blocks; '
                    'move this file by hand')

    def items(self):
        for kind in KINDS:
            if kind in self.sections:
                yield from self.sections[kind].items

    def render(self) -> str:
        out = list(self.header)
        for key in self.order:
            if key == 'defaults':
                out += self.defaults_pre + self.defaults_lines
            elif key in self.sections:
                section = self.sections[key]
                if not section.items:
                    continue
                out += section.pre + [section.key_line]
                for n, item in enumerate(section.items):
                    if n and section.blank_between:
                        out.append('\n')
                    out += ensure_nl(item.lines)
                out += section.tail
            else:
                out += self.other[key]
        out += self.other.get('__tail__', [])
        text = ''.join(out)
        return text.rstrip('\n') + '\n' if text.strip() else ''


def ensure_nl(lines: list[str]) -> list[str]:
    lines = list(lines)
    while lines and not lines[-1].strip():
        lines.pop()
    if lines and not lines[-1].endswith('\n'):
        lines[-1] += '\n'
    return lines


# --------------------------------------------------------------------------
# Item text edits


def key_spans(lines: list[str], indent: int) -> list[tuple[str, int, int]]:
    """(key, start, end) of the item's own mapping keys, comments excluded."""
    col = indent + 2
    spans = []
    first = None
    for i, line in enumerate(lines):
        if first is None:
            if re.match(' ' * indent + r'- ', line) and not line.lstrip().startswith('#'):
                first = i
                m = re.match(' ' * indent + r'- ([A-Za-z_][A-Za-z0-9_]*):', line)
                if m:
                    spans.append([m.group(1), i, None])
            continue
        m = re.match(' ' * col + r'([A-Za-z_][A-Za-z0-9_]*):', line)
        if m:
            spans.append([m.group(1), i, None])
    for n, span in enumerate(spans):
        span[2] = spans[n + 1][1] if n + 1 < len(spans) else len(lines)
    # Trailing comment lines inside the last span stay with it.
    return [tuple(span) for span in spans]


def own_id_line(item: Item) -> int:
    for key, start, _ in key_spans(item.lines, item.indent):
        if key == 'id':
            return start
    die(f'{item.local}: cannot find its id line')


def remove_key(lines: list[str], indent: int, key: str) -> list[str] | None:
    for name, start, end in key_spans(lines, indent):
        if name == key:
            if lines[start].lstrip().startswith('- '):
                return None   # key on the `- ` line; leave it
            # Keep comment lines that trail the removed span (they lead the next key).
            return lines[:start] + lines[end:]
    return lines


def insert_key(lines: list[str], indent: int, line: str) -> list[str]:
    spans = key_spans(lines, indent)
    after = None
    for name, _, end in spans:
        if name in ('id', 'desc', 'description'):
            after = end
    if after is None:
        after = spans[0][2]
    # Do not split a key from comments that lead the following key.
    while after > 0 and lines[after - 1].lstrip().startswith('#'):
        after -= 1
    return lines[:after] + [' ' * (indent + 2) + line + '\n'] + lines[after:]


def reindent(lines: list[str], delta: int) -> list[str]:
    if delta == 0:
        return lines
    if delta > 0:
        return [(' ' * delta + line) if line.strip() else line for line in lines]
    out = []
    for line in lines:
        if line.strip() and not line.startswith(' ' * -delta):
            if line.lstrip().startswith('#'):
                out.append(line)
                continue
            die('cannot dedent item block: ' + line.rstrip())
        out.append(line[-delta:] if line.strip() else line)
    return out


def rewrite_refs(lines: list[str], skip: int | None, fix) -> list[str]:
    out = []
    for i, line in enumerate(lines):
        if i == skip or line.lstrip().startswith('#'):
            out.append(line)
            continue
        code, hashpos = line, None
        m = re.search(r'\s#', line)
        if m:
            code, comment = line[:m.start()], line[m.start():]
        else:
            comment = ''
        def repl(match):
            new = fix(match.group('val'))
            return match.group('pre') + match.group('q') + new + match.group('q')
        out.append(REF_RE.sub(repl, code) + comment)
    return out


def walk_refs(value, own=True):
    """Yield every `id` reference inside a rule (its own id excluded)."""
    if isinstance(value, list):
        for child in value:
            yield from walk_refs(child, False)
    elif isinstance(value, dict):
        for key, child in value.items():
            if key == 'id' and not own and isinstance(child, str):
                yield child
            elif key != 'id':
                yield from walk_refs(child, False)


# --------------------------------------------------------------------------
# Repository helpers


# Text that can name a rule: the kingdoms, docs, review scripts and the
# migration notes. Audit records under cap-99 keep historical IDs.
SEARCH_ROOTS = KINGDOMS + ('scripts', 'RULES.md', 'TAXONOMY.md', 'README.md')


def grep(*args: str, roots=SEARCH_ROOTS) -> str:
    """grep -r over the checkout (tracked and untracked; no git needed)."""
    present = [r for r in roots if (ROOT / r).exists()]
    return subprocess.run(['grep', '-r', '-I', '--exclude-dir=__pycache__', *args, '--', *present],
                          cwd=ROOT, check=False, capture_output=True, text=True).stdout


def rule_files(directory: str) -> list[Path]:
    path = ROOT / directory
    return sorted(p for p in path.glob('*.yaml') if p.is_file()) + \
        sorted(p for p in path.glob('*.yml') if p.is_file())


def has_yaml_below(directory: str) -> list[str]:
    path = ROOT / directory
    if not path.is_dir():
        return []
    return sorted(rel(p) for p in path.rglob('*.y*ml') if p.parent != path)


def cleave_list(name: str, source: str) -> list[str]:
    m = re.search(r'const ' + name + r': &\[&str\] = &\[(.*?)\n\];', source, re.S)
    if not m:
        return []
    body = '\n'.join(line.split('//')[0] for line in m.group(1).splitlines())
    return re.findall(r'"([^"]+)"', body)


def cleave_policy():
    try:
        taxonomy = (CLEAVE_SRC / 'capabilities/validation/taxonomy.rs').read_text()
        whitelist = (CLEAVE_SRC / 'capabilities/validation/directory_whitelist.rs').read_text()
        allow = (CLEAVE_SRC / 'capabilities/validation/taxonomy/allowlists.rs').read_text()
    except OSError:
        print(f'warning: cleave source not found at {CLEAVE_SRC}; name checks reduced')
        return {'banned': {'misc', 'other', 'common', 'unspecified', 'suspicious', 'regex'},
                'exceptions': [], 'platform': set(), 'language': set(),
                'retired': [], 'broad': [], 'allplat': []}
    return {
        'banned': set(cleave_list('BANNED_DIRECTORY_SEGMENTS', taxonomy)) | {'regex'},
        'exceptions': cleave_list('BANNED_SEGMENT_EXCEPTIONS', taxonomy),
        'platform': set(cleave_list('PLATFORM_NAMES', taxonomy)),
        'language': set(cleave_list('LANGUAGE_NAMES', taxonomy)),
        'retired': cleave_list('RETIRED_TAXONOMY_PATHS', whitelist) +
                   cleave_list('RETIRED_PROCESS_PATHS', whitelist),
        'broad': cleave_list('BROAD_FILETYPE_ALLOWLIST', allow),
        'allplat': cleave_list('ALL_PLATFORM_DIRECTORY_ALLOWLIST', allow),
    }


def count_leaf(directory: str) -> int:
    total = 0
    for path in rule_files(directory):
        doc = load(path.read_text()) or {}
        total += sum(len(doc.get(kind) or []) for kind in KINDS)
    return total


def find_selectors() -> list[tuple[str, int, str]]:
    """Every directory reference (`id:` with a slash and no `::`)."""
    out = grep('-n', '-E', '--include=*.yaml', '--include=*.yml',
               r"id:[[:space:]]*['\"]?[A-Za-z0-9_.-]+/[^:#'\"]*['\"]?[[:space:]]*([,}#]|$)", roots=KINGDOMS)
    result = []
    for line in out.splitlines():
        path, num, text = line.split(':', 2)
        for m in REF_RE.finditer(text.split(' #')[0]):
            value = m.group('val')
            if '/' in value and '::' not in value:
                result.append((path, int(num), value.rstrip('/')))
    return result


def covers(selector: str, full_id: str) -> bool:
    directory = full_id.split('::')[0]
    return directory == selector or directory.startswith(selector + '/')


# --------------------------------------------------------------------------
# plan


def cmd_plan(args) -> None:
    leaf = args.leaf.strip('/')
    files = rule_files(leaf)
    if not files:
        die(f'{leaf}: no YAML files')
    nested = has_yaml_below(leaf)
    if nested:
        die(f'{leaf} already has YAML below it: {nested[:3]}')
    rules = {}
    lines = []
    total = 0
    for path in files:
        rf = RuleFile(path)
        for item in rf.items():
            total += 1
            lines.append(f'  # {item.kind[:5]:5} {str(item.data.get("crit", rf.defaults.get("crit", "baseline"))):10}'
                         f' {path.name:28} {item.data.get("desc", "")}')
            lines.append(f'  {item.local}: TODO')
            if item.local in rules:
                die(f'duplicate id {item.local} in {leaf}')
            rules[item.local] = 'TODO'
    hashes = {rel(p): sha(p.read_text()) for p in files}
    batch = 'split-' + leaf.replace('/', '-')
    text = [f'# {total} rules in {leaf}. Replace each TODO with a destination leaf.',
            '# Children: name a stable evidence distinction (noun = resource, verb =',
            '# operation); record the nearest alternative and a deciding example.',
            f'leaf: {leaf}', f'batch: {batch}', 'whole_leaf: true',
            'source_hashes:'] + [f'  {k}: {v}' for k, v in hashes.items()] + [
            'children:', f'  {leaf}/CHILD:',
            '    rationale: what evidence every rule here shares',
            '    nearest: the nearest sibling and why it does not fit',
            '    example: a rule id that decides between them',
            'rules:'] + lines
    output = '\n'.join(text) + '\n'
    if args.output:
        Path(args.output).write_text(output)
        print(f'wrote {args.output}: {total} rules')
    else:
        sys.stdout.write(output)


# --------------------------------------------------------------------------
# apply


def atomic_write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    mode = path.stat().st_mode & 0o777 if path.exists() else 0o644
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix='.split-leaf.', suffix='.tmp')
    with os.fdopen(fd, 'w') as handle:
        handle.write(text)
    os.chmod(tmp, mode)
    os.replace(tmp, path)   # new inode: hard-linked snapshots stay untouched


def normalize(rule: dict, defaults: dict, namespace: str, resolve) -> dict:
    """Same predicate normalization as check-taxonomy-move-preservation.py."""
    value = {**defaults, **rule}
    value.pop('id', None)
    value.pop('desc', None)

    def walk(item):
        if isinstance(item, list):
            return [walk(child) for child in item]
        if not isinstance(item, dict):
            return item
        result = {key: walk(child) for key, child in item.items()}
        if 'id' in result:
            ref = result['id']
            if '/' not in ref and '::' not in ref:
                ref = namespace + '::' + ref
            result['id'] = resolve(ref)
        return result
    return walk(value)


def parse_plan(path: Path):
    plan = load(path.read_text())
    for key in ('leaf', 'batch', 'rules'):
        if key not in plan:
            die(f'plan lacks `{key}`')
    leaf = plan['leaf'].strip('/')
    rules = {}
    for local, target in plan['rules'].items():
        if target in (None, 'TODO'):
            die(f'plan: {local} has no destination')
        if isinstance(target, str):
            target = {'dest': target}
        target['dest'] = target['dest'].strip('/')
        rules[str(local)] = target
    return plan, leaf, rules


def already_applied(leaf: str, rules: dict, batch: str) -> bool:
    record = AUDITS / batch / 'moves.json'
    if not record.exists():
        return False
    moves = json.loads(record.read_text())['moves']
    olds = {row['old'] for row in moves}
    if olds != {f'{leaf}::{local}' for local in rules}:
        return False
    for row in moves:
        path = ROOT / row['destination']
        if not path.exists():
            return False
        doc = load(path.read_text()) or {}
        ids = {str(r['id']) for kind in KINDS for r in (doc.get(kind) or [])}
        if row['new'].split('::')[1] not in ids:
            return False
    return True


def cmd_apply(args) -> None:
    plan_path = Path(args.plan)
    plan, leaf, rules = parse_plan(plan_path)
    batch = plan['batch']
    whole = bool(plan.get('whole_leaf', True))
    policy = cleave_policy()
    problems: list[str] = []
    warnings: list[str] = []

    # 1. Freshness: the leaf must be exactly what the plan saw.
    files = rule_files(leaf)
    current = {rel(p): sha(p.read_text()) for p in files}
    planned = plan.get('source_hashes') or {}
    if current != planned:
        if already_applied(leaf, rules, batch):
            print(f'{leaf}: already applied (batch {batch}); nothing to do')
            return
        changed = sorted(set(current) ^ set(planned) |
                         {k for k in current if current.get(k) != planned.get(k)})
        die(f'{leaf} changed since the plan was written: {changed}\n'
            '  re-run `plan`, re-check the new rules, and carry your destinations over')

    sources = [RuleFile(p) for p in files]
    items = {}
    for rf in sources:
        for item in rf.items():
            if '::' in item.local or '/' in item.local:
                die(f'{rel(rf.path)}: qualified own id {item.local} is not supported')
            if item.local in items:
                die(f'duplicate id {item.local} in {leaf}')
            items[item.local] = item
    missing = sorted(set(rules) - set(items))
    if missing:
        die(f'plan names ids absent from {leaf}: {missing}')
    unplanned = sorted(set(items) - set(rules))
    if whole and unplanned:
        die(f'whole_leaf plan leaves rules unassigned: {unplanned}')

    mapping = {f'{leaf}::{local}': f'{t["dest"]}::{local}' for local, t in rules.items()}
    new_dir_of = {f'{leaf}::{local}': t['dest'] for local, t in rules.items()}

    # 2. Destination checks.
    dests = sorted({t['dest'] for t in rules.values()})
    children = {k.strip('/'): v for k, v in (plan.get('children') or {}).items()}
    for dest in dests:
        if dest == leaf:
            problems.append(f'{dest}: destination equals the source leaf')
            continue
        if not dest.split('/')[0] in KINGDOMS:
            problems.append(f'{dest}: not under a kingdom')
        inside = dest.startswith(leaf + '/')
        if inside and dest not in children:
            problems.append(f'{dest}: child lacks a `children:` rationale entry')
        info = children.get(dest) or {}
        if inside:
            for key in ('rationale', 'nearest', 'example'):
                if not info.get(key):
                    warnings.append(f'{dest}: children entry lacks `{key}`')
        segments = dest.split('/')
        prefix = ''
        for n, segment in enumerate(segments):
            prefix = segment if not prefix else prefix + '/' + segment
            low = segment.lower()
            if low in policy['banned'] and prefix not in policy['exceptions']:
                problems.append(f'{dest}: banned directory segment `{segment}` (cleave taxonomy.rs)')
            if n and low in policy['platform']:
                warnings.append(f'{dest}: platform name segment `{segment}` (validate flags these)')
            if n and low in policy['language']:
                warnings.append(f'{dest}: language name segment `{segment}` (validate flags these outside interpreter slots)')
        if inside and len(segments) >= 2 and segments[-1] == segments[-2]:
            problems.append(f'{dest}: child repeats its parent rank')
        for retired in policy['retired']:
            if dest == retired or dest.startswith(retired + '/'):
                problems.append(f'{dest}: under retired path {retired}')
        if len(segments) - 1 > 5:
            warnings.append(f'{dest}: depth {len(segments) - 1} below the kingdom (reviewed past five)')
        # No YAML-holding ancestor (the old leaf empties when whole_leaf).
        anc = Path(dest).parent
        while str(anc) not in ('.', ''):
            a = str(anc)
            if rule_files(a) and not (whole and a == leaf):
                problems.append(f'{dest}: ancestor {a} holds YAML')
            anc = anc.parent
        below = has_yaml_below(dest)
        if below:
            problems.append(f'{dest}: has YAML in descendants ({below[0]})')
        if not whole and inside:
            problems.append(f'{dest}: partial plan cannot create children under a leaf that keeps YAML')
    if problems:
        die('plan problems:\n  ' + '\n  '.join(problems))

    # Existing destination files and namespaces.
    dest_files: dict[str, RuleFile] = {}
    existing_ids: dict[str, set[str]] = {}
    for dest in dests:
        ids = set()
        for p in rule_files(dest):
            rf = RuleFile(p)
            dest_files[rel(p)] = rf
            ids |= {item.local for item in rf.items()}
        existing_ids[dest] = ids
    for local, t in rules.items():
        if local in existing_ids[t['dest']]:
            problems.append(f'{local}: id already defined in {t["dest"]}')
    counts = {dest: len(existing_ids[dest]) for dest in dests}
    for t in rules.values():
        counts[t['dest']] += 1
    for dest, n in counts.items():
        if n >= LEAF_CEILING:
            problems.append(f'{dest}: {n} rules exceeds cleave ceiling {LEAF_CEILING}')
        elif n >= LEAF_BUDGET:
            (problems if not args.allow_over_budget else warnings).append(
                f'{dest}: {n} rules is not below the {LEAF_BUDGET}-rule budget')
    child_dirs = [d for d in dests if d.startswith(leaf + '/')]
    if len(child_dirs) >= 10 and sum(counts[d] for d in child_dirs) / len(child_dirs) <= 8:
        warnings.append(f'{len(child_dirs)} children averaging <= 8 rules trips the fragmentation review')
    if problems:
        die('plan problems:\n  ' + '\n  '.join(problems))

    # Engine allowlists keyed by source path.
    for entry in policy['broad'] + policy['allplat']:
        path = entry.split(':', 1)[-1]
        if path.startswith(leaf) or leaf.startswith(path.rstrip('/')):
            warnings.append(f'cleave allowlist entry `{entry}` covers {leaf}; coordinate with the engine maintainer')

    # 3. Build destination files.
    def resolve_ref(ref: str) -> str:
        return mapping.get(ref, ref)

    def fixer(item_old_dir: str, item_new_dir: str):
        def fix(value: str) -> str:
            if '::' in value:
                target = resolve_ref(value)
                target_dir, local = target.split('::', 1)
                return local if target_dir == item_new_dir else target
            if '/' in value:
                return value          # directory selector
            target = resolve_ref(f'{item_old_dir}::{value}')
            target_dir, local = target.split('::')
            return local if target_dir == item_new_dir else target
        return fix

    groups: dict[str, list[Item]] = {}
    for local, t in rules.items():
        item = items[local]
        filename = t.get('file') or item.source.path.name
        groups.setdefault(f'{t["dest"]}/{filename}', []).append(item)

    outputs: dict[str, str] = {}          # rel path -> new text ('' = delete)
    expected_hash: dict[str, str | None] = {}
    before_rows = []
    move_rows = []
    hoisted: list[str] = []

    for dest_path, group in sorted(groups.items()):
        dest = str(Path(dest_path).parent)
        target = dest_files.get(dest_path)
        primary = group[0].source
        if target is None:
            if (ROOT / dest_path).exists():
                die(f'{dest_path} exists but was not parsed')
            target = RuleFile(ROOT / dest_path, primary.text)  # clone, then clear
            target.path = ROOT / dest_path
            target.dir = dest
            for section in target.sections.values():
                section.items = []
                section.tail = []
            target.other = {k: v for k, v in target.other.items() if k == '__tail__'}
            target.order = [k for k in target.order if k in ('defaults',) + KINDS]
            created = True
            expected_hash[dest_path] = None
        else:
            created = False
            expected_hash[dest_path] = target.hash
        dest_defaults = dict(target.defaults)
        new_items: list[Item] = []
        for item in group:
            src_defaults = item.source.defaults
            lines = rewrite_refs(item.lines, own_id_line(item), fixer(item.source.dir, dest))
            data = item.data
            # Reconcile defaults so {**defaults, **rule} is unchanged.
            for key in sorted(set(src_defaults) | set(dest_defaults)):
                if key in data:
                    continue
                if key in src_defaults and dest_defaults.get(key) != src_defaults[key]:
                    lines = insert_key(lines, item.indent, flow(key, src_defaults[key]))
                elif key not in src_defaults and key in dest_defaults:
                    die(f'{item.local}: {dest_path} default `{key}` would newly apply; '
                        'give this rule another `file:`')
            section = target.sections.get(item.kind)
            if section is None:
                section = Section(item.kind, f'{item.kind}:\n', indent=item.indent,
                                  blank_between=item.source.sections[item.kind].blank_between)
                target.sections[item.kind] = section
                if item.kind not in target.order:
                    target.order.append(item.kind)
                    rank = {'defaults': 0, 'traits': 1, 'composite_rules': 2}
                    target.order.sort(key=lambda k: rank.get(k, 9))
            if not created and section.items:
                lines = reindent(lines, section.indent - item.indent)
                indent = section.indent
            else:
                indent = item.indent
                if not section.items:
                    section.indent = indent
            moved = Item(item.kind, item.local, lines, item.data, indent, target)
            section.items.append(moved)
            new_items.append(moved)
            before_rows.append({'file': rel(item.source.path), 'kind': item.kind,
                                'rule': item.data, 'defaults': src_defaults})
            row = {'old': f'{leaf}::{item.local}', 'new': f'{dest}::{item.local}',
                   'destination': dest_path, 'kind': item.kind}
            reason = rules[item.local].get('reason') or (children.get(dest) or {}).get('rationale')
            if reason:
                row['reason'] = reason
            move_rows.append(row)
        if created:
            all_items = list(target.items())
            # Drop defaults every item overrides; hoist values every item repeats.
            parsed = {it.local: load('k:\n' + it.text)['k'][0] for it in all_items}
            for key in list(defaults_of(target.defaults_lines)):
                if all(key in parsed[it.local] for it in all_items):
                    target.defaults_lines = remove_default(target.defaults_lines, key)
            for key in HOISTABLE:
                if key in defaults_of(target.defaults_lines):
                    continue
                values = [parsed[it.local].get(key) for it in all_items]
                if len(values) >= 2 and all(v is not None and v == values[0] for v in values):
                    stripped = [remove_key(it.lines, it.indent, key) for it in all_items]
                    if any(s is None for s in stripped):
                        continue
                    for it, s in zip(all_items, stripped):
                        it.lines = s
                    target.defaults_lines = add_default(target.defaults_lines, flow(key, values[0]))
                    hoisted.append(f'{dest_path}: hoisted `{key}` into defaults')
            # Remove rule-level keys that now exactly equal the defaults.
            final_defaults = defaults_of(target.defaults_lines)
            for it in all_items:
                rule = load('k:\n' + it.text)['k'][0]
                for key in HOISTABLE:
                    if key in rule and key in final_defaults and rule[key] == final_defaults[key]:
                        s = remove_key(it.lines, it.indent, key)
                        if s is not None:
                            it.lines = s
        outputs[dest_path] = target.render()

    # 4. Source files lose the moved items; remaining refs are qualified.
    moved_ids = set(rules)
    for rf in sources:
        path = rel(rf.path)
        expected_hash[path] = rf.hash
        for section in rf.sections.values():
            kept = []
            for item in section.items:
                if item.local in moved_ids:
                    continue
                item.lines = rewrite_refs(item.lines, own_id_line(item), fixer(rf.dir, rf.dir))
                kept.append(item)
            section.items = kept
        remaining = list(rf.items())
        had_rules = any(item.local in moved_ids for kind in KINDS
                        for item in RuleFile(rf.path, rf.text).sections.get(kind, Section(kind, '')).items)
        if not remaining and not had_rules and not whole:
            del expected_hash[path]   # rule-less file outside the plan: leave it
        elif not remaining:
            outputs[path] = ''
        else:
            outputs[path] = rf.render()
    if whole:
        for path, text in outputs.items():
            if str(Path(path).parent) == leaf and text:
                die(f'{path} would keep rules in a whole_leaf split')

    # 5. Repo-wide qualified reference rewrite.
    olds = sorted(mapping, key=len, reverse=True)
    pattern = re.compile(r'(?<![A-Za-z0-9_./\-])(' + '|'.join(re.escape(o) for o in olds) +
                         r')(?![A-Za-z0-9_\-]|\.[A-Za-z0-9_])')

    def global_sub(text: str) -> tuple[str, int]:
        return pattern.subn(lambda m: mapping[m.group(1)], text)

    for path in list(outputs):
        if outputs[path]:
            outputs[path], _ = global_sub(outputs[path])
    roots = SEARCH_ROOTS + (('testdata',) if args.include_testdata else ())
    hits = grep('-l', '-F', f'{leaf}::', roots=roots).splitlines()
    ref_files = []
    for path in hits:
        if path in outputs:
            continue
        full = ROOT / path
        if not full.is_file():
            continue
        try:
            text = full.read_text()
        except UnicodeDecodeError:
            continue
        new, n = global_sub(text)
        if n:
            outputs[path] = new
            expected_hash[path] = sha(text)
            ref_files.append((path, n))
    leftovers = grep('-n', '-F', leaf).splitlines()

    # 6. Verify: every new file parses, every moved predicate is preserved.
    final_docs = {}
    for path, text in outputs.items():
        if text and path.endswith(('.yaml', '.yml')):
            try:
                final_docs[path] = load(text) or {}
            except yaml.YAMLError as err:
                die(f'internal: {path} would not parse: {err}')
    for row, before in zip(move_rows, before_rows):
        doc = final_docs[row['destination']]
        current_rule = [r for r in doc[row['kind']] if str(r['id']) == row['new'].split('::')[1]]
        if len(current_rule) != 1:
            die(f'internal: {row["new"]} found {len(current_rule)} times in {row["destination"]}')
        old_pred = normalize(before['rule'], before['defaults'], leaf, resolve_ref)
        new_pred = normalize(current_rule[0], doc.get('defaults') or {},
                             str(Path(row['destination']).parent), resolve_ref)
        if old_pred != new_pred:
            die(f'internal: predicate changed for {row["old"]}:\n  old {old_pred}\n  new {new_pred}')
    for rf in sources:
        path = rel(rf.path)
        if outputs.get(path):
            doc = final_docs[path]
            for kind in KINDS:
                for rule in doc.get(kind) or []:
                    old_rule = next(i.data for i in rf.items() if str(i.data['id']) == str(rule['id']))
                    if normalize(old_rule, rf.defaults, leaf, resolve_ref) != \
                            normalize(rule, doc.get('defaults') or {}, leaf, resolve_ref):
                        die(f'internal: kept rule {rule["id"]} changed')
    # Every reference to a moved rule from anywhere must now name its new home.
    for path, text in outputs.items():
        if text and pattern.search(text) and path.endswith(('.yaml', '.yml', '.py', '.md', '.json')):
            die(f'internal: {path} still references an old id')

    # 7. Selector membership.
    selectors = find_selectors()
    selector_report = []
    for path, num, sel in selectors:
        lost = [o for o in mapping if covers(sel, o) and not covers(sel, mapping[o])]
        gained = [o for o in mapping if not covers(sel, o) and covers(sel, mapping[o])]
        kept = [o for o in mapping if covers(sel, o) and covers(sel, mapping[o])]
        if lost or gained or kept:
            selector_report.append((path, num, sel, kept, lost, gained))

    # 8. Report.
    print(f'== {leaf} -> {len(dests)} destinations, {len(rules)} rules (batch {batch})')
    for dest in dests:
        print(f'  {counts[dest]:3}  {dest}' + ('' if dest.startswith(leaf + '/') else '   (outside leaf)'))
    created = [p for p, h in expected_hash.items() if h is None]
    deleted = [p for p, t in outputs.items() if not t]
    modified = [p for p in outputs if p not in created and p not in deleted]
    print(f'files: {len(created)} created, {len(modified)} modified, {len(deleted)} deleted')
    for path, n in ref_files:
        print(f'  refs  {n:3}  {path}')
    for line in hoisted:
        print('  ' + line)
    if selector_report:
        print('directory selectors touching moved rules:')
        for path, num, sel, kept, lost, gained in selector_report:
            status = 'LOST ' + ', '.join(lost) if lost else 'GAINED ' + ', '.join(gained) if gained else f'still covers {len(kept)}'
            print(f'  {path}:{num}  {sel}  -> {status}')
    else:
        print('directory selectors touching moved rules: none')
    for w in warnings:
        print('warning: ' + w)
    mention_re = re.compile(re.escape(leaf) + r'(?![A-Za-z0-9_/\-])')
    mentions = [line for line in leftovers
                if line.split(':', 1)[0] not in outputs and mention_re.search(line)]
    for path, text in sorted(outputs.items()):
        for num, line in enumerate(text.splitlines(), 1):
            if mention_re.search(line):
                mentions.append(f'{path}:{num}:{line.strip()}')
    for line in mentions:
        print('mention (review by hand): ' + line[:200])
    args.dry_run = not args.write
    if args.diff or args.dry_run:
        for path in sorted(outputs):
            old = '' if expected_hash.get(path) is None else (ROOT / path).read_text()
            new = outputs[path]
            if args.diff:
                sys.stdout.writelines(difflib.unified_diff(
                    old.splitlines(True), new.splitlines(True), f'a/{path}', f'b/{path}'))
            else:
                a, b = old.count('\n'), new.count('\n')
                print(f'  {"+" if expected_hash.get(path) is None else "-" if not new else "M"} {path} ({a} -> {b} lines)')
    if args.dry_run:
        print('dry run: nothing written (add --write to apply)')
        return

    # 9. Write: re-check every file right before replacing it.
    audit = AUDITS / batch
    if (audit / 'moves.json').exists():
        die(f'{audit}/moves.json exists; choose a new batch name')
    for path, want in expected_hash.items():
        full = ROOT / path
        now = sha(full.read_text()) if full.exists() else None
        if now != want:
            die(f'{path} changed while planning; nothing written. Re-run.')
    touched = []
    for path, text in outputs.items():
        full = ROOT / path
        if text:
            atomic_write(full, text)
        elif full.exists():
            full.unlink()
        touched.append(path)
    audit.mkdir(parents=True, exist_ok=True)
    (audit / 'before.json').write_text(json.dumps(before_rows, indent=1) + '\n')
    (audit / 'moves.json').write_text(json.dumps({'leaf': leaf, 'children': children,
                                                  'moves': move_rows}, indent=1) + '\n')
    (audit / 'plan.yaml').write_text(plan_path.read_text())
    touched += [rel(audit / name) for name in ('before.json', 'moves.json', 'plan.yaml')]
    if args.record:
        record = Path(args.record)
        known = set(record.read_text().split('\n')) if record.exists() else set()
        with record.open('a') as handle:
            for path in touched:
                if path not in known:
                    handle.write(path + '\n')
    print(f'wrote {len(touched)} files; audit in {rel(audit)}')
    print(f'next: uv run scripts/review/check-taxonomy-move-preservation.py {batch}')


def defaults_of(lines: list[str]) -> dict:
    if not lines:
        return {}
    return (load(''.join(lines)) or {}).get('defaults') or {}


def remove_default(lines: list[str], key: str) -> list[str]:
    out, skip, col = [], False, None
    for i, line in enumerate(lines):
        if i == 0:
            out.append(line)
            continue
        m = re.match(r'^(\s+)([A-Za-z_][A-Za-z0-9_]*):', line)
        if m and (col is None or len(m.group(1)) == col):
            col = len(m.group(1))
            skip = m.group(2) == key
        if not skip:
            out.append(line)
    # A `defaults:` key with no entries left parses as null; drop the block.
    if not any(re.match(r'^\s+[A-Za-z_][A-Za-z0-9_]*:', l) for l in out[1:]):
        return []
    return out


def add_default(lines: list[str], entry: str) -> list[str]:
    if not lines:
        return ['defaults:\n', '  ' + entry + '\n']
    col = 2
    for line in lines[1:]:
        m = re.match(r'^(\s+)[A-Za-z_]', line)
        if m:
            col = len(m.group(1))
            break
    return list(lines) + [' ' * col + entry + '\n']


# --------------------------------------------------------------------------
# selectors / count


def cmd_selectors(args) -> None:
    directory = args.dir.strip('/')
    for path, num, sel in find_selectors():
        if sel == directory or directory.startswith(sel + '/') or sel.startswith(directory + '/'):
            relation = 'exact' if sel == directory else 'ancestor' if directory.startswith(sel + '/') else 'descendant'
            print(f'{relation:10} {path}:{num}  {sel}')


def cmd_count(args) -> None:
    leaves = list(args.leaf)
    if args.list:
        for line in Path(args.list).read_text().splitlines():
            parts = line.split()
            if parts:
                leaves.append(parts[-1])
    if args.all:
        dirs = set()
        for kingdom in KINGDOMS:
            for path in (ROOT / kingdom).rglob('*.yaml'):
                dirs.add(rel(path.parent))
        leaves += sorted(dirs)
    for leaf in leaves:
        n = count_leaf(leaf)
        if n >= args.min:
            print(f'{n} {leaf}')


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='cmd', required=True)
    p = sub.add_parser('plan')
    p.add_argument('leaf')
    p.add_argument('-o', '--output')
    p.set_defaults(func=cmd_plan)
    a = sub.add_parser('apply')
    a.add_argument('plan')
    a.add_argument('--write', action='store_true', help='apply the plan (default: dry run)')
    a.add_argument('--dry-run', action='store_true', help='(default) report without writing')
    a.add_argument('--diff', action='store_true', help='print a unified diff of every file')
    a.add_argument('--record', help='append touched paths to this file list (myfiles.txt)')
    a.add_argument('--allow-over-budget', action='store_true')
    a.add_argument('--include-testdata', action='store_true')
    a.set_defaults(func=cmd_apply)
    s = sub.add_parser('selectors')
    s.add_argument('dir')
    s.set_defaults(func=cmd_selectors)
    c = sub.add_parser('count')
    c.add_argument('leaf', nargs='*')
    c.add_argument('--list', help='file whose last column is a leaf path')
    c.add_argument('--all', action='store_true', help='every YAML-holding directory')
    c.add_argument('--min', type=int, default=0, help='only print counts >= MIN')
    c.set_defaults(func=cmd_count)
    args = parser.parse_args()
    os.chdir(ROOT)
    args.func(args)


if __name__ == '__main__':
    main()
