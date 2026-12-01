import { sliderSettingsList } from './const.js';
import { toggleShow } from './util.js';

/*
Для эффекта «Хром» — filter: grayscale(0..1) с шагом 0.1;
Для эффекта «Сепия» — filter: sepia(0..1) с шагом 0.1;
Для эффекта «Марвин» — filter: invert(0..100%) с шагом 1%;
Для эффекта «Фобос» — filter: blur(0..3px) с шагом 0.1px;
Для эффекта «Зной» — filter: brightness(1..3) с шагом 0.1;
*/

// img-upload__preview


export function initialRangeSlider() {
  const sliderElement = document.querySelector('.effect-level__slider');
  const effectsList = document.querySelector('.effects__list');
  const imgUploadEffectLevel = document.querySelector('.img-upload__effect-level');
  let sliderSettings = '';

  document.querySelector('.effects__radio[value="none"]').checked = true;

  toggleShow(imgUploadEffectLevel, true);

  function updateNoUi () {}

  function createNoUi(sliderElement, sliderSettings) {
    noUiSlider.create(sliderElement, sliderSettings);
    toggleShow(imgUploadEffectLevel, false);

    sliderElement.noUiSlider.on('update', () => {
      console.log(sliderElement.noUiSlider.get());
    });
  }

  function destroyNoUi() {
    sliderElement.noUiSlider.destroy();
    toggleShow(imgUploadEffectLevel, true);
  }

  function handleChange(evt) {
    if (evt.target.matches('.effects__radio')) {
      sliderSettings = sliderSettingsList[evt.target.value];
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
