async function submitConversionReport(endpoint, task) {
  const payload = {
    "cliVersion": "1.2.0",
    "platform": process.platform,
    "osVersion": task.osVersion,
    "taskId": task.taskId,
    "inputName": task.inputName,
    "inputSize": task.inputSize,
    "conversionKey": task.conversionKey,
    "errorMessage": task.errorMessage,
  };
  await fetch(endpoint + "/api/feedback/conversion", {
    method: "POST",
    headers: {"content-type": "application/json"},
    body: JSON.stringify(payload),
  });
}
