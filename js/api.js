export const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
export const ROUTE = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
export const METHOD = {
  GET: 'GET',
  POST: 'POST',
};

async function load(baseUrl, route, method, body) {
  try {
    const response = await fetch(`${baseUrl}${route}`, {method, body});
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } catch {
    throw new Error();
  }
}

export async function getData(baseUrl, route, method) {
  const data = await load(baseUrl, route, method);

  return data;
}

export async function setData(baseUrl, route, method, body) {
  const data = await load(baseUrl, route, method, body);

  return data;
}
