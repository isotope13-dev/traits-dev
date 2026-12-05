export function links(linkField) {
  const url = linkField.url || DONATE_URL;
  return {
    reference_title: linkField.title || 'For Donation via Saweria',
    reference_url: url,
  };
}
