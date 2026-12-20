// Class names for the keyframes in animations.css, so components never hard-code strings.
export const anim = {
  float: 'a-float',
  bob: 'a-bob',
  twinkle: 'a-twinkle',
  bubble: 'a-bubble',
  flicker: 'a-flicker',
  popIn: 'a-pop',
  shake: 'a-shake',
  blink: 'a-blink',
  idle: 'a-idle',
  sway: 'a-sway'
};

// Staggers a group of animated items: style={delay(i)}
export const delay = (i, step = 0.12) => ({ animationDelay: `${(i * step).toFixed(2)}s` });
