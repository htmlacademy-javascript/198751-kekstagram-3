import {
  BASE_URL, Route, Method, MIN_HASHTAG_LENGTH, MAX_HASHTAG_LENGTH, MAX_HASHTAGS_COUNT, MAX_DESCRIPTION_LENGTH } from './const.js';
import { setData } from './api.js';
import { setMessageTemplate } from './util.js';

const loadImageForm = document.querySelector('.setup-wizard-form');
let textErrorHashtag = '';
const imgUploadSubmitButton = document.querySelector('.img-upload__submit');
const errorSetDataTemplate = document.querySelector('#error').content.querySelector('.error').cloneNode(true);
const successSetDataTemplate = document.querySelector('#success').content.querySelector('.success').cloneNode(true);
let handleCloseModal = null;

const pristine = new Pristine(loadImageForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const toggleDisableButton = (isDisabled) => {
  imgUploadSubmitButton.disabled = isDisabled;
};

const validateHashtags = (value) => {
  const hashtagPattern = new RegExp(`^#[a-zа-яё\\d]{${MIN_HASHTAG_LENGTH},${MAX_HASHTAG_LENGTH}}$`, 'i');
  const hashtags = value.split(/\s+/);

  const clearHashtags = hashtags.filter((hashtag) => hashtag !== '');

  if (clearHashtags.length > MAX_HASHTAGS_COUNT) {
    textErrorHashtag = 'Превышено количество хэштегов.';
    toggleDisableButton(true);
    return false;
  }

  const seen = new Set();

  for (let i = 0; i < clearHashtags.length; i++) {
    const isValid = hashtagPattern.test(clearHashtags[i]);

    if (!isValid) {
      textErrorHashtag = 'Введён невалидный хэштег.';
      toggleDisableButton(true);
      return false;
    }

    const hashtagLowerCase = clearHashtags[i].toLowerCase();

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
  loadImageForm.querySelector('.text__hashtags'),
  validateHashtags,
  () => textErrorHashtag
);

const validateDescription = (value) => {
  const isDisabled = value.length <= MAX_DESCRIPTION_LENGTH;
  toggleDisableButton(!isDisabled);
  return isDisabled;
};

pristine.addValidator(
  loadImageForm.querySelector('.text__description'),
  validateDescription,
  'Длина комментария больше 140 символов.'
);

const handlerForm = async (evt) => {
  evt.preventDefault();
  const isValidForm = pristine.validate();

  if (isValidForm) {
    const body = new FormData(loadImageForm);
    toggleDisableButton(true);

    try {
      await setData(BASE_URL, Route.SEND_DATA, Method.POST, body);
      handleCloseModal();
      setMessageTemplate(successSetDataTemplate);
    } catch {
      setMessageTemplate(errorSetDataTemplate);
    } finally {
      toggleDisableButton(false);
    }
  }
};

export const initValidateForm = (handleClose) => {
  handleCloseModal = handleClose;
  loadImageForm.addEventListener('submit', handlerForm);

  return pristine;
};
