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
  frame: 'a-fr',
  glow: 'a-glow',
  fall: 'a-fall',
  jolt: 'a-jolt'
};

// Staggers a group of animated items: style={delay(i)}
export const delay = (i, step = 0.12) => ({ animationDelay: `${(i * step).toFixed(2)}s` });
