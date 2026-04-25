export function setIntent(key: string, value: string) {
  window.sessionStorage.setItem(key, value);
}

export function consumeIntent(key: string) {
  const value = window.sessionStorage.getItem(key);
  if (value !== null) {
    window.sessionStorage.removeItem(key);
  }
  return value;
}

export function openRoute(route: string) {
  window.location.hash = route;
}
