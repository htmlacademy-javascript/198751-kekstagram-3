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
    to: function (value) {
      if (Number.isInteger(value)) {
        return value.toFixed(0);
      }
      return value.toFixed(1);
    },
    from: function (value) {
      return parseFloat(value);
    },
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
