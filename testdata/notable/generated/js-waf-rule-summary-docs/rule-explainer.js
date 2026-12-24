"use strict";
/**
 * Plain-language documentation for the managed WAF rules, shown beside each
 * rule in the tuning UI. Examples are prose for a reader, not code.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RULE_DOCS = void 0;
exports.RULE_DOCS = {
    'AT-RCE-014': {
        summary: 'Flags PHP code and calls to PHP functions that run commands or evaluate code.',
        examples: [
            { location: 'body', value: 'content=<?php system($_GET["c"]); ?>', note: 'Planting a web shell.' },
        ],
        falsePositives: 'Code snippets submitted to a developer tool.',
    },
    'AT-RCE-015': {
        summary: 'Flags Windows command-line execution: cmd.exe /c and encoded PowerShell.',
        examples: [
            { location: 'query', value: 'GET /run?cmd=powershell -enc SQBFAFgA...', note: 'Base64-encoded PowerShell.' },
        ],
    },
    'AT-LFI-001': {
        summary: 'Path traversal and local file inclusion read files outside the web root.',
        examples: [
            { location: 'query', value: 'GET /files?name=../../etc/passwd', note: 'Walking up out of the folder.' },
        ],
    },
};
