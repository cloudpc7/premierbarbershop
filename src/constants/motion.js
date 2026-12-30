// How things move. Every react-spring animation uses one of these, so the whole site feels the same.
export const SPRING = {
  // Buttons and choices: quick, with a little bounce.
  press: { tension: 600, friction: 18 },
  // Windows, alerts and text that opens. clamp: stops at the end instead of going past it.
  open: { tension: 320, friction: 32, clamp: true },
  // One long, even stroke. See Reveal.jsx.
  stroke: { tension: 90, friction: 26, clamp: true },
};
