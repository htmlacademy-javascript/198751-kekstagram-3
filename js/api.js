export const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
export const ROUTE = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
export const METHOD = {
  GET: 'GET',
  POST: 'POST',
};

function setMessageTemplate(template) {
  document.body.append(template);
  setTimeout(() => {
    template.remove();
  }, 5000);
}

async function load(baseUrl, route, method, template, successTemplate, body) {
  try {
    const response = await fetch(`${baseUrl}${route}`, {method, body});
    if (!response.ok) {
      throw new Error();
    }
    if (successTemplate) {
      setMessageTemplate(successTemplate);
    }
    return await response.json();
  } catch {
    setMessageTemplate(template);
    throw new Error();
  }
}

export async function getData(baseUrl, route, method, template) {
  const data = await load(baseUrl, route, method, template);

  return data;
}

export async function setData(baseUrl, route, method, template, successTemplate, body) {
  const data = await load(baseUrl, route, method, template, successTemplate, body);

  return data;
}
