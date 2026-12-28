const tabResponse = await fetch(
  `http://127.0.0.1:9224/json/new?${encodeURIComponent('about:blank')}`,
  { method: 'PUT' },
);
const tab = await tabResponse.json();
const socket = new WebSocket(tab.webSocketDebuggerUrl);
const pending = new Map();
let sequence = 0;

socket.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
};

await new Promise((resolve, reject) => {
  socket.onopen = resolve;
  socket.onerror = reject;
});

function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = ++sequence;
    pending.set(id, resolve);
    socket.send(JSON.stringify({ id, method, params }));
  });
}

await send('Page.enable');
await send('Runtime.enable');
await send('Page.navigate', { url: 'http://127.0.0.1:4180/' });
await new Promise((resolve) => setTimeout(resolve, 3000));
for (const width of [1440, 768, 390, 320]) {
  await send('Page.setDeviceMetricsOverride', {
    width,
    height: width < 500 ? 844 : 1000,
    deviceScaleFactor: 1,
    mobile: width < 500,
  });
  await new Promise((resolve) => setTimeout(resolve, 350));
  const result = await send('Runtime.evaluate', {
    expression: `JSON.stringify({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      header: [...document.querySelector('.header-inner').children].map((element) => ({
        className: typeof element.className === 'string' ? element.className : '',
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
        width: Math.round(element.getBoundingClientRect().width),
        display: getComputedStyle(element).display,
      })),
      offenders: [...document.querySelectorAll('body *')]
        .map((element) => ({
          tag: element.tagName,
          className: typeof element.className === 'string' ? element.className : '',
          left: Math.round(element.getBoundingClientRect().left),
          right: Math.round(element.getBoundingClientRect().right),
          width: Math.round(element.getBoundingClientRect().width),
        }))
        .filter((element) => element.right > innerWidth + 1)
        .slice(0, 25),
    })`,
    returnByValue: true,
  });
  console.log(result.result.result.value);
}
await send('Browser.close');
socket.close();
