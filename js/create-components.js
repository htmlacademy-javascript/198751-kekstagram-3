import { DEFAULT_COUNT_COMMENTS } from './const.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const bigPictureImageElement = document.querySelector('.big-picture__img img');
const likesCountElement = document.querySelector('.likes-count');
const socialCaptionElement = document.querySelector('.social__caption');
const commentsLoaderButton = document.querySelector('.comments-loader');
const socialCommentShownCountElement = document.querySelector('.social__comment-shown-count');
const socialCommentTotalCountElement = document.querySelector('.social__comment-total-count');
const socialCommentsList = document.querySelector('.social__comments');

export const createPicture = (photoObject) => {
  const pictureElement = pictureTemplate.cloneNode(true);
  pictureElement.id = photoObject.id;

  const pictureImageElement = pictureElement.querySelector('.picture__img');
  const pictureLikesElement = pictureElement.querySelector('.picture__likes');
  const pictureCommentsElement = pictureElement.querySelector('.picture__comments');

  pictureImageElement.src = photoObject.url;
  pictureImageElement.alt = photoObject.description;

  pictureLikesElement.textContent = photoObject.likes;

  pictureCommentsElement.textContent = photoObject.comments.length;

  return pictureElement;
};

export const createCommentElement = (url, author, text) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarImageElement = document.createElement('img');
  avatarImageElement.classList.add('social__picture');
  avatarImageElement.src = url;
  avatarImageElement.alt = author;
  avatarImageElement.setAttribute('width', '35');
  avatarImageElement.setAttribute('height', '35');

  const socialTextElement = document.createElement('p');
  socialTextElement.classList.add('social__text');
  socialTextElement.textContent = text;

  commentElement.append(avatarImageElement);
  commentElement.append(socialTextElement);

  return commentElement;
};

export const createCommentsList = (startComments, endComments, commentsList, commentsFragment) => {
  commentsList.slice(startComments, endComments).forEach((comment) => {
    commentsFragment.append(createCommentElement(comment.avatar, comment.name, comment.message));
  });

  return commentsFragment;
};

export const createGalleryContent = (currentPhoto) => {
  bigPictureImageElement.src = currentPhoto.url;
  bigPictureImageElement.alt = currentPhoto.description;

  const commentsList = currentPhoto.comments;
  let socialCommentShownCountElementContent = commentsList.length > DEFAULT_COUNT_COMMENTS ? DEFAULT_COUNT_COMMENTS : commentsList.length;
  socialCommentsList.innerHTML = '';
  const commentsListFragment = document.createDocumentFragment();
  let startComments = 0;
  let endComments = startComments + socialCommentShownCountElementContent;

  const toggleButtonShow = () => {
    commentsLoaderButton.classList.toggle('hidden', socialCommentShownCountElementContent === commentsList.length);
  };

  likesCountElement.textContent = currentPhoto.likes;
  socialCaptionElement.textContent = currentPhoto.description;

  socialCommentShownCountElement.textContent = socialCommentShownCountElementContent;

  socialCommentTotalCountElement.textContent = commentsList.length;

  toggleButtonShow(socialCommentShownCountElementContent);

  const handlercommentsLoaderButton = () => {
    socialCommentShownCountElementContent = socialCommentShownCountElementContent + DEFAULT_COUNT_COMMENTS > commentsList.length ? commentsList.length : socialCommentShownCountElementContent + DEFAULT_COUNT_COMMENTS;
    socialCommentShownCountElement.textContent = socialCommentShownCountElementContent;
    startComments = endComments;
    endComments = socialCommentShownCountElementContent;
    socialCommentsList.append(createCommentsList(startComments, endComments, commentsList, commentsListFragment));
    toggleButtonShow(socialCommentShownCountElementContent);
  };

  commentsLoaderButton.addEventListener('click', handlercommentsLoaderButton);

  socialCommentsList.append(createCommentsList(startComments, endComments, commentsList, commentsListFragment));

  return () => {
    commentsLoaderButton.removeEventListener('click', handlercommentsLoaderButton);
  };
};
