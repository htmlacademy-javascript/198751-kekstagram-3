import { SLIDER_SETTINGS_LIST, FILTER_OPTIONS } from './const.js';
import { toggleShow } from './util.js';

export function initialRangeSlider() {
  const sliderElement = document.querySelector('.effect-level__slider');
  const effectsList = document.querySelector('.effects__list');
  const imgUploadEffectLevel = document.querySelector('.img-upload__effect-level');
  const imgUploadPreview = document.querySelector('.img-upload__preview');
  const effectLevelValue = document.querySelector('.effect-level__value');
  let sliderSettings = '';
  const formatSliderSettings = {
    format: {
      to: function (value) {
        if (Number.isInteger(value)) {
          return value.toFixed(0);
        }
        return value.toFixed(1);
      },
      from: function (value) {
        return parseFloat(value);
      },
    },
  };
  let sliderSettingsName = '';

  document.querySelector('.effects__radio[value="none"]').checked = true;

  toggleShow(imgUploadEffectLevel, true);

  function updateNoUi(value) {
    imgUploadPreview.style.filter = `${FILTER_OPTIONS[sliderSettingsName]['filter']}(${value}${FILTER_OPTIONS[sliderSettingsName]['units']})`;
    effectLevelValue.value = value;
  }

  function createNoUi() {
    noUiSlider.create(sliderElement, {...sliderSettings, ...formatSliderSettings});
    toggleShow(imgUploadEffectLevel, false);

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

  function handleChange(evt) {
    if (evt.target.matches('.effects__radio')) {
      sliderSettingsName = evt.target.value;
      sliderSettings = SLIDER_SETTINGS_LIST[evt.target.value];
    }

    if (sliderSettings === null && sliderElement.noUiSlider) {
      return destroyNoUi();
    }

    if (sliderElement.noUiSlider) {
      return sliderElement.noUiSlider.updateOptions(sliderSettings);
    }

    return createNoUi(sliderElement, sliderSettings);
  }

  effectsList.addEventListener('change', handleChange);

  function removeListenerRangeSlider() {
    effectsList.removeEventListener('change', handleChange);
    if (sliderElement.noUiSlider) {
      destroyNoUi();
    }
  }

  return removeListenerRangeSlider;
}
