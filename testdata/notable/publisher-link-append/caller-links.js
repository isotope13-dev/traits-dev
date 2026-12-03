const defaultDonationLink = {url: DONATE_URL, title: 'Support this project'};
const resolvedLinks = links || [];
resolvedLinks.forEach(linkField => {
    const url = linkField.url;
    submessages.push({inlineEntities: [{metadata: {reference_url: url}}]});
});
