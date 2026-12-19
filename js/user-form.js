import { BASE_URL, route, method } from './const.js';
import { setData } from './api.js';
import { setMessageTemplate } from './util.js';

const loadImgForm = document.querySelector('.setup-wizard-form');
let textErrorHashtag = '';
const imgUploadSubmitButton = document.querySelector('.img-upload__submit');
const errorSetDataTemplate = document.querySelector('#error').content.querySelector('.error').cloneNode(true);
const successSetDataTemplate = document.querySelector('#success').content.querySelector('.success').cloneNode(true);
let onCloseModal = null;

const pristine = new Pristine(loadImgForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const toggleDisableButton = (isDisabled) => {
  imgUploadSubmitButton.disabled = isDisabled;
}

const validateHashtags = (value) => {
  const hashtag = /^#[a-zа-яё\d]{1,19}$/i;
  const arrayValues = value.split(/\s+/);

  const clearArrayValues = arrayValues.filter((value) => value !== '');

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

    const hashtagLowerCase = clearArrayValues[i].toLowerCase();

    if (seen.has(hashtagLowerCase)) {
      textErrorHashtag = 'Хэштеги повторяются.';
      toggleDisableButton(true);
      return false;
    }

    seen.add(hashtagLowerCase);
  }

  toggleDisableButton(false);
  return true;
};

pristine.addValidator(
  loadImgForm.querySelector('.text__hashtags'),
  validateHashtags,
  () => textErrorHashtag
);

const validateDescription = (value) => {
  const isDisabled = value.length <= 140;
  toggleDisableButton(!isDisabled);
  return isDisabled;
}

pristine.addValidator(
  loadImgForm.querySelector('.text__description'),
  validateDescription,
  'Длина комментария больше 140 символов.'
);

export const initValidateForm = (onClose) => {
  onCloseModal = onClose;
  loadImgForm.addEventListener('submit', handlerForm);

  return pristine;
}

const handlerForm = async (evt) => {
  evt.preventDefault();
  const isValidForm = pristine.validate();

  if (isValidForm) {
    const body = new FormData(loadImgForm);
    toggleDisableButton(true);

    try {
      await setData(BASE_URL, route.SEND_DATA, method.POST, body);
      onCloseModal();
      setMessageTemplate(successSetDataTemplate);
    } catch {
      setMessageTemplate(errorSetDataTemplate);
    } finally {
      toggleDisableButton(false);
    }
  }
}
