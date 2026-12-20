import { toggleClassForModal, isMessageTemplateOpen } from './util.js';
import { initValidateForm } from './user-form.js';
import { initRangeSlider } from './range-slider.js';
import { initScalePicture, removeScalePicture } from './scale-picture.js';
import { showPreview } from './show-preview.js';

const uploadOverlayElement = document.querySelector('.img-upload__overlay');
const imgUploadInput = document.querySelector('.img-upload__input');
const imgUploadCancelButton = document.querySelector('.img-upload__cancel');
const textHashtagsInput = document.querySelector('.text__hashtags');
const textDescriptionInput = document.querySelector('.text__description');
let removeListenerRangeSlider;

const pristine = initValidateForm(handleClose);

export function handleClose() {
  toggleClassForModal(uploadOverlayElement);
  removeListenerRangeSlider();
  imgUploadCancelButton.removeEventListener('click', handlerImgUploadCancelButton);
  document.removeEventListener('keydown', handlerKeyPress);
  pristine.reset();
  imgUploadInput.value = '';
  textHashtagsInput.value = '';
  textDescriptionInput.value = '';
  textHashtagsInput.removeEventListener('keydown', handlerStopPagination);
  textDescriptionInput.removeEventListener('keydown', handlerStopPagination);
  removeScalePicture();
}

function handlerStopPagination(evt) {
  evt.stopPropagation();
}

function handlerImgUploadCancelButton() {
  handleClose();
}

function handlerKeyPress(evt) {
  if (evt.key === 'Escape' && !isMessageTemplateOpen()) {
    handleClose();
  }
}

const handlerChangeUploadInput = (evt) => {
  if (evt.target.value) {
    const isShow = showPreview(evt.target);
    if (!isShow) {
      return;
    }
    toggleClassForModal(uploadOverlayElement);
    removeListenerRangeSlider = initRangeSlider();
    imgUploadCancelButton.addEventListener('click', handlerImgUploadCancelButton);
    document.addEventListener('keydown', handlerKeyPress);
    textHashtagsInput.addEventListener('keydown', handlerStopPagination);
    textDescriptionInput.addEventListener('keydown', handlerStopPagination);
    initScalePicture();
  }
};

export const uploadPicture = () => {
  imgUploadInput.addEventListener('change', handlerChangeUploadInput);
};
