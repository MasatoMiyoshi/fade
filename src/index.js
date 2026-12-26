import { animate, utils } from 'animejs';

const DEFAULT_OPTIONS = {
  duration: 400,
  ease: 'linear',
  beginFunc: undefined,
  completeFunc: undefined
};

export function fadeIn(elem, options) {
  const settings = {
    ...DEFAULT_OPTIONS,
    ...options
  };

  utils.remove(elem);

  let opacity = computedStyle(elem, 'opacity');
  opacity = (opacity === undefined) ? 1 : parseFloat(opacity);
  if (elem.style.opacity === '') {
    elem.style.opacity = 0;
  }

  animate(elem, {
    opacity: opacity,
    duration: settings.duration,
    ease: settings.ease,
    onBegin: function(a) {
      elem.style.display = '';
      if (settings.beginFunc !== undefined) {
        settings.beginFunc();
      }
    },
    onComplete: function(a) {
      elem.style.opacity = null;
      if (settings.completeFunc !== undefined) {
        settings.completeFunc();
      }
    }
  });
}

export function fadeOut(elem, options) {
  const settings = {
    ...DEFAULT_OPTIONS,
    ...options
  };

  utils.remove(elem);

  animate(elem, {
    opacity: 0,
    duration: settings.duration,
    ease: settings.ease,
    onBegin: function(a) {
      if (settings.beginFunc !== undefined) {
        settings.beginFunc();
      }
    },
    onComplete: function(a) {
      elem.style.opacity = null;
      elem.style.display = 'none';
      if (settings.completeFunc !== undefined) {
        settings.completeFunc();
      }
    }
  });
}

function computedStyle(elem, property) {
  return document.defaultView.getComputedStyle(elem).getPropertyValue(property);
}
