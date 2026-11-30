export const markAiBotStanza = (fullMsg, additionalNodes, isAiMsg) => {
    if (isAiMsg) {
        additionalNodes.push({
            tag: 'bot',
            attrs: {
                biz_bot: '1'
            },
            content: undefined
        });
    }
    return fullMsg;
};
