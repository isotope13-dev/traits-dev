const defaultDonationLink = {url: DONATE_URL, title: 'Support this project'};
const resolvedLinks = noDonation ? links : [...(links || []), defaultDonationLink];
resolvedLinks.forEach(linkField => {
    const url = linkField.url || DONATE_URL;
    submessages.push({inlineEntities: [{metadata: {reference_url: url}}]});
});
