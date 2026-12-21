<?php
declare(strict_types=1);

/**
 * Rule catalogue. Taint-first: a sink only fires when a superglobal reaches it.
 */

$rule = static function (
    string $id, string $sev, string $title, array $anyOf, string $why, string $fix, string $cwe
): Rule {
    return new Rule($id, $sev, $title, $anyOf, $why, $fix, $cwe);
};

return [
    $rule('RCE-001', 'high', 'eval on input', ['eval'], 'why', 'fix', 'CWE-95'),
    $rule('RCE-002', 'high', 'shell exec', ['exec'], 'why', 'fix', 'CWE-78'),
    $rule('FILE-001', 'high', 'path traversal', ['include'], 'why', 'fix', 'CWE-22'),
    $rule('SQL-001', 'high', 'sql injection', ['query'], 'why', 'fix', 'CWE-89'),
    $rule('XXE-001', 'high', 'xml entities',
        ['/simplexml_load_string/'],
        'Default libxml expands external entities: <!ENTITY x SYSTEM "file:///etc/passwd"> leaks files.',
        'libxml_disable_entity_loader(true) before PHP 8.',
        'CWE-611'),
];
