export const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
export const ROUTE = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
export const METHOD = {
  GET: 'GET',
  POST: 'POST',
};
export const ERROR_TEXT = {
  GET_DATA: 'Не удалось загрузить данные. Попробуйте обновить страницу',
  SEND_DATA: 'Не удалось загрузить картинку. Попробуйте ещё раз',
};

async function load(baseUrl, route, error_text) {
  try {
    const response = await fetch(`${baseUrl}${route}`);
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } catch {
    throw new Error(error_text);
  }
}

export async function getData(baseUrl, route, error_text) {
  const data = await load(baseUrl, route, error_text);

  return data;
};
