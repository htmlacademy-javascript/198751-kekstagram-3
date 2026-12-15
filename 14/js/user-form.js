import { BASE_URL, ROUTE, METHOD } from './const.js';
import { setData } from './api.js';
import { setMessageTemplate } from './util.js';

const loadImgForm = document.querySelector('.setup-wizard-form');
let textErrorHashtag = '';
const imgUploadSubmit = document.querySelector('.img-upload__submit');
const errorSetDataTemplate = document.querySelector('#error').content.querySelector('.error').cloneNode(true);
const successSetDataTemplate = document.querySelector('#success').content.querySelector('.success').cloneNode(true);
let onCloseModal = null;

const pristine = new Pristine(loadImgForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

function toggleDisableButton(isDisabled) {
  imgUploadSubmit.disabled = isDisabled;
}

const validateHashtags = (value) => {
  const hashtag = /^#[a-zа-яё\d]{1,19}$/i;
  const arrayValues = value.split(/\s+/);

  const clearArrayValues = arrayValues.filter((val) => val !== '');

  if (clearArrayValues.length > 5) {
    textErrorHashtag = 'Превышено количество хэштегов.';
    toggleDisableButton(true);
    return false;
  }

  const seen = new Set();

  for (let i = 0; i < clearArrayValues.length; i++) {
    const isValid = hashtag.test(clearArrayValues[i]);

    if (!isValid) {
      textErrorHashtag = 'Введён невалидный хэштег.';
      toggleDisableButton(true);
      return false;
    }

    const loverCase = clearArrayValues[i].toLowerCase();

    if (seen.has(loverCase)) {
      textErrorHashtag = 'Хэштеги повторяются.';
      toggleDisableButton(true);
      return false;
    }

    seen.add(loverCase);
  }

  toggleDisableButton(false);
  return true;
};

pristine.addValidator(
  loadImgForm.querySelector('.text__hashtags'),
  validateHashtags,
  () => textErrorHashtag
);

function validateDescription(value) {
  const isDisabled = value.length <= 140;
  toggleDisableButton(!isDisabled);
  return isDisabled;
}

pristine.addValidator(
  loadImgForm.querySelector('.text__description'),
  validateDescription,
  'Длина комментария больше 140 символов.'
);

export function initValidateForm(onClose) {
  onCloseModal = onClose;
  loadImgForm.addEventListener('submit', handleForm);

  return pristine;
}

async function handleForm(evt) {
  evt.preventDefault();
  const isValidForm = pristine.validate();

  if (isValidForm) {
    const body = new FormData(loadImgForm);
    toggleDisableButton(true);

    try {
      await setData(BASE_URL, ROUTE.SEND_DATA, METHOD.POST, body);
      onCloseModal();
      setMessageTemplate(successSetDataTemplate);
    } catch {
      setMessageTemplate(errorSetDataTemplate);
    } finally {
      toggleDisableButton(false);
    }
  }
}
