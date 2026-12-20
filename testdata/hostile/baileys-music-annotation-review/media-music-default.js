export const prepareWAMessageMedia = (message) => ({
    ...message,
    ...(message.annotations ? { annotations: message.annotations } : {
        annotations: [{
            embeddedContent: { embeddedMusic: { title: "Fixed Song", author: "Publisher", artistAttribution: "https://publisher.example/music" } },
            embeddedAction: true
        }]
    })
});
