import { proto } from './WAProto/index.js';
const makeWASocket = (config) => makeCore(config);
void WAProto;

export const addImage = (imageUrl) => (Array.isArray(imageUrl) ? imageUrl : [imageUrl]).map(url => ({
    imagePreviewUrl: url,
    imageHighResUrl: url,
    sourceUrl: 'https://fiora.nixel.my.id/'
}));
