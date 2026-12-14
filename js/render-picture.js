import { createPicture } from './create-components.js';
import { eventListenerPicture } from './event-listener-picture.js';
import { toggleClass } from './util.js';

// img-filters__button
// img-filters__button--active
// filter-default
// filter-random
// filter-discussed

function render(arrayPhotos) {
  const picturesContainer = document.querySelector('.pictures');
  const picturesListFragment = document.createDocumentFragment();
  const modalElementPicture = document.querySelector('.big-picture');

  picturesContainer.innerHTML = '';

  arrayPhotos.forEach((element) => {
    picturesListFragment.append(createPicture(element));
  });

  picturesContainer.append(picturesListFragment);

  eventListenerPicture(picturesContainer, arrayPhotos, modalElementPicture);
}

export function renderPicture(arrayPhotos) {
  const imgFilters = document.querySelector('.img-filters');
  toggleClass(imgFilters, 'img-filters--inactive', false);
  render(arrayPhotos);

  function handleClickFiltres(evt) {
    const button = evt.target.closest('.img-filters__button');

    if (button === null || button.classList.contains('img-filters__button--active')) {
      return;
    }

    if (button.id === 'filter-default') {
      render(arrayPhotos);
    }

    if (button.id === 'filter-random') {
      render(arrayPhotos.reverse());
    }

    console.log(evt.target);
  }

  imgFilters.addEventListener('click', handleClickFiltres);
}
