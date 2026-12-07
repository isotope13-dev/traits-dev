<?php
// Fixture: a malware scanner's own signature table. The pattern strings
// describe webshells, but they are detection data, not deployed code.
function scanner_default_rules() {
    return array(
        array(
            'id' => 'GH-001',
            'severity' => 'critical',
            'type' => 'content',
            'pattern' => '/eval\s*\(\s*(\$_POST|\$_GET|\$_REQUEST)\s*\[/i',
        ),
        array(
            'id' => 'GH-002',
            'severity' => 'critical',
            'type' => 'content',
            'pattern' => '/(system|exec|shell_exec)\s*\(\s*(\$_POST|\$_GET)\s*\[/i',
        ),
        array(
            'id' => 'GH-003',
            'severity' => 'high',
            'type' => 'content',
            'pattern' => '/call_user_func(_array)?\s*\(\s*(\$_POST|\$_GET|\$_REQUEST)\s*\[/i',
        ),
    );
}
