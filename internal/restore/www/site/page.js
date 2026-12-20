'use strict';
// Inner blog pages only report their breakpoint; the wrapper owns the chrome.
const set = () => {
  document.body.dataset.size = innerWidth < 600 ? 'mobile' : 'wide';
};
addEventListener('resize', set);
set();
