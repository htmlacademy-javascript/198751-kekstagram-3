const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
const Method = {
  GET: 'GET',
  POST: 'POST',
};
const ErrorText = {
  GET_DATA: 'Не удалось загрузить данные. Попробуйте обновить страницу',
  SEND_DATA: 'Не удалось загрузить картинку. Попробуйте ещё раз',
};

async function load() {
  try {
    const response = await fetch(`${BASE_URL}${Route.GET_DATA}`);
    console.log(!response.ok);
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } catch {
    throw new Error(ErrorText.GET_DATA);
  }
}

export async function getData() {
  const data = await load();

  return data;
};
console.log( await getData());
