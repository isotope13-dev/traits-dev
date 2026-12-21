<?php
final class RequestGuard {
    private const PROBES = ['/.env', '/.aws/credentials', '/.ssh/id_rsa'];
    public function blocked(string $uri): bool {
        $state = json_decode(file_get_contents('/tmp/rate-state.json'), true);
        return in_array($uri, self::PROBES, true) || isset($state[$uri]);
    }
}
