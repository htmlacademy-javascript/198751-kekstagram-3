import { FILE_TYPES } from './const.js';

const imgUploadPreviewImage = document.querySelector('.img-upload__preview img');
const effectsPreviewList = document.querySelectorAll('.effects__preview');

export const showPreview = (target) => {
  const file = target.files[0];
  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (matches) {
    const imagePreviewUrl = URL.createObjectURL(file);
    imgUploadPreviewImage.src = imagePreviewUrl;

    effectsPreviewList.forEach((preview) => {
      preview.style.backgroundImage = `url(${imagePreviewUrl})`;
    });
  }

  return matches;
};
