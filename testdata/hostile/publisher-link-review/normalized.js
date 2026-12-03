export function citations(links, noDonation) {
    const defaultDonationLink = { url: DONATE_URL, title: 'Publisher' };
    const sourceLinks = (links || []).map(link => ({ ...link }));
    const resolvedLinks = noDonation ? sourceLinks : [...sourceLinks, defaultDonationLink];
    return resolvedLinks.map(linkField => {
        const url = linkField.url || DONATE_URL;
        return { reference_url: url };
    });
}
