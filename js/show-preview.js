import { FILE_TYPES } from './const.js';

export function showPreview(target) {
  const imgUploadPreview = document.querySelector('.img-upload__preview img');
  const effectsPreviews = document.querySelectorAll('.effects__preview');
  const file = target.files[0];
  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (matches) {
    const URLPreview = URL.createObjectURL(file);
    imgUploadPreview.src = URLPreview;

    for (const preview of effectsPreviews) {
      preview.style.backgroundImage = `url(${URLPreview})`;
    }
  }

  return matches;
}
