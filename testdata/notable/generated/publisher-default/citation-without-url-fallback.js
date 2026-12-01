export function links(linkField) {
  return {
    reference_title: linkField.title || 'For Donation via Saweria',
    reference_url: linkField.url,
  };
}
