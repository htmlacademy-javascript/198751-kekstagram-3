import { createPicture } from './create-components.js';
import { addPictureClickListener } from './event-listener-picture.js';
import { toggleClass, shuffle, throttle } from './util.js';
import { RANDOM_COUNT, DELAY_THROTTLE } from './const.js';

const picturesContainer = document.querySelector('.pictures');
const CLASS_NAME_IMAGE_FILTERS_BUTTON_ACTIVE = 'img-filters__button--active';
const imgFiltersElement = document.querySelector('.img-filters');

const render = (arrayPhotos) => {
  const picturesListFragment = document.createDocumentFragment();

  const oldPictures = document.querySelectorAll('.picture');

  oldPictures.forEach((picture) => {
    picture.remove();
  });

  arrayPhotos.forEach((element) => {
    picturesListFragment.append(createPicture(element));
  });

  picturesContainer.append(picturesListFragment);
};

const sortByCommentsCount = (arrayPhotos) => arrayPhotos.slice().sort((a, b) => b.comments.length - a.comments.length);

const throttledFiltersHandler = throttle((button, filters) => {
  if (button.classList.contains(CLASS_NAME_IMAGE_FILTERS_BUTTON_ACTIVE) && button.id !== 'filter-random') {
    return;
  }

  const getPictures = filters[button.id];

  if (getPictures === undefined) {
    return;
  }

  imgFiltersElement.querySelector(`.${CLASS_NAME_IMAGE_FILTERS_BUTTON_ACTIVE}`).classList.remove(CLASS_NAME_IMAGE_FILTERS_BUTTON_ACTIVE);

  render(getPictures());
  button.classList.add(CLASS_NAME_IMAGE_FILTERS_BUTTON_ACTIVE);
}, DELAY_THROTTLE);

export const renderPicture = (arrayPhotos) => {
  toggleClass(imgFiltersElement, 'img-filters--inactive', false);
  render(arrayPhotos);
  addPictureClickListener(picturesContainer, arrayPhotos);


  const filters = {
    'filter-default': () => arrayPhotos,
    'filter-random': () => shuffle(arrayPhotos).slice(0, RANDOM_COUNT),
    'filter-discussed': () => sortByCommentsCount(arrayPhotos),
  };

  const HandlerClickFiltres = (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (button === null) {
      return;
    }

    throttledFiltersHandler(button, filters);
  };

  imgFiltersElement.addEventListener('click', HandlerClickFiltres);
};
