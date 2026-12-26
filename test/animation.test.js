import { animate, utils } from 'animejs';
import { fadeIn, fadeOut } from 'index';

jest.mock('animejs', () => ({
  animate: jest.fn(),
  utils: { remove: jest.fn() }
}));

describe('fade animations', () => {
  let elem;

  beforeEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '<style>.content { opacity: 0.6; }</style><div class="content"></div>';
    elem = document.querySelector('.content');
  });

  it('fades in from zero to the CSS opacity using the default settings', () => {
    elem.style.display = 'none';
    fadeIn(elem);

    const [, animation] = animate.mock.calls[0];
    expect(animation).toMatchObject({ opacity: 0.6, duration: 400, ease: 'linear' });
    expect(elem.style.opacity).toBe('0');

    animation.onBegin();
    expect(elem.style.display).toBe('');
    animation.onComplete();
    expect(elem.style.opacity).toBe('');
    expect(getComputedStyle(elem).opacity).toBe('0.6');
  });

  it('respects an explicit zero opacity', () => {
    elem.style.opacity = '0';
    fadeIn(elem);
    expect(animate.mock.calls[0][1].opacity).toBe(0);
  });

  it('hides the element only when fadeOut finishes', () => {
    fadeOut(elem, { duration: 250, ease: 'inQuad' });

    const [, animation] = animate.mock.calls[0];
    expect(animation).toMatchObject({ opacity: 0, duration: 250, ease: 'inQuad' });
    animation.onBegin();
    expect(elem.style.display).toBe('');

    elem.style.opacity = '0';
    animation.onComplete();
    expect(elem.style.display).toBe('none');
    expect(elem.style.opacity).toBe('');
  });

  it.each([fadeIn, fadeOut])('%p removes the previous animation and calls hooks in order', (fade) => {
    const calls = [];
    fade(elem, {
      beginFunc() {
        calls.push(['begin', this.duration]);
      },
      completeFunc() {
        calls.push(['complete', elem.style.display]);
      }
    });

    expect(utils.remove).toHaveBeenCalledWith(elem);
    expect(utils.remove.mock.invocationCallOrder[0]).toBeLessThan(animate.mock.invocationCallOrder[0]);
    const [, animation] = animate.mock.calls[0];
    expect(calls).toEqual([]);
    animation.onBegin();
    expect(calls).toEqual([['begin', 400]]);
    animation.onComplete();
    expect(calls).toEqual([['begin', 400], ['complete', fade === fadeIn ? '' : 'none']]);
  });
});
