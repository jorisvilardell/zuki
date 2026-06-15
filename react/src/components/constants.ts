export const POSES = [
  { v: 'idle', t: 'Reference', desc: 'ID card, neutral pose' },
  { v: 'hello', t: 'Hello', desc: 'Onboarding, greeting' },
  { v: 'process', t: 'Processing', desc: 'Loading, generating quote' },
  { v: 'quote', t: 'Quote Ready', desc: 'Validation, success' },
  { v: 'perplexed', t: 'Perplexed', desc: 'Error 404, empty state' },
  { v: 'success', t: 'Champion', desc: 'Quote sent, conversion' },
  { v: 'endormi', t: 'Sleeping', desc: 'Inactive session' },
  { v: 'stop', t: 'Stop', desc: 'Blocking error' }
];

export const ANIMATIONS = [
  { key: 'idle', pose: 'idle', anim: 'anim-idle anim-claps', name: 'Idle', desc: 'Slight sway + blinking. Continuous loop, very subtle.', loop: true },
  { key: 'process', pose: 'process', anim: 'anim-process', name: 'Zuki calculates', desc: 'Clapping claws, turning gears. Replaces the spinner.', loop: true },
  { key: 'quote', pose: 'quote', anim: 'anim-quote', name: 'Quote ready', desc: 'Pop + emerging document + luminous ping. Plays once.', loop: false },
  { key: 'hello', pose: 'hello', anim: 'anim-hello', name: 'Hello', desc: 'Entry bounce then waving claw. First launch.', loop: false },
  { key: 'perplexed', pose: 'perplexed', anim: 'anim-perplexed', name: 'Perplexed', desc: 'Head tilt + « ? ». Soft loop on empty states.', loop: true },
  { key: 'success', pose: 'success', anim: 'anim-success', name: 'Champion', desc: 'Victory dance. Plays once.', loop: false },
  { key: 'sleeping', pose: 'endormi', anim: 'anim-sleeping', name: 'Sleeping', desc: 'Zzz. Soft loop.', loop: true },
  { key: 'stop', pose: 'stop', anim: 'anim-stop', name: 'Stop', desc: 'Blocking animation.', loop: true },

  { key: 'look-back', pose: 'idle', anim: 'anim-look-back', name: 'Look Back', desc: 'Real 3D turn-around with perspective foreshortening.', loop: true },
  { key: 'yes', pose: 'idle', anim: 'anim-yes', name: 'Nod', desc: '3D forward nod. Approval / confirmation cue.', loop: true },
  { key: 'no', pose: 'idle', anim: 'anim-no', name: 'Nope', desc: '3D head turn side to side. Refusal cue.', loop: true },
  { key: 'curious', pose: 'idle', anim: 'anim-curious', name: 'Curious', desc: 'Leans in to peer closer, eyes scanning. Depth-aware.', loop: true },
  { key: 'laugh', pose: 'idle', anim: 'anim-laugh', name: 'Laugh', desc: 'Head tips back, belly heaves. Hearty laugh.', loop: true },
  { key: 'dance', pose: 'idle', anim: 'anim-dance', name: 'Dance', desc: 'Grounded groove: weight shift, arm swing, leg taps.', loop: true },
  { key: 'wobble', pose: 'idle', anim: 'anim-wobble', name: 'Wobble', desc: 'Weeble pivot on its base, settling back upright.', loop: true },
  { key: 'excited', pose: 'idle', anim: 'anim-excited', name: 'Excited', desc: 'Impatient grounded hops with flailing arms.', loop: true },
  { key: 'stretch', pose: 'idle', anim: 'anim-stretch', name: 'Stretch', desc: 'Reaches up tall, feet planted, then settles.', loop: true },
  { key: 'stomp', pose: 'idle', anim: 'anim-stomp', name: 'Stomp', desc: 'Trampling foot stomps, body taking the impact.', loop: true },
  { key: 'talk', pose: 'idle', anim: 'anim-talk', name: 'Talk', desc: 'Talking naturally.', loop: true },
  { key: 'present-left', pose: 'present-left', anim: 'anim-present-left', name: 'Present Left', desc: 'Presenting an element to the left.', loop: true },
  { key: 'present-right', pose: 'present-right', anim: 'anim-present-right', name: 'Present Right', desc: 'Presenting an element to the right.', loop: true },
  { key: 'present-center', pose: 'present-center', anim: 'anim-present-center', name: 'Present Center', desc: 'Presenting an element to the center.', loop: true }
];

export const ACCESSORIES = [
  { v: 'helmet', t: 'Helmet' },
  { v: 'none', t: 'None' },
  { v: 'cap', t: 'Cap' },
  { v: 'beanie', t: 'Beanie' },
  { v: 'headset', t: 'Headset' },
  { v: 'party', t: 'Party' },
];

export const THEMES = [
  { v: 'orange', t: 'Orange', hex: '#F2552C' },
  { v: 'blue', t: 'Blue', hex: '#4F6EF7' },
  { v: 'green', t: 'Green', hex: '#2EA043' },
  { v: 'purple', t: 'Purple', hex: '#8250DF' },
  { v: 'yellow', t: 'Yellow', hex: '#E3B341' }
];
