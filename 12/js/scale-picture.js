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

function handleSmallerClick() {
  currentScale = currentScale - 1 >= 0 ? currentScale -= 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

function handleBiggerClick() {
  currentScale = currentScale + 1 < SCALE_OPTIONS.length ? currentScale += 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
}

export function initialScalePicture() {
  smaller.addEventListener('click', handleSmallerClick);
  bigger.addEventListener('click', handleBiggerClick);
}

export function removeScalePicture() {
  currentScale = SCALE_OPTIONS.length - 1;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  smaller.removeEventListener('click', handleSmallerClick);
  bigger.removeEventListener('click', handleBiggerClick);
}
