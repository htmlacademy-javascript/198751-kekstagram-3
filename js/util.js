export const toggleClassForModal = (modalElement) => {
  document.body.classList.toggle('modal-open');
  modalElement.classList.toggle('hidden');
}

export const toggleModal = (modalElement) => {
  toggleClassForModal(modalElement);
}

export const toggleShow = (element, isHidden) => {
  element.classList.toggle('hidden', isHidden);
}

export const isMessageTemplateOpen = () => {
  return Boolean(document.querySelector('.success') || document.querySelector('.error'));
}

export const setMessageTemplate = (template) => {
  document.body.append(template);
  const closeButton = template.querySelector('.success__button') || template.querySelector('.error__button') || null;
  const innerElement = template.querySelector('.success__inner') || template.querySelector('.error__inner') || null;

  const removeMessageTemplate = () => {
    template.remove();
    document.removeEventListener('keydown', handlerKeyPress);
    document.removeEventListener('click', handlerClick);
  }

  if (closeButton === null) {
    return setTimeout(() => {
      removeMessageTemplate();
    }, 5000);
  }

  const handlerClick = (evt) => {
    const target = evt.target;

    if (target === closeButton || !innerElement.contains(target)) {
      removeMessageTemplate();
    }
  }

  const handlerKeyPress = (evtKeyPress) => {
    if (evtKeyPress.key === 'Escape') {
      removeMessageTemplate();
    }
  }

  document.addEventListener('keydown', handlerKeyPress);
  document.addEventListener('click', handlerClick);
}

export const throttle = (callback, delayBetweenFrames) => {
  let lastTime = 0;

  return (...rest) => {
    const now = new Date();

    if (now - lastTime >= delayBetweenFrames) {
      callback.apply(this, rest);
      lastTime = now;
    }
  };
}

export const toggleClass = (element, className, isShow) => {
  element.classList.toggle(className, isShow);
}

export const shuffle = (array) => {
  array = [...array];

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}
