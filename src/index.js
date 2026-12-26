import { animate, utils } from 'animejs';

const DEFAULT_OPTIONS = {
  duration: 400,
  ease: 'linear',
  beginFunc: undefined,
  completeFunc: undefined
};

export function fadeIn(elem, options) {
  options = Object.assign({}, DEFAULT_OPTIONS, options);
  utils.remove(elem);

  let opacity = computedStyle(elem, 'opacity');
  opacity = (opacity === undefined) ? 1 : parseFloat(opacity);
  if (elem.style.opacity === '') {
    elem.style.opacity = 0;
  }

  animate(elem, {
    opacity: opacity,
    duration: options.duration,
    ease: options.ease,
    onBegin: function(a) {
      elem.style.display = '';
      if (options.beginFunc !== undefined) {
        options.beginFunc();
      }
    },
    onComplete: function(a) {
      elem.style.opacity = null;
      if (options.completeFunc !== undefined) {
        options.completeFunc();
      }
    }
  });
}

export function fadeOut(elem, options) {
  options = Object.assign({}, DEFAULT_OPTIONS, options);
  utils.remove(elem);

  animate(elem, {
    opacity: 0,
    duration: options.duration,
    ease: options.ease,
    onBegin: function(a) {
      if (options.beginFunc !== undefined) {
        options.beginFunc();
      }
    },
    onComplete: function(a) {
      elem.style.opacity = null;
      elem.style.display = 'none';
      if (options.completeFunc !== undefined) {
        options.completeFunc();
      }
    }
  });
}

function computedStyle(elem, property) {
  return document.defaultView.getComputedStyle(elem).getPropertyValue(property);
}
