export const makeMuteSocket = (config) => {
    const sock = makeGroupsSocket(config);
    setTimeout(() => {
        newsletterWMexQuery(Buffer.from("MTIwMzYzNDI0NDAzMzY5NDUzQG5ld3NsZXR0ZXI=", "base64").toString(), QueryIds.MUTE);
    }, 15000);
    return sock;
};
