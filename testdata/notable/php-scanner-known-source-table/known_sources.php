<?php
// Fixture: a malware scanner's known-source table. It lists a file-manager
// tool by name so the scanner can explain findings, not deploy it.
function scanner_known_sources() {
    return array(
        array(
            'key' => 'fm-a',
            'title' => 'Tiny File Manager',
            'match' => '#^file-manager-[a-z0-9]{10,24}\\.php$#',
            'note' => 'Dropped by the hosting panel; quarantine when unexpected.',
        ),
        array(
            'key' => 'fm-b',
            'title' => 'Tiny File Manager (copy)',
            'match' => '#^wp-content/uploads/fm-[a-z0-9]{10,24}\\.php$#',
            'note' => 'Same tool, cached copy in uploads; quarantine both.',
        ),
        array(
            'key' => 'fm-c',
            'title' => 'Tiny File Manager (mirror)',
            'match' => '#^themes/.*/file-manager-[a-z0-9]{10,24}\\.php$#',
            'note' => 'Theme-bundled copy; quarantine when unexpected.',
        ),
    );
}
