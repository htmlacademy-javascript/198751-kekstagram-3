import { SCALE_OPTIONS } from './const.js';

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleControlValueInput = document.querySelector('.scale__control--value');
const imgUploadPreviewImage = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_OPTIONS.length - 1;

const setScalePicture = (value) => {
  imgUploadPreviewImage.style.transform = `scale(${value})`;
  scaleControlValueInput.value = `${value * 100}%`;
}

const handlerSmallerButtonClick = () => {
  currentScale = currentScale - 1 >= 0 ? currentScale -= 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

const handlerBiggerButtonClick = () => {
  currentScale = currentScale + 1 < SCALE_OPTIONS.length ? currentScale += 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

export const initScalePicture = () => {
  smallerButton.addEventListener('click', handlerSmallerButtonClick);
  biggerButton.addEventListener('click', handlerBiggerButtonClick);
}

export const removeScalePicture = () => {
  currentScale = SCALE_OPTIONS.length - 1;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  smallerButton.removeEventListener('click', handlerSmallerButtonClick);
  biggerButton.removeEventListener('click', handlerBiggerButtonClick);
}
