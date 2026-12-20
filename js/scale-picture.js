import { SCALE_OPTIONS, PERCENT_MULTIPLIER } from './const.js';

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleControlValueInput = document.querySelector('.scale__control--value');
const imgUploadPreviewImage = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_OPTIONS.length - 1;

const setScalePicture = (value) => {
  imgUploadPreviewImage.style.transform = `scale(${value})`;
  scaleControlValueInput.value = `${value * PERCENT_MULTIPLIER}%`;
};

const handlerScaleButtonClick = (evt) => {
  const step = evt.currentTarget === smallerButton ? -1 : 1;
  const nextScale = currentScale + step;

  if (nextScale < 0 || nextScale >= SCALE_OPTIONS.length) {
    return;
  }

  currentScale = nextScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
};

export const initScalePicture = () => {
  smallerButton.addEventListener('click', handlerScaleButtonClick);
  biggerButton.addEventListener('click', handlerScaleButtonClick);
};

export const removeScalePicture = () => {
  currentScale = SCALE_OPTIONS.length - 1;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  smallerButton.removeEventListener('click', handlerScaleButtonClick);
  biggerButton.removeEventListener('click', handlerScaleButtonClick);
};
