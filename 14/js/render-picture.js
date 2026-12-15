import { createPicture } from './create-components.js';
import { eventListenerPicture } from './event-listener-picture.js';
import { toggleClass, shuffle, throttle } from './util.js';
import { RANDOM_COUNT } from './const.js';

// img-filters__button
// img-filters__button--active
// filter-default
// filter-random
// filter-discussed

const picturesContainer = document.querySelector('.pictures');
const classNameImgFiltersButtonActive = 'img-filters__button--active';

function render(arrayPhotos) {
  const picturesListFragment = document.createDocumentFragment();

  const oldPicture = document.querySelectorAll('.picture');

  for (const pic of oldPicture) {
    pic.remove();
  }

  arrayPhotos.forEach((element) => {
    picturesListFragment.append(createPicture(element));
  });

  picturesContainer.append(picturesListFragment);

}

function filterDiscussed(arrayPhotos) {
  return arrayPhotos.slice().sort((a, b) => b.comments.length - a.comments.length);
}

export function renderPicture(arrayPhotos) {
  const imgFilters = document.querySelector('.img-filters');
  const modalElementPicture = document.querySelector('.big-picture');
  toggleClass(imgFilters, 'img-filters--inactive', false);
  render(arrayPhotos);
  eventListenerPicture(picturesContainer, arrayPhotos, modalElementPicture);

  const throttleHandleFiltres = throttle((button) => {
    if (button.classList.contains('img-filters__button--active') && button.id !== 'filter-random') {
      return;
    }
    imgFilters.querySelector(`.${classNameImgFiltersButtonActive}`).classList.remove(classNameImgFiltersButtonActive);

    if (button.id === 'filter-default') {
      render(arrayPhotos);
      button.classList.add(classNameImgFiltersButtonActive);
    }

    if (button.id === 'filter-random') {
      render(shuffle(arrayPhotos).slice(0, RANDOM_COUNT));
      button.classList.add(classNameImgFiltersButtonActive);
    }

    if (button.id === 'filter-discussed') {
      render(filterDiscussed(arrayPhotos));
      button.classList.add(classNameImgFiltersButtonActive);
    }
  }, 500);

  function handleClickFiltres(evt) {
    const button = evt.target.closest('.img-filters__button');

    if (button === null) {
      return;
    }

    throttleHandleFiltres(button);
  }

  imgFilters.addEventListener('click', handleClickFiltres);
}
