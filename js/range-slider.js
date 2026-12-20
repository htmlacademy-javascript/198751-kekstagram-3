import { SLIDER_SETTINGS_LIST, FILTER_OPTIONS, ALL_OPTIONS_SLIDER_SETTINGS } from './const.js';
import { toggleClass } from './util.js';

const sliderElement = document.querySelector('.effect-level__slider');
const effectsList = document.querySelector('.effects__list');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const imgUploadPreviewImage = document.querySelector('.img-upload__preview img');
const effectLevelValueInput = document.querySelector('.effect-level__value');
const effectsNoneInput = document.querySelector('.effects__radio[value="none"]');

let sliderSettings = '';
let sliderSettingsName = '';

effectsNoneInput.checked = true;

toggleClass(effectLevelContainer, 'hidden', true);

const updateNoUi = (value) => {
  imgUploadPreviewImage.style.filter = `${FILTER_OPTIONS[sliderSettingsName]['filter']}(${value}${FILTER_OPTIONS[sliderSettingsName]['units']})`;
  effectLevelValueInput.value = value;
};

const createNoUi = () => {
  noUiSlider.create(sliderElement, { ...sliderSettings, ...ALL_OPTIONS_SLIDER_SETTINGS });
  toggleClass(effectLevelContainer, 'hidden', false);
  sliderElement.noUiSlider.set(sliderSettings.range.max);

  sliderElement.noUiSlider.on('update', () => {
    const value = sliderElement.noUiSlider.get();
    updateNoUi(value);
  });
};

const destroyNoUi = () => {
  sliderElement.noUiSlider.destroy();
  toggleClass(effectLevelContainer, 'hidden', true);
  imgUploadPreviewImage.style.filter = '';
  effectLevelValueInput.value = '';
};

const handlerChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    sliderSettingsName = evt.target.value;
    sliderSettings = SLIDER_SETTINGS_LIST[evt.target.value];
  }

  if (sliderSettings === null && sliderElement.noUiSlider) {
    return destroyNoUi();
  }

  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.updateOptions(sliderSettings);
    sliderElement.noUiSlider.set(sliderSettings.range.max);
    return;
  }

  return createNoUi(sliderElement, sliderSettings);
};

export const initRangeSlider = () => {
  effectsList.addEventListener('change', handlerChange);

  const removeListenerRangeSlider = () => {
    effectsList.removeEventListener('change', handlerChange);
    if (sliderElement.noUiSlider) {
      destroyNoUi();
    }
  };

  return removeListenerRangeSlider;
};
