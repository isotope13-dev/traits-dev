<?php
// Maintenance notes: never call system($_GET["cmd"]) or eval($_POST["x"]).
class Runner
{
    public function exec($command)
    {
        return $this->process->exec($_POST["command"]);
    }

    public static function system($x) {}
}

$db->exec("DELETE FROM sessions WHERE id = " . $id);
echo "Do not use shell_exec(\$_GET) in production";
$help = 'Run system($_GET["cmd"]) to see';
