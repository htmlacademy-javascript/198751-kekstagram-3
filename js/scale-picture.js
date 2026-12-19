import { SCALE_OPTIONS } from './const.js';

const smaller = document.querySelector('.scale__control--smaller');
const bigger = document.querySelector('.scale__control--bigger');
const scaleControlValue = document.querySelector('.scale__control--value');
const imgUploadPreview = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_OPTIONS.length - 1;

function setScalePicture(value) {
  imgUploadPreview.style.transform = `scale(${value})`;
  scaleControlValue.value = `${value * 100}%`;
}

function handlerSmallerClick() {
  currentScale = currentScale - 1 >= 0 ? currentScale -= 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

function handlerBiggerClick() {
  currentScale = currentScale + 1 < SCALE_OPTIONS.length ? currentScale += 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

export function initScalePicture() {
  smaller.addEventListener('click', handlerSmallerClick);
  bigger.addEventListener('click', handlerBiggerClick);
}

export function removeScalePicture() {
  currentScale = SCALE_OPTIONS.length - 1;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  smaller.removeEventListener('click', handlerSmallerClick);
  bigger.removeEventListener('click', handlerBiggerClick);
}
