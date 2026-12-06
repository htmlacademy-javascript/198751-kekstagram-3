export const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
export const ROUTE = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
export const METHOD = {
  GET: 'GET',
  POST: 'POST',
};

function setErrorTemplate(template) {
  document.body.append(template);
  setTimeout(() => {
    template.remove();
  }, 5000);
}

async function load(baseUrl, route, template) {
  try {
    const response = await fetch(`${baseUrl}${route}`);
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } catch {
    setErrorTemplate(template);
    throw new Error();
  }
}

export async function getData(baseUrl, route, template) {
  const data = await load(baseUrl, route, template);

  return data;
}
