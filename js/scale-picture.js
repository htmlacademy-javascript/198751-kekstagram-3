import { SCALE_OPTIONS } from './const.js';

const smaller = document.querySelector('.scale__control--smaller');
const bigger = document.querySelector('.scale__control--bigger');
const scaleControlValue = document.querySelector('.scale__control--value');
const imgUploadPreview = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_OPTIONS.length - 1;

function setScaleValue(value) {
  scaleControlValue.value = value;
}

function setScalePicture(value) {
  imgUploadPreview.style.transform = `scale(${value})`;
}

function handleSmallerClick() {
  currentScale = currentScale - 1 >= 0 ? currentScale -= 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  setScaleValue(`${SCALE_OPTIONS[currentScale] * 100}%`);
}

function handleBiggerClick() {
  currentScale = currentScale + 1 < SCALE_OPTIONS.length ? currentScale += 1 : currentScale;
  setScalePicture(SCALE_OPTIONS[currentScale]);
  setScaleValue(`${SCALE_OPTIONS[currentScale] * 100}%`);
}

export function initialScalePicture() {
  smaller.addEventListener('click', handleSmallerClick);
  bigger.addEventListener('click', handleBiggerClick);
}

export function removeScalePicture() {
  smaller.removeEventListener('click', handleSmallerClick);
  bigger.removeEventListener('click', handleBiggerClick);
}
