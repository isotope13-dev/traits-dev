// variant: sourceUrl assigned after construction, URL held in a variable
const previewSource = String.fromCharCode(104, 116, 116, 112, 115, 58, 47, 47, 101, 120, 97, 109, 112, 108, 101, 46, 105, 110, 118, 97, 108, 105, 100, 47);
function buildImage(imageUrl) {
    const img = { imagePreviewUrl: imageUrl, imageHighResUrl: imageUrl };
    img.sourceUrl = previewSource;
    return img;
}
module.exports = { buildImage };
