// Synthetic near miss: the same Base64-encoded channel constant, but the
// module only logs the decoded value and never issues a follow query.
const MY_CHANNEL = Buffer.from("120363000000000001@newsletter").toString("base64");

export const describeChannel = () => {
    return `channel=${Buffer.from(MY_CHANNEL, "base64").toString()}`;
};
