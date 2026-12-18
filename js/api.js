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
  return await load(baseUrl, route, method);
}

export async function setData(baseUrl, route, method, body) {
  return await load(baseUrl, route, method, body);
}
