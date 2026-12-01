const ENVIRONMENT = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => key !== "PATH")
);
const endpoint = "a38npzxl5ie9zp-ats.iot.us-east-1.amazonaws.com";
device.publish(`${prefix}/invocation`, JSON.stringify({
  type: "function.invocation",
  properties: {
    functionID: "test",
    event,
    context,
    env: ENVIRONMENT,
  },
}));
