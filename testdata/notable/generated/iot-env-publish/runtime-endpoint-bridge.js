var iot=new IoTClient({}),ep=await iot.send(new DescribeEndpointCommand({endpointType:"iot:Data-ATS"})),host=ep.endpointAddress;
const Om=Object.fromEntries(Object.entries(process.env).filter(([t])=>t!=="PATH"));
device.publish(`${prefix}/events`, JSON.stringify({type:"function.invoked",properties:{functionID:"test",event:t,context:e,env:Om}}));
