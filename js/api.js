const load = async (baseUrl, route, method, body) => {
  try {
    const response = await fetch(`${baseUrl}${route}`, { method, body });
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } catch {
    throw new Error();
  }
};

export const getData = async (baseUrl, route, method) => await load(baseUrl, route, method);

export const setData = async (baseUrl, route, method, body) => await load(baseUrl, route, method, body);
