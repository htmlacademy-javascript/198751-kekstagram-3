import { BASE_URL, ROUTE, METHOD } from './const.js';
import { getData } from './api.js';
import { createPicture } from './create-components.js';
import { eventListenerPicture } from './event-listener-picture.js';
import { uploadPicture } from './upload-picture.js';
import { setMessageTemplate } from './util.js';

const errorGetDataTemplate = document.querySelector('#data-error').content.querySelector('.data-error').cloneNode(true);
let arrayPhotos = [];

try {
  arrayPhotos = await getData(BASE_URL, ROUTE.GET_DATA, METHOD.GET);
} catch {
  setMessageTemplate(errorGetDataTemplate);
}

const picturesContainer = document.querySelector('.pictures');
const picturesListFragment = document.createDocumentFragment();
const modalElementPicture = document.querySelector('.big-picture');

arrayPhotos.forEach((element) => {
  picturesListFragment.append(createPicture(element));
});

picturesContainer.append(picturesListFragment);

eventListenerPicture(picturesContainer, arrayPhotos, modalElementPicture);

uploadPicture();
