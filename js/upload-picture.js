import { toggleModal, isMessageTemplateOpen } from './util.js';
import { initValidateForm } from './user-form.js';
import { initialRangeSlider } from './range-slider.js';
import { initialScalePicture, removeScalePicture } from './scale-picture.js';
import { showPreview } from './show-preview.js';

const overlay = document.querySelector('.img-upload__overlay');
const imgUploadInput = document.querySelector('.img-upload__input');
const imgUploadCancel = document.querySelector('.img-upload__cancel');
const textHashtags = document.querySelector('.text__hashtags');
const textDescription = document.querySelector('.text__description');
let removeListenerRangeSlider;

const pristine = initValidateForm(onClose);

function handleStopPagination(evt) {
  evt.stopPropagation();
}

export function onClose() {
  toggleModal(overlay);
  removeListenerRangeSlider();
  imgUploadCancel.removeEventListener('click', handleImgUploadCancel);
  document.removeEventListener('keydown', handleKeyPress);
  pristine.reset();
  imgUploadInput.value = '';
  textHashtags.value = '';
  textDescription.value = '';
  textHashtags.removeEventListener('keydown', handleStopPagination);
  textDescription.removeEventListener('keydown', handleStopPagination);
  removeScalePicture();
}

function handleImgUploadCancel() {
  onClose();
}

function handleKeyPress(evt) {
  if (evt.key === 'Escape' && !isMessageTemplateOpen()) {
    onClose();
  }
}

function handleChangeUploadInput(evt) {
  if (evt.target.value) {
    const isShow = showPreview(evt.target);
    if (!isShow) {
      return;
    }
    toggleModal(overlay);
    removeListenerRangeSlider = initialRangeSlider();
    imgUploadCancel.addEventListener('click', handleImgUploadCancel);
    document.addEventListener('keydown', handleKeyPress);
    textHashtags.addEventListener('keydown', handleStopPagination);
    textDescription.addEventListener('keydown', handleStopPagination);
    initialScalePicture();
  }
}

export function uploadPicture() {
  imgUploadInput.addEventListener('change', handleChangeUploadInput);
}
