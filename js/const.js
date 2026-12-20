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
  },
  sepia: {
    range: {
      min: 0,
      max: 1
    },
    start: 0,
    step: 0.1,
  },
  marvin: {
    range: {
      min: 0,
      max: 100
    },
    start: 0,
    step: 1,
  },
  phobos: {
    range: {
      min: 0,
      max: 3
    },
    start: 0,
    step: 0.1
  },
  heat: {
    range: {
      min: 1,
      max: 3
    },
    start: 1,
    step: 0.1,
  }
};

export const ALL_OPTIONS_SLIDER_SETTINGS = {
  format: {
    to: (value) => {
      if (Number.isInteger(value)) {
        return value.toFixed(0);
      }
      return value.toFixed(1);
    },
    from: (value) => parseFloat(value)
  },
  connect: 'lower'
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

export const SCALE_OPTIONS = [0.25, 0.5, 0.75, 1];

export const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

export const route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};

export const method = {
  GET: 'GET',
  POST: 'POST',
};

export const RANDOM_COUNT = 10;

export const FILE_TYPES = ['jpg', 'jpeg', 'png'];

export const DELAY_SHOW_MESSAGE = 5000;

export const DELAY_THROTTLE = 500;

export const MIN_HASHTAG_LENGTH = 1;

export const MAX_HASHTAG_LENGTH = 19;

export const MAX_HASHTAGS_COUNT = 5;

export const MAX_DESCRIPTION_LENGTH = 140;

export const PERCENT_MULTIPLIER = 100;
