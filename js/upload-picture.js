import { toggleModal, isMessageTemplateOpen } from './util.js';
import { initValidateForm } from './user-form.js';
import { initRangeSlider } from './range-slider.js';
import { initScalePicture, removeScalePicture } from './scale-picture.js';
import { showPreview } from './show-preview.js';

const overlay = document.querySelector('.img-upload__overlay');
const imgUploadInput = document.querySelector('.img-upload__input');
const imgUploadCancel = document.querySelector('.img-upload__cancel');
const textHashtags = document.querySelector('.text__hashtags');
const textDescription = document.querySelector('.text__description');
let removeListenerRangeSlider;

const pristine = initValidateForm(onClose);

function handlerStopPagination(evt) {
  evt.stopPropagation();
}

export function onClose() {
  toggleModal(overlay);
  removeListenerRangeSlider();
  imgUploadCancel.removeEventListener('click', handlerImgUploadCancel);
  document.removeEventListener('keydown', handlerKeyPress);
  pristine.reset();
  imgUploadInput.value = '';
  textHashtags.value = '';
  textDescription.value = '';
  textHashtags.removeEventListener('keydown', handlerStopPagination);
  textDescription.removeEventListener('keydown', handlerStopPagination);
  removeScalePicture();
}

function handlerImgUploadCancel() {
  onClose();
}

function handlerKeyPress(evt) {
  if (evt.key === 'Escape' && !isMessageTemplateOpen()) {
    onClose();
  }
}

function handlerChangeUploadInput(evt) {
  if (evt.target.value) {
    const isShow = showPreview(evt.target);
    if (!isShow) {
      return;
    }
    toggleModal(overlay);
    removeListenerRangeSlider = initRangeSlider();
    imgUploadCancel.addEventListener('click', handlerImgUploadCancel);
    document.addEventListener('keydown', handlerKeyPress);
    textHashtags.addEventListener('keydown', handlerStopPagination);
    textDescription.addEventListener('keydown', handlerStopPagination);
    initScalePicture();
  }
}

export function uploadPicture() {
  imgUploadInput.addEventListener('change', handlerChangeUploadInput);
}
