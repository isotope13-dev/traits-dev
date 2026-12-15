#!/usr/bin/env python3
"""Reject retired non-process taxonomy branches and their live references."""
import argparse
import re
from pathlib import Path

RETIRED = {
    'metadata/file/invisible-unicode':
        'Use the character property, source or binary evidence, or named product subject.',
    'metadata/file/comment':
        'Use the source-comment, document-markup, behavior, or objective subject.',
    'metadata/file/naming':
        'Use source identifier populations, function naming, or the specific literal subject.',
    'metadata/file/import':
        'Use metadata/import/count for import counts or the named dependency subject.',
    'metadata/file/attribution':
        'Use source attribution, license, or the specific named provenance subject.',
    'metadata/file/system-info':
        'Use the system-information or privilege subject evidenced by the observation.',
    'metadata/file/system-info/privilege-name':
        'Use privilege reference evidence; a name alone does not establish privilege use.',
    'micro-behaviors/communications/url/http-path':
        'Use the observed URL resource, request, construction, or named-service subject.',
    'micro-behaviors/communications/url/http-path/service':
        'Use the named service, protocol, or observed endpoint subject.',
    'micro-behaviors/communications/url/http-path/bot':
        'Use the automation endpoint or named service subject.',
    'micro-behaviors/communications/url/http-path/resource':
        'Use the resource, request, URL construction, or named-product subject.',
    'objectives/command-and-control/backdoor/dispatch/legacy':
        'Use the named program or the observed command-and-control behavior.',
    'metadata/lang/source/literal/string/term':
        'Use the most likely behavior or objective, or the actual neutral evidence subject.',
    'metadata/lang/source/literal/string/term/script/transformation':
        'Use the observed transformation, execution behavior, or supported objective.',
    'metadata/lang/source/literal/string/term/script/evaluation':
        'Use the observed evaluation, process, code construction, or supported objective.',
    'metadata/lang/source/literal/string/term/script/network':
        'Use the observed network, interpreter execution, or supported objective.',
    'metadata/lang/source/literal/string/term/script/automation':
        'Use the named library, observed automation, interpreter, or neutral syntax subject.',
    'metadata/lang/source/literal/string/term/process':
        'Use the observed process behavior, command, or supported objective.',
    'metadata/lang/source/literal/string/term/process/shell':
        'Use the observed shell operation, argument, interpreter input, or supported objective.',
    'metadata/lang/source/literal/string/term/process/creation-api':
        'Use the observed process creation, API reference, command, or supported objective.',
    'metadata/lang/source/literal/string/term/process/evaluation':
        'Use the observed interpreter, evaluation, process, network, or supported objective.',
    'metadata/lang/source/literal/string/term/process/hidden':
        'Use process launch, window configuration, argument syntax, or the supported objective.',
    'metadata/lang/source/literal/string/term/process/artifact':
        'Use the observed execution, injection, file, cryptographic, or diagnostic subject.',
    'metadata/lang/source/literal/string/term/windows-api':
        'Use the supported behavior or objective reflected by the API combination.',
    'metadata/lang/source/literal/string/term/memory':
        'Use the observed memory, process, file, or supported execution subject.',
    'metadata/lang/source/literal/string/term/memory/protection-code':
        'Use memory protection, allocation, network, instruction, or supported execution evidence.',
    'metadata/lang/source/literal/string/term/memory/protection-context':
        'Use the observed memory operation, API resolution, or supported subject.',
    'metadata/lang/source/literal/string/term/memory/protection-api':
        'Use the observed memory operation, API resolution, or language class reference.',
    'metadata/lang/source/literal/string/term/pe-loader-context':
        'Use the observed executable property or supported loading, injection, or evasion behavior.',
    'metadata/lang/source/literal/string/term/pe-loader-context/resource':
        'Use resource access, named components, or the supported staging, packing, or evasion objective.',
    'metadata/lang/source/literal/string/term/pe-loader-context/layout':
        'Use the measured binary property or supported loading, packing, or evasion behavior.',
    'metadata/lang/source/literal/string/term/pe-loader-context/network':
        'Use the observed network behavior, named packer, or supported execution objective.',
    'metadata/lang/source/literal/string/term/pe-loader-context/resolution':
        'Use the observed API-resolution behavior or supported obfuscation objective.',
    'metadata/lang/source/literal/string/term/com':
        'Use the named COM component or its supported operation or objective.',
    'metadata/lang/source/literal/string/term/com/encoded':
        'Use the named component or the supported encoding and obfuscation behavior.',
    'metadata/lang/source/literal/string/term/com/progid':
        'Use the named COM component or the supported operation.',
    'metadata/lang/source/literal/string/term/com/class-id':
        'Use the named COM component or the supported object-creation behavior.',
    'metadata/lang/source/literal/string/term/com/interface':
        'Use the named component, COM interface, or supported operation.',
    'metadata/lang/source/literal/string/term/com/registration':
        'Use COM registration or the supported registry, persistence, or execution subject.',
    'metadata/lang/source/literal/string/term':
        'Use the observed subject, supported behavior, or specific neutral text property.',
    'metadata/lang/source/literal/string/term/string-population':
        'Use the observed string property, subject, supported behavior, or objective.',
    'metadata/lang/source/literal/string/term/co-occurrence':
        'Use the supported behavior or objective, describing co-occurrence precisely.',
    'metadata/lang/source/literal/string/term/tool-reference':
        'Use the named tool or the specific observed behavior and evidence.',
    'metadata/lang/source/literal/string/term/module-loading':
        'Use the supported module loading, resource access, reflection, or execution objective.',
    'metadata/lang/source/literal/string/term/command-options':
        'Use the specific command argument, process behavior, or named tool.',
    'metadata/lang/source/literal/string/term/firmware':
        'Use firmware format evidence, binary section bytes, or the supported operation.',
    'metadata/lang/source/literal/string/term/execution-api':
        'Use process creation, replacement, interpreter, or the supported execution objective.',
    'metadata/lang/source/literal/string/term/operation-reference':
        'Use the specific execution, transfer, application hook or file behavior.',
    'metadata/lang/source/literal/string/term/command-reference':
        'Use the specific command behavior, named tool, or neutral argument and literal evidence.',
    'metadata/lang/source/literal/string/term/shell-execution':
        'Use the supported shell, process, command-dispatch or execution objective.',
    'metadata/lang/source/literal/string/term/socket-api':
        'Use connection, socket operation, port scanning, or supported shell-control behavior.',
    'metadata/lang/source/literal/string/term/socket-runtime':
        'Use socket connection, initialization, syscall or API-resolution behavior.',
    'metadata/lang/source/literal/string/term/module-interop':
        'Use the specific service, reflection, process, or network behavior.',
    'metadata/lang/source/literal/string/term/eval-reference':
        'Use the specific code evaluation, decoding, or serialization behavior.',
    'metadata/lang/source/literal/string/term/mcp':
        'Use MCP communications, the specific supporting behavior, or the named tool.',
    'metadata/lang/source/literal/string/term/tool-interface':
        'Use the specific tool dispatch, operation, or source naming subject.',
    'metadata/lang/source/literal/string/term/jvm-constants':
        'Use the specific JVM behavior or neutral constant evidence.',
    'metadata/lang/source/literal/string/term/identity':
        'Use the specific file format, installer evidence or named product.',
    'metadata/lang/source/literal/string/term/lua-runtime':
        'Use the specific Lua reflection, source layout or obfuscation behavior.',
    'metadata/lang/source/literal/string/term/resource-reference':
        'Use the specific resource path or named vendor component.',
    'metadata/lang/source/literal/string/term/architecture-reference':
        'Use architecture naming or supported architecture behavior.',
    'metadata/lang/source/literal/string/term/audit-verdict':
        'Use the specific security assessment evidence.',
    'metadata/lang/source/literal/string/term/emoji-reference':
        'Use the specific Unicode or text-processing evidence.',
    'metadata/lang/source/literal/string/term/rtf-object':
        'Use the specific object behavior, obfuscation or document evidence.',
    'metadata/lang/source/literal/string/term/ole-link':
        'Use linked-object, URL or remote-resource evidence.',
    'metadata/lang/source/literal/string/term/libc':
        'Use runtime references, binary symbols or runtime filename evidence.',
    'metadata/lang/source/literal/string/term/file-operation':
        'Use the specific file operation or data transformation.',
    'metadata/lang/source/literal/string/term/system-management':
        'Use the specific system behavior, path, tool, or supported objective.',
    'metadata/lang/source/literal/string/term/task-command':
        'Use the specific command behavior, task configuration or execution trigger.',
    'metadata/lang/source/literal/string/term/url-construction':
        'Use URL construction, HTTP behavior or the supported objective.',
    'metadata/lang/source/literal/string/term/tls':
        'Use TLS initialization, verification or the supported objective.',
    'metadata/lang/source/literal/string/term/key-recovery':
        'Use key-recovery behavior or the specific mathematical vocabulary.',
    'metadata/lang/source/literal/string/term/patch-context':
        'Use the observed patch content or supported execution objective.',
    'metadata/lang/source/literal/string/term/container':
        'Use the specific container interface or observed behavior.',
    'metadata/lang/source/literal/string/term/error-reporting':
        'Use the specific diagnostic wording or error behavior.',
    'metadata/lang/source/literal/string/term/license-reference':
        'Use license declarations or license-validation behavior.',
    'metadata/lang/source/literal/string/term/upstream-attribution':
        'Use the specific source attribution or license evidence.',
    'metadata/lang/source/literal/string/term/relay-framing':
        'Use relay behavior, stream framing or the specific data schema.',
    'metadata/lang/source/literal/string/term/registry':
        'Use the specific registry behavior, source name or supported objective.',
    'metadata/lang/source/literal/string/term/upload-config':
        'Use copy-destination or upload configuration evidence.',
    'metadata/lang/source/literal/string/term/input-context':
        'Use the supported input-capture objective or observed input behavior.',
    'metadata/lang/source/literal/string/term/finance':
        'Use financial names, injection behavior or the supported objective.',
    'metadata/lang/source/literal/string/term/telemetry-identity':
        'Use telemetry behavior and the specific identity evidence.',
    'metadata/lang/source/literal/string/term/version-comment':
        'Use the relevant executable version field.',
    'metadata/lang/source/literal/string/term/office-embedded':
        'Use the embedded document structure or supported execution objective.',
    'metadata/lang/source/literal/string/term/proxy-implementation':
        'Use the named proxy library, proxy behavior, or specific objective.',
    'metadata/lang/source/literal/string/term/log-reference':
        'Use the specific log path or observed logging behavior.',
    'metadata/lang/source/literal/string/term/scanner':
        'Use the specific security scanning behavior, objective, or artifact.',
    'metadata/lang/source/literal/string/term/scanner/indications':
        'Use the specific scanning behavior or communication subject.',
    'metadata/lang/source/literal/string/term/scanner/evidence':
        'Use security scanning evidence or the concrete manifest format.',
    'metadata/lang/source/literal/string/term/scanner/vulnerability':
        'Use vulnerability scanning or the specific evidence subject.',
    'metadata/lang/source/literal/string/term/scanner/security':
        'Use the specific security scanning evidence or behavior.',
    'metadata/lang/source/literal/string/term/secret-scanning':
        'Use credential auditing or secret redaction behavior.',
    'metadata/lang/source/literal/string/term/web-scanning':
        'Use web security auditing behavior or the named scanner.',
    'metadata/lang/source/literal/string/term/transfer/http-download':
        'Use the supported download behavior, execution objective or named service.',
    'metadata/lang/source/literal/string/term/attack-config-schema':
        'Use the specific schema and supported objective.',
    'metadata/lang/source/literal/string/term/wallet-rpc':
        'Use wallet RPC method evidence or the supported obfuscation objective.',
    'metadata/lang/source/literal/string/term/window-api':
        'Use window control, station, or process configuration evidence.',
    'metadata/lang/source/literal/string/term/android-asset-context':
        'Use asset loading, staged execution, archive packing, or the observed file operation.',
    'metadata/lang/source/literal/string/term/security':
        'Use the supported defensive behavior, security evasion, or specific evidence.',
    'metadata/lang/source/literal/string/term/security/policy':
        'Use defensive policy, risk assessment, or supported log removal.',
    'metadata/lang/source/literal/string/term/security/hunting':
        'Use security scanning evidence or the supported activity.',
    'metadata/lang/source/literal/string/term/lexical/installer-methods':
        'Use the specific installation, transfer, extraction, or system operation.',
    'metadata/lang/source/literal/string/term/lexical/string-join':
        'Use the specific string-joining behavior.',
    'metadata/lang/source/literal/string/term/lexical/operator-population':
        'Use arithmetic or bitwise observations and supported objectives.',
    'metadata/lang/source/literal/string/term/mobile-config':
        'Use mobile build configuration, permissions, bundle observations, or the named product.',
    'metadata/lang/source/literal/string/term/rpc':
        'Use RPC communication, the specific operation, or named product evidence.',
    'metadata/lang/source/literal/string/term/temp-path':
        'Use temporary artifact paths or the supported operation.',
    'metadata/lang/source/literal/string/term/macro':
        'Use macro execution, document behavior, or the specific supported operation.',
    'metadata/lang/source/literal/string/term/document/parsing':
        'Use the specific document parsing or extraction behavior.',
    'metadata/lang/source/literal/string/term/document':
        'Use document operations, format evidence, or the named product.',
    'metadata/lang/source/literal/string/term/decryption':
        'Use the cipher, decryption operation, or supported execution or credential objective.',
    'metadata/lang/source/literal/string/term/environment':
        'Use environment access, CI context, or the supported operation.',
    'metadata/lang/source/literal/string/term/pe-api':
        'Use the specific API behavior or supported execution and obfuscation objective.',
    'metadata/lang/source/literal/string/term/crypto-envelope':
        'Use the specific cryptographic operation, format, or named library.',
    'metadata/lang/source/literal/string/term/mobile-api':
        'Use platform references, named tools, or the specific mobile behavior.',
    'metadata/lang/source/literal/string/term/product-reference':
        'Use named products, provenance observations, or the supported behavior.',
    'metadata/lang/source/literal/string/term/agent/session':
        'Use agent session records, named tools, or the specific behavior.',
    'metadata/lang/source/literal/string/term/agent/instruction':
        'Use the specific agent instruction or supported objective.',
    'metadata/lang/source/literal/string/term/agent':
        'Use agent behavior, configuration, session evidence, or the named tool.',
    'metadata/lang/source/literal/string/term/library/build':
        'Use compiler metadata or the supported build operation.',
    'metadata/lang/source/literal/string/term/library/compression':
        'Use the specific compression evidence.',
    'metadata/lang/source/literal/string/term/library/event-loop':
        'Use event-loop behavior or the named library.',
    'metadata/lang/source/literal/string/term/library/module-name':
        'Use library paths, module-name references, or supported resolution behavior.',
    'metadata/lang/source/literal/string/term/library/debugging':
        'Use debugger and process-control references.',
    'metadata/lang/source/literal/string/term/library/graphics':
        'Use display, graphics, window, image, or IPC behavior.',
    'metadata/lang/source/literal/string/term/graphics/capture':
        'Use display capture references or the evidenced capture behavior.',
    'metadata/lang/source/literal/string/term/graphics/representation':
        'Use the evidenced image representation or operation.',
    'metadata/lang/source/literal/string/term/graphics/reference':
        'Use display, dynamic linking, image, or embedded-payload evidence.',
    'metadata/lang/source/literal/string/term/graphics/co-occurrence':
        'Use the evidenced graphics behavior or likely objective.',
    'metadata/lang/source/literal/string/term/graphics':
        'Use the evidenced graphics behavior or likely objective.',
    'metadata/lang/source/literal/string/term/cryptography':
        'Use the likely cryptographic operation or generic value evidence.',
    'metadata/lang/source/literal/string/term/token-shape':
        'Use the evidenced encoding, padding, or credential subject.',
    'metadata/lang/source/literal/string/term/unicode-text':
        'Use Unicode processing, concatenation, or neutral text shape.',
    'metadata/lang/source/literal/string/term/transfer/http-exchange':
        'Use Git operations or the specific encoded value.',
    'metadata/lang/source/literal/string/term/transfer':
        'Use the specific transfer behavior or objective.',
    'metadata/lang/source/literal/string/term/operation-cooccurrence':
        'Use the supported operation, objective, or neutral text subject.',
    'metadata/lang/source/literal/string/term/field-presence':
        'Use the evidenced operation, objective, or field subject.',
    'metadata/lang/source/literal/string/term/syntax-tree':
        'Use source measurements, array representation, or dynamic execution.',
    'metadata/lang/source/literal/string/term/token-population':
        'Use the specific text distribution, subject, or behavior.',
    'metadata/lang/source/literal/string/term/com/shortcut':
        'Use shortcut configuration, generic method behavior, or COM interface evidence.',
    'metadata/lang/source/literal/string/term/co-occurrence/instruction':
        'Use the evidenced buffer, arithmetic, bitwise, or instruction observation.',
    'metadata/lang/source/literal/string/term/co-occurrence/bitwise':
        'Use the specific bitwise operation and its data flow.',
    'metadata/lang/source/literal/string/term/host-information':
        'Use the observed host, build, or execution subject.',
    'metadata/lang/source/literal/string/term/structured':
        'Use the specific structured observation or behavior.',
    'metadata/lang/source/literal/string/term/encoding/composition':
        'Use the encoded carrier or specific documentation and vocabulary evidence.',
    'metadata/lang/source/literal/string/term/encoding/compression':
        'Use compression behavior, destination paths, or literal evidence.',
    'metadata/lang/source/literal/string/term/installer/msi/properties':
        'Use installer launch, maintenance, product, or package evidence.',
    'metadata/lang/source/literal/string/term/installer/msi/layout':
        'Use installer layout or the identified packaging product.',
    'metadata/lang/source/literal/string/term/installer/msi/libraries':
        'Use the named library or package string evidence.',
    'metadata/lang/source/literal/string/term/process/injection':
        'Use injection behavior, type syntax, or neutral text fragments.',
    'metadata/lang/source/literal/string/term/process/launch':
        'Use process arguments or executable path evidence.',
    'metadata/lang/source/literal/string/term/script/timing':
        'Use the evidenced timing or string-obfuscation behavior.',
    'metadata/lang/source/literal/string/term/tunnel':
        'Use the specific tunnel, forwarding, named tool, or persistence behavior.',
    'metadata/lang/source/literal/string/term/pe-loader-context/php-endpoint':
        'Use the observed HTTP client or supported execution behavior.',
    'metadata/lang/source/literal/string/term/tunnel/setup':
        'Use named tunnel tools, forwarding, or service persistence evidence.',
    'metadata/lang/source/literal/string/term/tunnel/implementation':
        'Use the specific tunnel, forwarding, proxy, or named library evidence.',
    'metadata/lang/source/literal/string/term/tunnel/reference':
        'Use named tunnel tools or the observed forwarding behavior.',
    'metadata/lang/source/literal/string/term/tunnel/provider':
        'Use named providers or the specific authentication and endpoint behavior.',
    'metadata/lang/source/literal/string/term/network-context':
        'Use the evidenced communication, process, execution, or named subject.',
    'metadata/lang/source/literal/string/term/malware-reference':
        'Use the named malware family or a neutral description of generic evidence.',
    'metadata/lang/source/literal/string/term/blockchain':
        'Use the evidenced blockchain operation, protocol, named service, or supported objective.',
    'metadata/lang/source/literal/string/term/embedded-binary':
        'Use the evidenced binary structure, embedded payload, named product, or supported objective.',
    'metadata/lang/source/literal/string/term/credential-terms':
        'Use the evidenced credential source, operation, vocabulary, named product, or supported objective.',
    'metadata/lang/source/literal/string/term/path-reference':
        'Use the evidenced filesystem or URL subject, operation, named product, or supported objective.',
    'metadata/lang/source/literal/string/term/markup':
        'Use the evidenced document format, markup operation, named product, or supported objective.',
    'metadata/lang/source/literal/string/term/encoding':
        'Use the evidenced codec, operation, format, literal, or supported objective.',
    'metadata/lang/source/literal/string/term/browser':
        'Use the evidenced browser operation, collection, exfiltration, or named application subject.',
    'metadata/lang/source/literal/string/term/browser/state':
        'Use the evidenced browser storage, cookie access, exfiltration, or named application subject.',
    'metadata/lang/source/literal/string/term/network-context/storage':
        'Use the storage URL, web-storage write, or file-sync behavior.',
    'metadata/lang/source/literal/string/term/network-context/dns':
        'Use DNS query behavior or the supported control, execution, or exfiltration objective.',
    'metadata/lang/source/literal/string/term/network-context/code-forge':
        'Use named services or the observed URL and release reference.',
    'metadata/lang/source/literal/string/term/network-context/credential':
        'Use the evidenced credential access, collection, or cloud operation.',
    'metadata/lang/source/literal/string/term/network-context/native':
        'Use the evidenced network request or binary observation.',
    'metadata/lang/source/literal/string/term/network-context/cdn':
        'Use named providers or package asset evidence.',
    'metadata/lang/source/literal/string/term/installer/machine-learning':
        'Use observed vocabulary, named libraries, or Python execution behavior.',
    'metadata/lang/source/literal/string/term/installer/configuration':
        'Use installer hooks, install behavior, or the evidenced packing.',
    'metadata/lang/source/literal/string/term/installer/product/catalog':
        'Use metadata/installer/product for the reviewed installer-product selector.',
    'metadata/lang/source/literal/string/term/installer/properties':
        'Use named installer evidence or the observed privilege behavior.',
    'metadata/lang/source/literal/string/term/installer/bundle':
        'Use the named packaging tool or evidenced installer behavior.',
    'metadata/lang/source/literal/string/term/installer/structure':
        'Use the evidenced packaging tool, configuration, file, or resource subject.',
    'metadata/lang/source/literal/string/term/installer/product/archive':
        'Use the named self-extractor, extraction behavior, or evidenced archive subject.',
    'metadata/lang/source/literal/string/term/installer/product':
        'Use the named product or evidenced installation, packaging, or extraction behavior.',
    'metadata/lang/source/literal/string/term/network-context/encoded':
        'Use the evidenced encoding, communication, or payload subject.',
    'metadata/lang/source/literal/string/term/network-context/activity':
        'Use the evidenced communication, process, collection, or execution subject.',
    'metadata/lang/source/literal/string/term/network-context/endpoint':
        'Use the evidenced URL, header, service, communication, or objective subject.',
    'metadata/lang/source/literal/string/term/network-context/host':
        'Use the evidenced communication, host discovery, exfiltration, or execution subject.',
    'metadata/lang/source/literal/string/term/network-context/process':
        'Use the evidenced communication, process, execution, exfiltration, or named tool subject.',
    'metadata/lang/source/literal/string/term/installer/lifecycle':
        'Use the evidenced installation, execution, persistence, or product subject.',
    'metadata/lang/source/literal/string/term/installer/plugin':
        'Use installer recognition, named DLL evidence, or the supported packing and execution objective.',
    'metadata/lang/source/literal/string/term/installer/resource':
        'Use the evidenced packing, resource extraction, or file entropy.',
    'metadata/lang/source/literal/string/term/installer/branding':
        'Use the evidenced obfuscation or named product.',
    'metadata/lang/source/literal/string/term/installer/encoding':
        'Use the evidenced encoding or script behavior.',
    'metadata/lang/source/literal/string/term/installer':
        'Use the evidenced installation, behavior, objective, product, or property.',
    'metadata/lang/source/literal/string/term/shortcut/construction':
        'Use shortcut creation, command paths, or the evidenced download behavior.',
    'metadata/lang/source/literal/string/term/shortcut/encoding':
        'Use the evidenced decoding, decompression, encoded content, or marker subject.',
    'metadata/lang/source/literal/string/term/shortcut/extension':
        'Use the evidenced argument, target path, or extension masquerade.',
    'metadata/lang/source/literal/string/term/shortcut/path':
        'Use the evidenced executable, path, network share, or masquerade subject.',
    'metadata/lang/source/literal/string/term/shortcut/script-and-command':
        'Use the evidenced interpreter, process, file, network, or execution subject.',
    'metadata/lang/source/literal/string/term/shortcut/options':
        'Use the specific command option, interpreter, or error-suppression behavior.',
    'metadata/lang/source/literal/string/term/shortcut/com-automation':
        'Use the specific COM automation, HTTP, or stream behavior.',
    'metadata/lang/source/literal/string/term/shortcut':
        'Classify shortcut evidence by its observed behavior, objective, or property.',
    'metadata/lang/source/literal/string/term/binary-strings':
        'Use the observed text subject, behavior, or named product.',
    'metadata/lang/source/literal/string/term/text-distribution':
        'Use text distributions, line shape, padding, entropy, or behavior.',
    'metadata/lang/source/literal/string/term/function-population':
        'Use function measurements, declaration names, or the supported behavior.',
    'metadata/lang/source/literal/string/term/identifier-population':
        'Use identifier naming, declarations, or the supported behavior.',
    'metadata/lang/source/literal/string/term/archive':
        'Use archive structure, operations, or the supported objective.',
    'metadata/lang/source/literal/string/term/test-indications':
        'Use the specific test, fixture, or path evidence.',
    'metadata/lang/source/literal/string/term/source-indications':
        'Use the specific source subject, behavior, or objective.',
    'metadata/lang/source/literal/string/term/overlay':
        'Use overlay structure, payload evidence, packing, or the supported objective.',
    'metadata/lang/source/literal/string/term/library/runtime':
        'Use the evidenced interpreter, linker, plugin, or named product.',
    'metadata/lang/source/literal/string/term/library':
        'Use the evidenced behavior, library reference, or named product.',
    'metadata/lang/source/literal/string/term/lexical/managed-method-names':
        'Use the behavior suggested by the method name.',
    'metadata/lang/source/literal/string/term/relay-implementation':
        'Use the evidenced function name or relay behavior.',
    'metadata/lang/source/literal/string/term/user-agent':
        'Use the evidenced download or HTTP behavior.',
    'metadata/lang/source/literal/string/term/visibility':
        'Use the specific literal or visibility behavior.',
    'metadata/lang/source/literal/string/term/package-provenance':
        'Use the evidenced supply-chain objective or actual provenance.',
    'metadata/lang/source/literal/string/term/mobile-collection':
        'Use the specific mobile input or communication behavior.',
    'metadata/lang/source/literal/string/term/prompt-example':
        'Use the specific dialog or prompt evidence.',
    'metadata/lang/source/literal/string/term/transfer/http-upload/reference':
        'Use file-upload guidance and its supported behavior.',
    'metadata/lang/source/literal/string/term/transfer/http-upload/command':
        'Use the supported upload behavior or named service.',
    'metadata/lang/source/literal/string/term/transfer/cloud':
        'Use the named cloud product or the supported transfer objective.',
    'metadata/lang/source/literal/string/term/staging':
        'Use the supported execution, collection, process or path subject.',
    'metadata/lang/source/literal/string/term/transfer/upload-api':
        'Use HTTP request or upload behavior and distinguish symbol references from calls.',
    'metadata/lang/source/literal/string/term/memory/fiber':
        'Use fiber behavior and distinguish memory co-occurrence from a bound callback.',
    'metadata/lang/source/literal/string/term/executable-config':
        'Use process configuration, temporary-path, or specific supported behavior.',
    'metadata/lang/source/literal/string/term/open-handler':
        'Use OS handler dispatch or the specific supported process operation.',
    'metadata/lang/source/literal/string/term/locale':
        'Use locale processing, country-selection or UI localization evidence.',
    'metadata/lang/source/literal/string/term/screen-capture':
        'Use capture or monitoring behavior, or the named library.',
    'metadata/lang/source/literal/string/term/screen-capture/references':
        'Use capture, display, UI or named-library evidence.',
    'metadata/lang/source/literal/string/term/screen-capture/cooccurrence':
        'Use screenshot behavior, monitoring or multi-source collection.',
    'metadata/lang/source/literal/string/term/process/network':
        'Use staged execution, scheduling or the observed process operation.',
    'metadata/lang/source/literal/string/term/process/stdio':
        'Use process standard-I/O operations or interpreter-input behavior.',
    'metadata/lang/source/literal/string/term/process/termination':
        'Use process termination behavior or the likely collection or evasion objective.',
    'metadata/lang/source/literal/string/term/payload-building':
        'Use source-generation behavior for payload-building clues.',
    'metadata/lang/source/literal/string/term/payment-request':
        'Use payment-related HTTP and form behavior.',
    'metadata/lang/source/literal/string/term/media-projection':
        'Use Android display projection and virtual-display behavior.',
    'metadata/lang/source/literal/string/term/gpu-api':
        'Use GPU management behavior or NVIDIA library identity.',
    'metadata/lang/source/literal/string/term/android-native':
        'Use Android native staging or DEX loader behavior.',
    'metadata/lang/source/literal/string/term/socks-protocol':
        'Use SOCKS protocol, server, relay or reverse-proxy behavior.',
    'metadata/lang/source/literal/string/term/automation-management':
        'Use the named application or the supported automation behavior.',
    'metadata/lang/source/literal/string/term/cron':
        'Use the supported cron operation or persistence objective.',
    'metadata/lang/source/literal/string/term/encoding/serialization':
        'Use the supported parsing or serialization behavior.',
    'metadata/lang/source/literal/string/term/file-operation/write-api':
        'Use the supported filesystem read or write behavior.',
    'micro-behaviors/fs/read/file/full':
        'Use file content reads; not every observation establishes a complete read.',
    'metadata/lang/source/literal/string/term/file-operation/deletion':
        'Use the supported filesystem deletion behavior.',
    'metadata/lang/source/literal/string/term/file-operation/read':
        'Use the supported filesystem read or enumeration behavior.',
    'metadata/lang/source/literal/string/term/registry/messaging':
        'Use the registry software target or supported collection behavior.',
    'metadata/lang/source/literal/string/term/registry/execution':
        'Use the supported process-hijack or impact objective.',
    'metadata/lang/source/literal/string/term/registry/configuration':
        'Use the supported session-manager, service or policy behavior.',
    'metadata/lang/source/literal/string/term/registry/association':
        'Use registry association operations or the supported bypass objective.',
    'metadata/lang/source/literal/string/term/agent/management':
        'Use the likely agent operation or supported supply-chain objective.',
    'metadata/lang/source/literal/string/term/randomness':
        'Use random generation or the supported timing behavior.',
    'metadata/lang/source/literal/string/term/xor':
        'Use the supported XOR operation.',
    'metadata/lang/source/literal/string/term/editor':
        'Use the named editor library or the likely interpreter behavior.',
    'metadata/lang/source/literal/string/term/timezone':
        'Use locale timezone metadata or the supported behavior.',
    'metadata/lang/source/literal/string/term/smb-protocol':
        'Use SMB communication behavior and protocol components.',
    'metadata/lang/source/literal/string/term/shell-token':
        'Use shell interpreter evidence.',
    'metadata/lang/source/literal/string/term/data-dispatch':
        'Use the likely evaluation, callback or dispatch behavior.',
    'metadata/lang/source/literal/string/term/data-retrieval':
        'Use the likely retrieval, decoding or staging behavior.',
    'metadata/lang/source/literal/string/term/alphabet':
        'Use character-set alphabet metadata or the supported operation.',
    'metadata/lang/source/literal/string/term/user-input':
        'Use input monitoring or the supported collection objective.',
    'metadata/lang/source/literal/string/term/console-api':
        'Use console input or output behavior.',
    'metadata/lang/source/literal/string/term/secret-storage':
        'Use the supported credential-access objective.',
    'metadata/lang/source/literal/string/term/windows-input-capture':
        'Use the supported multi-source collection objective.',
    'metadata/lang/source/literal/string/term/clipboard-process':
        'Use the clipboard monitoring behavior.',
    'metadata/lang/source/literal/string/term/office-addin':
        'Use the likely plugin execution trigger.',
    'metadata/lang/source/literal/string/term/industrial-control':
        'Use industrial vocabulary or the supported behavior.',
    'metadata/lang/source/literal/string/term/http-response':
        'Use the likely remote-command behavior or objective.',
    'metadata/lang/source/literal/string/term/download-execution':
        'Use the likely acquisition, execution, package trigger or Git operation.',
    'metadata/lang/source/literal/string/term/installer/layout':
        'Use installer metadata by subject or the supported behavior.',
    'metadata/build/toolchain':
        'Use the compiler, build configuration, tool name or observed operation.',
    'micro-behaviors/os/env/enumeration':
        'Use environment enumeration.',
    'micro-behaviors/os/env/dump':
        'Use environment enumeration or the supported collection objective.',
    'micro-behaviors/os/env/modify':
        'Use environment writes.',
    'micro-behaviors/os/env/check':
        'Use environment tests.',
    'micro-behaviors/os/env/gate':
        'Use environment tests or supported conditional behavior.',
    'micro-behaviors/os/env/user-paths':
        'Use environment paths or the observed path subject.',
    'micro-behaviors/os/env/secret-name':
        'Use os/env/secret/<service> (keyword for unattributed names, selection for credential filters).',
    'micro-behaviors/os/env/ci-credentials':
        'Use os/env/secret/ci for CI-issued secrets; service tokens go to their secret/<service>.',
    'micro-behaviors/os/env/ai-provider':
        'Use os/env/secret/ai-provider for keys, os/env/config/ai-provider for settings.',
    'micro-behaviors/os/env/cloud':
        'Use os/env/secret/cloud, or os/env/config/container for container settings.',
    'micro-behaviors/os/env/vcs':
        'Use os/env/secret/vcs.',
    'micro-behaviors/os/env/package-manager':
        'Use os/env/secret/registry for credentials, os/env/config/package-manager for settings.',
    'micro-behaviors/os/env/service-api':
        'Use os/env/secret/service-api.',
    'micro-behaviors/os/env/database':
        'Use os/env/secret/database for credentials, os/env/config/database for connection settings.',
    'micro-behaviors/os/env/ssh':
        'Use os/env/secret/ssh for keys and agents, os/env/system-info for session variables.',
    'micro-behaviors/os/env/provider':
        'Use os/env/config/<service> by the configured software.',
    'micro-behaviors/os/env/platform':
        'Use os/env/system-info or os/env/runtime.',
    'micro-behaviors/os/env/editor':
        'Use os/env/config/application.',
    'micro-behaviors/os/env/reference':
        'Use the variable meaning, else os/env/read.',
    'micro-behaviors/os/env/report':
        'Use os/env/enumerate/output.',
    'micro-behaviors/os/env/pipeline':
        'Use os/env/enumerate/output, or os/env/secret/selection for credential filters.',
    'micro-behaviors/os/env/procfs':
        'Use os/env/enumerate/process.',
    'micro-behaviors/os/env/block':
        'Use os/env/enumerate/block.',
    'micro-behaviors/os/env/read/collection':
        'Use os/env/enumerate/copy.',
    'micro-behaviors/os/env/read/named':
        'Use the variable meaning, else os/env/read.',
    'micro-behaviors/os/env/read/variable':
        'Use os/env/read.',
    'micro-behaviors/fs/path/secret-config':
        'Credentials are not config: use fs/path/credential/<service>; non-secret settings stay in fs/path/config/*.',
    'micro-behaviors/fs/path/token':
        'Use fs/path/credential/<service> by the service the token unlocks, else credential/generic-basename.',
    'micro-behaviors/fs/path/private-key':
        'Use fs/path/credential/private-key.',
    'micro-behaviors/fs/path/password-store':
        'Use fs/path/credential/password-store.',
    'micro-behaviors/fs/path/wallet':
        'Use fs/path/credential/wallet.',
    'micro-behaviors/fs/path/cookie':
        'Use fs/path/credential/cookie.',
    'micro-behaviors/fs/path/account-db':
        'Use fs/path/credential/account-db.',
    'micro-behaviors/fs/path/config/accounts':
        'Use fs/path/credential/account-db.',
    'micro-behaviors/fs/path/developer-credential':
        'Use fs/path/credential/collection for multi-store lists, else the service child.',
    'micro-behaviors/fs/path/filename-credential':
        'Use fs/path/credential/generic-basename, or the service child when the name is service-specific.',
    'micro-behaviors/fs/path/home/credential':
        'Use fs/path/credential/collection.',
    'micro-behaviors/fs/path/agent-auth':
        'Use fs/path/credential/ai-agent.',
    'micro-behaviors/fs/path/secret-store':
        'Use fs/path/credential/container for mounted secrets, else the store kind.',
    'micro-behaviors/fs/path/sensitive':
        'Use the resource kind: fs/path/credential/<child> or fs/path/challenge-flag.',
    'micro-behaviors/fs/path/config/credentials':
        'Use fs/path/credential/<service>.',
    'micro-behaviors/fs/path/config/ssh':
        'Use fs/path/credential/ssh, or credential/private-key for key material.',
    'micro-behaviors/fs/path/config/cloud':
        'Use fs/path/credential/cloud or fs/path/credential/container.',
    'micro-behaviors/os/service/driver':
        'Use kernel driver operations.',
    'micro-behaviors/dylib/library':
        'Use the library identity, capability, or observed symbol.',
    'micro-behaviors/ui/framework':
        'Use the framework identity or supported UI capability.',
    'objectives/collection/email-harvest':
        'Use email collection.',
    'objectives/credential-access/windows-registry':
        'Use registry credential access.',
    'objectives/lateral-movement/social-engineering/spam':
        'Use spam impact.',
    'objectives/lateral-movement/delivery':
        'Use the remote operation or supported objective.',
    'objectives/exfiltration/stealer/network-config':
        'Use system-information network theft.',
    'objectives/exfiltration/stealer/process-list':
        'Use system-information process theft.',
    'objectives/exfiltration/stealer/surveillance':
        'Classify by the stolen item or supported observation.',
    'objectives/exfiltration/stealer/phish':
        'Classify by the stolen item or acquisition behavior.',
    'objectives/supply-chain/install-hook':
        'Classify by supported execution or other objective.',
    'objectives/supply-chain/recon-exfil':
        'Classify discovery or export by supported result.',
    'objectives/supply-chain/credential-theft':
        'Classify credential acquisition or export by source.',
    'objectives/supply-chain/metadata-anomaly':
        'Classify package metadata, destructive behavior, or masquerade.',
    'objectives/anti-static/obfuscation/binary-metrics':
        'Use binary measurements or supported concealment.',
    'objectives/anti-static/obfuscation/code-metrics':
        'Use code measurements or supported concealment.',
    'objectives/anti-static/obfuscation/tools':
        'Use known tools or supported concealment.',
    'objectives/anti-static/obfuscation/multi-layer':
        'Use named concealment or representation observations.',
    'metadata/file/string':
        'Classify each string by its observed subject.',
    'metadata/file/literal':
        'Classify each literal by its type or observed subject.',
    'metadata/file/function':
        'Use function naming, declaration, population, or binary anatomy.',
    'metadata/file/arithmetic':
        'Use arithmetic operations or measured syntax properties.',
    'metadata/hardening/missing':
        'Use the mitigation subject or verified linking facts.',
    'metadata/binary/installer':
        'Use installer identity or the supported binary property.',
    'metadata/binary/framework':
        'Use framework identity or the supported capability.',
    'metadata/binary/vendor':
        'Use vendor observations or verified signatures.',
    'metadata/binary/signing':
        'Use signing or verified signature subjects.',
    'metadata/binary/license':
        'Use license observations by subject.',
    'metadata/binary/toolchain':
        'Use known toolchain or compiler observations.',
    'objectives/credential-access/theft/authentication':
        'Classify authentication evidence by credential source, acquisition, or supporting observation.',
    'metadata/file/encoded':
        'Use file encoding observations.',
    'metadata/lang/encoded':
        'Use language encoding observations.',
    'micro-behaviors/data/db/sql':
        'Classify database operations or SQL syntax by their subject.',
    'objectives/exfiltration/serialization':
        'Use credential export or data serialization by supported behavior.',
    'micro-behaviors/os/network':
        'Classify network operations under network or communications.',
    'micro-behaviors/communications/ipc/irc':
        'Classify IRC operations under communications/irc.',
    'micro-behaviors/crypto/library':
        'Classify by crypto operation, primitive, provider, or observed name.',
    'micro-behaviors/crypto/native':
        'Use crypto provider or the supported operation.',
    'micro-behaviors/crypto/asymmetric/key':
        'Use crypto key operations or representation.',
    'micro-behaviors/crypto/asymmetric/ecdh':
        'Use crypto key exchange.',
    'micro-behaviors/data/source':
        'Classify source syntax, control flow, or metaprogramming by subject.',
    'micro-behaviors/data/encoded':
        'Use encoding observations or decoding operations.',
    'micro-behaviors/fs/shell-ops':
        'Use the supported file operation, UI, or shell namespace.',
    'micro-behaviors/fs/traversal':
        'Use directory traversal or the evidenced filesystem operation.',
    'micro-behaviors/fs/directory/mkdir':
        'Use directory creation.',
    'micro-behaviors/mem/decompress':
        'Use data decompression by algorithm.',
    'micro-behaviors/process/threading':
        'Use thread, synchronization, work, or IPC operations.',
    'micro-behaviors/process/fork':
        'Use process creation by fork.',
    'micro-behaviors/process/user':
        'Use process identity or user administration.',
    'micro-behaviors/process/interpreter/reflection':
        'Use metaprogramming reflection.',
    'micro-behaviors/process/script':
        'Use the observed interpreter or execution mechanism.',
    'micro-behaviors/os/registry/manipulate':
        'Classify registry operations or their supported objective.',
    'objectives/command-and-control/dropper':
        'Classify payload execution, staging, or communication by outcome.',
    'objectives/exfiltration/sensitive-data':
        'Classify collection, credential acquisition, or export by evidence.',
    'metadata/lang/source/literal/value':
        'Classify literals by type, subject, or known identity.',
    'metadata/file/data-blob':
        'Classify the observed binary or text property.',
    'metadata/file/policy':
        'Classify policy evidence by subject.',
    'metadata/package/tooling':
        'Classify build, package, or known-tool evidence.',
    'well-known/malware/supply-chain':
        'Classify known malware by its defining role.',
}
REFERENCE = re.compile(r"^\s*(?:-\s*)?id:\s*['\"]?([^\s'\"#]+)")


def violations(root):
    for retired, guidance in RETIRED.items():
        branch = root / retired
        if branch.is_dir() and any(p.is_file() and p.suffix in ('.yaml', '.yml') for p in branch.rglob('*')):
            yield f'{retired}: retired taxonomy branch; {guidance}'
    for tier in ('metadata', 'micro-behaviors', 'objectives', 'well-known'):
        base = root / tier
        if not base.is_dir():
            continue
        for path in base.rglob('*'):
            if not path.is_file() or path.suffix not in ('.yaml', '.yml'):
                continue
            for number, line in enumerate(path.read_text().splitlines(), 1):
                match = REFERENCE.match(line)
                if not match:
                    continue
                reference = match.group(1).split('::', 1)[0].rstrip('/')
                for retired in RETIRED:
                    if reference == retired or reference.startswith(retired + '/'):
                        yield f'{path.relative_to(root)}:{number}: retired taxonomy reference {match.group(1)}'
                        break


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--traits-dir', type=Path, default=Path(__file__).resolve().parents[2])
    args = parser.parse_args()
    errors = list(violations(args.traits_dir))
    if errors:
        print('\n'.join(errors))
        raise SystemExit(1)
    count = len(RETIRED)
    branch = 'branch' if count == 1 else 'branches'
    print(f'Legacy taxonomy: {count} retired {branch} and live references absent.')


if __name__ == '__main__':
    main()
