// The Create React App build registered a Workbox service worker. Vite builds
// do not use one, so remove any worker that is still installed.
// public/service-worker.js replaces the old worker for browsers that check
// for updates before this code runs.
export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        registrations.forEach((registration) => registration.unregister());
      })
      .catch((error) => {
        console.error(error.message);
      });
  }
}
