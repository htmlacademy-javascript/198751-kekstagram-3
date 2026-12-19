import { createPicture } from './create-components.js';
import { addPictureClickListener } from './event-listener-picture.js';
import { toggleClass, shuffle, throttle } from './util.js';
import { RANDOM_COUNT } from './const.js';

const picturesContainer = document.querySelector('.pictures');
const CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE = 'img-filters__button--active';

function render(arrayPhotos) {
  const picturesListFragment = document.createDocumentFragment();

  const oldPictures = document.querySelectorAll('.picture');

  for (const picture of oldPictures) {
    picture.remove();
  }

  arrayPhotos.forEach((element) => {
    picturesListFragment.append(createPicture(element));
  });

  picturesContainer.append(picturesListFragment);

}

function sortByCommentsCount(arrayPhotos) {
  return arrayPhotos.slice().sort((a, b) => b.comments.length - a.comments.length);
}

export function renderPicture(arrayPhotos) {
  const imgFilters = document.querySelector('.img-filters');
  const modalElementPicture = document.querySelector('.big-picture');
  toggleClass(imgFilters, 'img-filters--inactive', false);
  render(arrayPhotos);
  addPictureClickListener(picturesContainer, arrayPhotos, modalElementPicture);

  const throttleHandlerFilters = throttle((button) => {
    if (button.classList.contains('img-filters__button--active') && button.id !== 'filter-random') {
      return;
    }
    imgFilters.querySelector(`.${CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE}`).classList.remove(CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE);

    if (button.id === 'filter-default') {
      render(arrayPhotos);
      button.classList.add(CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE);
    }

    if (button.id === 'filter-random') {
      render(shuffle(arrayPhotos).slice(0, RANDOM_COUNT));
      button.classList.add(CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE);
    }

    if (button.id === 'filter-discussed') {
      render(sortByCommentsCount(arrayPhotos));
      button.classList.add(CLASS_NAME_IMG_FILTERS_BUTTON_ACTIVE);
    }
  }, 500);

  function HandlerClickFiltres(evt) {
    const button = evt.target.closest('.img-filters__button');

    if (button === null) {
      return;
    }

    throttleHandlerFilters(button);
  }

  imgFilters.addEventListener('click', HandlerClickFiltres);
}
