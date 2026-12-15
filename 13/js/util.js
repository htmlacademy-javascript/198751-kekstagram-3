export function getRandomNumberInRange(min, max) {
  min = Number(min);
  if (Number.isNaN(min)) {
    throw new TypeError('Ожидается число min', min);
  }
  min = Math.floor(min);

  max = Number(max);
  if (Number.isNaN(max)) {
    throw new TypeError('Ожидается число max', max);
  }
  max = Math.floor(max);

  if (min > max) {
    [min, max] = [max, min];
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function toggleClassForModal(modalElement) {
  document.body.classList.toggle('modal-open');
  modalElement.classList.toggle('hidden');
}

export function toggleModal(modalElementPicture) {
  toggleClassForModal(modalElementPicture);
}

export function toggleShow(element, isHidden) {
  element.classList.toggle('hidden', isHidden);
}

export function isMessageTemplateOpen() {
  return Boolean(document.querySelector('.success') || document.querySelector('.error'));
}

export function setMessageTemplate(template) {
  document.body.append(template);
  const closeButton = template.querySelector('.success__button') || template.querySelector('.error__button') || null;
  const inner = template.querySelector('.success__inner') || template.querySelector('.error__inner') || null;

  function removeMessageTemplate() {
    template.remove();
    document.removeEventListener('keydown', handleKeyPress);
    document.removeEventListener('click', handleClick);
  }

  if (closeButton === null) {
    return setTimeout(() => {
      removeMessageTemplate();
    }, 5000);
  }

  function handleClick(e) {
    const target = e.target;

    if (target !== inner || !inner.contains(target) || target === closeButton) {
      removeMessageTemplate();
    }
  }

  function handleKeyPress(evtKeyPress) {
    if (evtKeyPress.key === 'Escape') {
      removeMessageTemplate();
    }
  }

  document.addEventListener('keydown', handleKeyPress);
  document.addEventListener('click', handleClick);
}

export function debounce(callback, timeoutDelay = 500) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export function throttle(callback, delayBetweenFrames) {
  let lastTime = 0;

  return (...rest) => {
    const now = new Date();

    if (now - lastTime >= delayBetweenFrames) {
      callback.apply(this, rest);
      lastTime = now;
    }
  };
}

export function toggleClass(element, className, isShow) {
  element.classList.toggle(className, isShow);
}

export function shuffle(array) {
  array = [...array];

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}
