if (!document.getElementById('recroom-popup-frame')) {
  const frame = document.createElement('iframe');
  frame.src = chrome.runtime.getURL('popup.html');
  frame.id = 'recroom-popup-frame';
  frame.style.position = 'fixed';
  frame.style.bottom = '10px';
  frame.style.right = '10px';
  frame.style.width = '458px';
  frame.style.height = '550px';
  frame.style.zIndex = '999999';
  frame.style.border = '1px solid #444';
  frame.style.borderRadius = '8px';
  frame.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)';
  frame.style.background = '#1e1e1e';

  document.body.appendChild(frame);
} else {
  document.getElementById('recroom-popup-frame').remove();
}
