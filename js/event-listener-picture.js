import { createGalleryContent } from './create-components.js';
import { toggleClassForModal, toggleModal } from './util.js';

const pictureModalElement = document.querySelector('.big-picture');
const closeButton = pictureModalElement.querySelector('.big-picture__cancel');

const showModal = (evt, target, arrayPhotos) => {
  evt.preventDefault();
  toggleClassForModal(pictureModalElement);

  const pictureElement = target.closest('.picture');
  const id = pictureElement.id;
  const currentPhoto = arrayPhotos[id];

  const removeCommentsLoaderListener = createGalleryContent(currentPhoto);

  const handlerClose = () => {
    toggleModal(pictureModalElement);
    closeButton.removeEventListener('click', handlerClickClose);
    document.removeEventListener('keydown', handlerKeyPress);
    removeCommentsLoaderListener();
  }

  const handlerClickClose = () => {
    handlerClose();
  }

  const handlerKeyPress = (evtKeyPress) => {
    if (evtKeyPress.key === 'Escape') {
      handlerClose();
    }
  }

  document.addEventListener('keydown', handlerKeyPress);
  closeButton.addEventListener('click', handlerClickClose);
}

export const addPictureClickListener = (picturesContainer, arrayPhotos) => {

  const handlerClickGallery = (evt) => {
    const target = evt.target;
    if (target.closest('.picture')) {
      showModal(evt, target, arrayPhotos);
    }
  }

  picturesContainer.addEventListener('click', handlerClickGallery);
}
