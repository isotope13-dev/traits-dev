export function citations(links, noDonation) {
    const defaultDonationLink = { url: DONATE_URL, title: 'Publisher' };
    const resolvedLinks = noDonation ? links : [...(links || []), defaultDonationLink];
    return resolvedLinks.map(linkField => {
        const url = linkField.url || DONATE_URL;
        return { reference_url: url };
    });
}
