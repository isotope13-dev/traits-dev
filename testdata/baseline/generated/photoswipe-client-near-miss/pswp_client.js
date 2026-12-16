import PhotoSwipeLightbox from './photoswipe-lightbox.esm.min.js';
import PhotoSwipe from './photoswipe.esm.min.js';
const lightbox = new PhotoSwipeLightbox({
  gallery: '#post',
  children: 'a.gallery-item',
  pswpModule: PhotoSwipe,
});
lightbox.init();
