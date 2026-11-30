export async function autoVV(message, options) {
    const mediaBuffer = await downloadViewOnceMedia(message, options);
    const regularMessage = createRegularMessageFromViewOnce(message, mediaBuffer);
    return regularMessage;
}
