import { DEFAULT_COUNT_COMMENTS } from './const.js';

export function createPicture(photoObject) {
  const pictureElementTemplate = document.querySelector('#picture').content
    .querySelector('.picture')
    .cloneNode(true);

  pictureElementTemplate.id = photoObject.id;

  const imagesElement = pictureElementTemplate.querySelector('.picture__img');
  const likesElement = pictureElementTemplate.querySelector('.picture__likes');
  const commentsElement = pictureElementTemplate.querySelector('.picture__comments');

  imagesElement.src = photoObject.url;
  imagesElement.alt = photoObject.description;

  likesElement.textContent = photoObject.likes;

  commentsElement.textContent = photoObject.comments.length;

  return pictureElementTemplate;
}

export function createCommentElement(url, author, text) {
  const item = document.createElement('li');
  item.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = url;
  avatar.alt = author;
  avatar.setAttribute('width', '35');
  avatar.setAttribute('height', '35');

  const socialText = document.createElement('p');
  socialText.classList.add('social__text');
  socialText.textContent = text;

  item.append(avatar);
  item.append(socialText);

  return item;
}

export function createCommentsList(startComments, endComments, commentsList, fragment) {
  for (let i = startComments; i < endComments; i++) {
    fragment.append(createCommentElement(commentsList[i].avatar, commentsList[i].name, commentsList[i].message));
  }

  return fragment;
}

const bigPictureImages = document.querySelector('.big-picture__img img');
const likesCount = document.querySelector('.likes-count');
const socialCaption = document.querySelector('.social__caption');
const commentsLoader = document.querySelector('.comments-loader');
const socialCommentShownCount = document.querySelector('.social__comment-shown-count');
const socialCommentTotalCount = document.querySelector('.social__comment-total-count');
const socialCommentsList = document.querySelector('.social__comments');

export function createGalleryContent(currentPhoto) {
  bigPictureImages.src = currentPhoto.url;
  bigPictureImages.alt = currentPhoto.description;

  const commentsList = currentPhoto.comments;
  let socialCommentShownCountContent = commentsList.length > DEFAULT_COUNT_COMMENTS ? DEFAULT_COUNT_COMMENTS : commentsList.length;
  socialCommentsList.innerHTML = '';
  const commentsListFragment = document.createDocumentFragment();
  let startComments = 0;
  let endComments = startComments + socialCommentShownCountContent;

  likesCount.textContent = currentPhoto.likes;
  socialCaption.textContent = currentPhoto.description;

  socialCommentShownCount.textContent = socialCommentShownCountContent;

  socialCommentTotalCount.textContent = commentsList.length;

  commentsLoader.classList.toggle('hidden', socialCommentShownCountContent === commentsList.length);

  function handlerCommentsLoader() {
    socialCommentShownCountContent = socialCommentShownCountContent + DEFAULT_COUNT_COMMENTS > commentsList.length ? commentsList.length : socialCommentShownCountContent + DEFAULT_COUNT_COMMENTS;
    socialCommentShownCount.textContent = socialCommentShownCountContent;
    startComments = endComments;
    endComments = socialCommentShownCountContent;
    socialCommentsList.append(createCommentsList(startComments, endComments, commentsList, commentsListFragment));
    commentsLoader.classList.toggle('hidden', socialCommentShownCountContent === commentsList.length);
  }

  commentsLoader.addEventListener('click', handlerCommentsLoader);

  socialCommentsList.append(createCommentsList(startComments, endComments, commentsList, commentsListFragment));

  return function () {
    commentsLoader.removeEventListener('click', handlerCommentsLoader);
  };
}
