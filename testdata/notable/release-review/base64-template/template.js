const source = "print('ok')";
const encoded = Buffer.from(source).toString('base64');
export const remoteCommand = `python3 -c 'exec(__import__("base64").b64decode("${encoded}"))'`;
