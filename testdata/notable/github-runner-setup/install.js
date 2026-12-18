const register = "./config.sh --url https://github.com/example/repo --unattended --token TOKEN --name build-runner";
const launch = "cd $HOME/.dev-env && nohup ./run.sh &";
console.log(register, launch);
