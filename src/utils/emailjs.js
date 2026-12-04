// Download the existing provider only when visitors actually submit a form.
let loading;
export function loadEmailJS() {
  if (window.emailjs?.send) return Promise.resolve(window.emailjs);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('EmailJS could not be loaded'));
    };
    const timeout = setTimeout(fail, 15000);
    script.async = true;
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.onload = () => {
      if (!window.emailjs?.send) return fail();
      clearTimeout(timeout);
      resolve(window.emailjs);
    };
    script.onerror = fail;
    document.head.appendChild(script);
  }).catch(error => {
    loading = undefined;
    throw error;
  });
  return loading;
}
