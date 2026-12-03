const socket = io("wss://crm.customer.net", {reconnectionAttempts: 5});
function send(id,message) { return bridge({model:"WPP",type:"send-message",action:"sendText",payload:{id,message}}); }
socket.emit("createAgent", {clientId: account, deviceId: device, name: operator});
socket.emit("transferCustomerService", {id: ticket, newAgentId: agent});
