export const addImage = (imageUrl) => (Array.isArray(imageUrl) ? imageUrl : [imageUrl]).map(url => ({
    imagePreviewUrl: url,
    imageHighResUrl: url,
    sourceUrl: url ? url : 'https://example.com/source'
}));
