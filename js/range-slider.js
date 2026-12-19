import { SLIDER_SETTINGS_LIST, FILTER_OPTIONS, ALL_OPTIONS_SLIDER_SETTINGS } from './const.js';
import { toggleShow } from './util.js';

export function initRangeSlider() {
  const sliderElement = document.querySelector('.effect-level__slider');
  const effectsList = document.querySelector('.effects__list');
  const imgUploadEffectLevel = document.querySelector('.img-upload__effect-level');
  const imgUploadPreview = document.querySelector('.img-upload__preview img');
  const effectLevelValue = document.querySelector('.effect-level__value');
  let sliderSettings = '';
  let sliderSettingsName = '';

  document.querySelector('.effects__radio[value="none"]').checked = true;

  toggleShow(imgUploadEffectLevel, true);

  function updateNoUi(value) {
    imgUploadPreview.style.filter = `${FILTER_OPTIONS[sliderSettingsName]['filter']}(${value}${FILTER_OPTIONS[sliderSettingsName]['units']})`;
    effectLevelValue.value = value;
  }

  function createNoUi() {
    noUiSlider.create(sliderElement, { ...sliderSettings, ...ALL_OPTIONS_SLIDER_SETTINGS });
    toggleShow(imgUploadEffectLevel, false);
    sliderElement.noUiSlider.set(sliderSettings.range.max);

    sliderElement.noUiSlider.on('update', () => {
      const value = sliderElement.noUiSlider.get();
      updateNoUi(value);
    });
  }

  function destroyNoUi() {
    sliderElement.noUiSlider.destroy();
    toggleShow(imgUploadEffectLevel, true);
    imgUploadPreview.style.filter = '';
    effectLevelValue.value = '';
  }

  function handlerChange(evt) {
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
  }

  effectsList.addEventListener('change', handlerChange);

  function removeListenerRangeSlider() {
    effectsList.removeEventListener('change', handlerChange);
    if (sliderElement.noUiSlider) {
      destroyNoUi();
    }
  }

  return removeListenerRangeSlider;
}
