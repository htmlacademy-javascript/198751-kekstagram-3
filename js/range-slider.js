const sliderElement = document.querySelector('.effect-level__slider');
const effectsList = document.querySelectorAll('.effects__radio');

/* Для эффекта «Хром» — filter: grayscale(0..1) с шагом 0.1;
// Для эффекта «Сепия» — filter: sepia(0..1) с шагом 0.1;
// Для эффекта «Марвин» — filter: invert(0..100%) с шагом 1%;
// Для эффекта «Фобос» — filter: blur(0..3px) с шагом 0.1px;
// Для эффекта «Зной» — filter: brightness(1..3) с шагом 0.1; */

const sliderSettingsList = {
  none: null,
  chrome: {
    range: {
      min: 0,
      max: 1
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  sepia: {
    range: {
      min: 0,
      max: 1
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  marvin: {
    range: {
      min: 0,
      max: 100
    },
    start: 0,
    step: 1,
    connect: 'lower'
  },
  phobos: {
    range: {
      min: 0,
      max: 3
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  heat: {
    range: {
      min: 1,
      max: 3
    },
    start: 1,
    step: 0.1,
    connect: 'lower'
  }
}

function handleChange(evt) {
  const sliderSettings = sliderSettingsList[evt.target.value];

  if (sliderSettings === null && sliderElement.noUiSlider) {
    return sliderElement.noUiSlider.destroy();
  } else {
    if (sliderElement.noUiSlider) {
      return sliderElement.noUiSlider.updateOptions(sliderSettings);
    }
  }
  return noUiSlider.create(sliderElement, sliderSettings);
}

for (let effect of effectsList) {
  effect.addEventListener('change', handleChange);
}
