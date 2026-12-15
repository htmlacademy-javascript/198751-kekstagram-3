import { FILE_TYPES } from './const.js';

export function showPreview(target) {
  const imgUploadPreview = document.querySelector('.img-upload__preview img');
  const file = target.files[0];
  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((it) => fileName.endsWith(it));

  if (matches) {
    imgUploadPreview.src = URL.createObjectURL(file);
  }
}
