import { BASE_URL, ROUTE, METHOD } from './const.js';
import { getData } from './api.js';
import { uploadPicture } from './upload-picture.js';
import { setMessageTemplate } from './util.js';
import { renderPicture } from './render-picture.js';

const errorGetDataTemplate = document.querySelector('#data-error').content.querySelector('.data-error').cloneNode(true);
let arrayPhotos = [];

try {
  arrayPhotos = await getData(BASE_URL, ROUTE.GET_DATA, METHOD.GET);
  renderPicture(arrayPhotos);
} catch {
  setMessageTemplate(errorGetDataTemplate);
}

uploadPicture();
