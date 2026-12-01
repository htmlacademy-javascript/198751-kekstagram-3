export const COUNT_PHOTOS = 25;
export const MIN_LIKES = 25;
export const MAX_LIKES = 200;
export const MIN_URL_AVATAR = 1;
export const MAX_URL_AVATAR = 6;
export const DEFAULT_COUNT_COMMENTS = 5;

export const SLIDER_SETTINGS_LIST = {
  none: null,
  chrome: {
    range: {
      min: 0,
      max: 1
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  sepia: {
    range: {
      min: 0,
      max: 1
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  marvin: {
    range: {
      min: 0,
      max: 100
    },
    start: 0,
    step: 1,
    connect: 'lower'
  },
  phobos: {
    range: {
      min: 0,
      max: 3
    },
    start: 0,
    step: 0.1,
    connect: 'lower'
  },
  heat: {
    range: {
      min: 1,
      max: 3
    },
    start: 1,
    step: 0.1,
    connect: 'lower'
  }
};

export const FILTER_OPTIONS = {
  none: null,
  chrome: {
    filter: 'grayscale',
    units: ''
  },
  sepia: {
    filter: 'sepia',
    units: ''
  },
  marvin: {
    filter: 'invert',
    units: '%'
  },
  phobos: {
    filter: 'blur',
    units: 'px'
  },
  heat: {
    filter: 'brightness',
    units: ''
  }
};
