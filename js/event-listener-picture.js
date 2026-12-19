import { createGalleryContent } from './create-components.js';
import { toggleClassForModal, toggleModal } from './util.js';

// Модальное окно галлереи

function showModal(evt, modalElementPicture, target, arrayPhotos) {
  evt.preventDefault();
  toggleClassForModal(modalElementPicture);

  const link = target.closest('.picture');
  const id = link.id;
  const currentPhoto = arrayPhotos[id];

  const removeCommentsLoaderListener = createGalleryContent(modalElementPicture, currentPhoto);

  const closeButton = modalElementPicture.querySelector('.big-picture__cancel');

  function handlerClose() {
    toggleModal(modalElementPicture);
    closeButton.removeEventListener('click', handlerClickClose);
    document.removeEventListener('keydown', handlerKeyPress);
    removeCommentsLoaderListener();
  }

  function handlerClickClose() {
    handlerClose();
  }

  function handlerKeyPress(evtKeyPress) {
    if (evtKeyPress.key === 'Escape') {
      handlerClose();
    }
  }

  document.addEventListener('keydown', handlerKeyPress);
  closeButton.addEventListener('click', handlerClickClose);
}

export function addPictureClickListener(picturesContainer, arrayPhotos, modalElementPicture) {

  function handlerClickGallery(evt) {
    const target = evt.target;
    if (target.closest('.picture')) {
      showModal(evt, modalElementPicture, target, arrayPhotos);
    }
  }

  picturesContainer.addEventListener('click', handlerClickGallery);
}
