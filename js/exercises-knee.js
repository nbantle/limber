// Knee care: quad and hip strength, and balance work used in knee (e.g. meniscus) recovery plans.
// Same shape as exercises.js. Depths are kept shallow on purpose — nothing here bends the knee past about 90°.

const STAND = { t: 0, aL: [178, 178], aR: [182, 182] };
const SUPINE = { t: 270, h: 270, aL: [97, 99], aR: [97, 99] }; // lying on the back, arms resting at the sides
const LEG_STRAIGHT = [90, 90, 0]; // lying, leg along the floor, toes up
const LEG_BENT = [45, 150]; // lying, knee up, foot flat

export const KNEE = [
  // ───────────── Strength ─────────────
  {
    id: 'straight-leg-raise', name: 'Straight-Leg Raise', type: 'strength', mode: 'reps', reps: 10, sided: true,
    primary: ['quads', 'hipFlexors'], secondary: ['abs'],
    cues: ['Lie on your back, one knee bent with the foot flat.', 'Tighten the thigh of the straight leg first.', 'Lift it to the height of the bent knee, keeping it locked straight.', 'Lower slowly.'],
    anim: { arrow: 'ankleR', dur: 1.3, frames: [
      { ...SUPINE, lL: LEG_BENT, lR: LEG_STRAIGHT },
      { ...SUPINE, lL: LEG_BENT, lR: [56, 56, 330] },
    ] },
  },
  {
    id: 'side-lying-leg-raise', name: 'Side-Lying Leg Raise', type: 'strength', mode: 'reps', reps: 12, sided: true,
    primary: ['glutes'], secondary: ['adductors', 'abs'],
    cues: ['Lie on your side, legs straight and stacked, head resting on your arm.', 'Keep your hips stacked — don\'t roll back.', 'Lift the top leg about 12 inches, toes pointing forward.', 'Lower slowly.'],
    anim: { view: 'front', arrow: 'ankleR', dur: 1.3, frames: [
      { t: 270, h: 268, aL: [272, 30], aR: [96, 94], lL: [90, 90, 90], lR: [88, 88, 90] },
      { t: 270, h: 268, aL: [272, 30], aR: [96, 94], lL: [90, 90, 90], lR: [66, 66, 66] },
    ] },
  },
  {
    id: 'wall-sit-shallow', name: 'Shallow Wall Sit', type: 'strength', mode: 'time', duration: 20,
    primary: ['quads'], secondary: ['glutes'],
    cues: ['Lean your back flat against a wall, feet a step out in front.', 'Slide down only until your knees bend about 45° — not to 90°.', 'Keep your knees over your ankles.', 'Hold and breathe.'],
    anim: { props: [{ type: 'wall', at: 'hip', dx: -5.5 }], dur: 2, frames: [
      { t: 0, aL: [176, 180], aR: [176, 180], lL: [138, 186], lR: [138, 186] },
      { t: 0, aL: [177, 180], aR: [177, 180], lL: [139, 186], lR: [139, 186] },
    ] },
  },
  {
    id: 'mini-squat', name: 'Mini Squat', type: 'strength', mode: 'reps', reps: 12,
    primary: ['quads', 'glutes'], secondary: ['calves'],
    cues: ['Stand with feet hip-width, a hand on a counter for balance.', 'Push your hips back and bend to about 45° — a quarter squat.', 'Keep your knees over your toes.', 'Stand back up tall.'],
    anim: { dur: 1.2, frames: [
      { ...STAND, aL: [100, 92], aR: [100, 92] },
      { t: 18, aL: [92, 88], aR: [92, 88], lL: [140, 196, 90], lR: [140, 196, 90] },
    ] },
  },
  {
    id: 'step-up', name: 'Step-Up', type: 'strength', mode: 'reps', reps: 10, sided: true,
    primary: ['quads', 'glutes'], secondary: ['hamstrings', 'calves'],
    cues: ['Use a low step, 4 to 6 inches.', 'Place your whole foot on the step and press through the heel to stand up.', 'Bring the other foot up, then step down slowly with control.', 'Lead with the leg you\'re rebuilding.'],
    anim: { anchor: 'ankleR', steady: true, props: [{ type: 'box', at: 'ankleR', dx: 1.5, dy: 2.4, w: 14 }], dur: 1.4, frames: [
      { t: 8, aL: [168, 172], aR: [192, 186], lL: [180, 180], lR: [122, 188] },
      { t: 2, aL: [176, 178], aR: [184, 182], lR: [180, 180], lL: [196, 236, 200] },
    ] },
  },
  {
    id: 'db-step-up', name: 'Dumbbell Step-Up', type: 'weights', mode: 'reps', reps: 10, sets: 3, sided: true, weight: 15, equipment: 'Dumbbells',
    primary: ['quads', 'glutes'], secondary: ['hamstrings', 'calves'],
    cues: ['Hold a dumbbell in each hand, arms long at your sides.', 'Step onto an 8–12 inch box or stair with your whole foot.', 'Press through that heel to stand tall — don\'t push off the back foot.', 'Lower back down slowly with control.'],
    anim: { gear: { kind: 'db', axis: 'perp' }, anchor: 'ankleR', steady: true, props: [{ type: 'box', at: 'ankleR', dx: 1.5, dy: 2.4, w: 14 }], dur: 1.4, frames: [
      { t: 8, aL: [176, 178], aR: [182, 180], lL: [180, 180], lR: [118, 190] },
      { t: 2, aL: [178, 180], aR: [180, 180], lR: [180, 180], lL: [196, 236, 200] },
    ] },
  },
  {
    id: 'step-down', name: 'Step-Down', type: 'strength', mode: 'reps', reps: 8, sets: 3, sided: true,
    primary: ['quads'], secondary: ['glutes', 'calves'],
    cues: ['Stand on a low step on one leg, the other foot hanging off the front.', 'Bend the standing knee and lower slowly — count 3 seconds down.', 'Lightly tap the other heel to the floor, then stand back up.', 'Keep the standing knee in line with your toes; don\'t let it cave in.'],
    anim: { anchor: 'ankleR', steady: true, props: [{ type: 'box', at: 'ankleR', dx: -1.5, dy: 2.4, w: 9 }], dur: 1.8, hold: 0.2, frames: [
      { t: 2, aL: [110, 100], aR: [112, 102], lR: [180, 180], lL: [154, 174, 80], lift: 7 },
      { t: 22, aL: [98, 92], aR: [100, 94], lR: [130, 210], lL: [152, 172, 75] },
    ] },
  },
  {
    id: 'standing-hamstring-curl', name: 'Standing Hamstring Curl', type: 'strength', mode: 'reps', reps: 12, sided: true,
    primary: ['hamstrings'], secondary: ['calves'],
    cues: ['Stand tall with your hands on a wall or counter.', 'Bend one knee and bring your heel up toward your glutes.', 'Keep your thighs side by side.', 'Lower slowly over 3 seconds.'],
    anim: { anchor: 'ankleL', props: [{ type: 'wall', at: 'handR', dx: 1.2 }], dur: 1.6, frames: [
      { t: 4, aL: [96, 92], aR: [96, 92], lL: [180, 180], lR: [180, 180] },
      { t: 4, aL: [96, 92], aR: [96, 92], lL: [180, 180], lR: [184, 284, 250] },
    ] },
  },

  // ───────────── Balance ─────────────
  {
    id: 'single-leg-stand', name: 'Single-Leg Stand', type: 'strength', mode: 'time', duration: 30, sided: true,
    primary: ['calves', 'glutes'], secondary: ['abs'],
    cues: ['Stand barefoot near a wall in case you need it.', 'Lift one foot just off the floor.', 'Stand tall with a soft knee and eyes on a fixed spot.', 'Touch the wall only if you need to.'],
    anim: { anchor: 'ankleL', dur: 2.2, frames: [
      { t: 0, aL: [172, 176], aR: [190, 186], lL: [180, 180], lR: [168, 250, 210] },
      { t: 1, aL: [175, 178], aR: [188, 184], lL: [180, 180], lR: [166, 248, 208] },
    ] },
  },
  {
    id: 'single-leg-stand-eyes-closed', name: 'Single-Leg Stand, Eyes Closed', type: 'strength', mode: 'time', duration: 15, sided: true,
    primary: ['calves', 'glutes'], secondary: ['abs'],
    cues: ['Only try this once the eyes-open version is easy.', 'Stand right next to a wall.', 'Lift one foot, find your balance, then close your eyes.', 'Open them and touch the wall as soon as you wobble.'],
    anim: { anchor: 'ankleL', dur: 1.8, frames: [
      { t: 0, aL: [168, 172], aR: [194, 188], lL: [180, 180], lR: [168, 250, 210] },
      { t: 2, aL: [172, 176], aR: [190, 186], lL: [181, 180], lR: [166, 248, 208] },
    ] },
  },
  {
    id: 'tandem-walk', name: 'Tandem Walk', type: 'strength', mode: 'time', duration: 30,
    primary: ['calves'], secondary: ['glutes', 'abs'],
    cues: ['Walk in a straight line, heel touching toe with every step.', 'Arms out a little for balance.', 'Look ahead, not at your feet.', 'Go slowly — down a hallway and back.'],
    anim: { anchor: 'hip', steady: true, arrow: false, dur: 0.9, hold: 0.15, frames: [
      { t: 0, aL: [150, 160], aR: [150, 160], lR: [172, 182], lL: [188, 186, 110] },
      { t: 0, aL: [150, 160], aR: [150, 160], lL: [172, 182], lR: [188, 186, 110] },
    ] },
  },

  // ───────────── Court warm-up (pregame) ─────────────
  {
    id: 'lateral-leg-swing', name: 'Side-to-Side Leg Swings', type: 'stretch', mode: 'reps', reps: 10, sided: true,
    primary: ['adductors', 'glutes'], secondary: ['hipFlexors'],
    cues: ['Face a wall and rest your hands on it.', 'Swing one leg across in front of you, then out to the side.', 'Keep your hips square and your torso still.', 'Start small and let the range grow.'],
    anim: { view: 'front', anchor: 'ankleL', dur: 0.75, hold: 0.1, frames: [
      { t: 0, aL: [215, 135], aR: [145, 225], lL: [182, 180], lR: [206, 204] },
      { t: 0, aL: [215, 135], aR: [145, 225], lL: [182, 180], lR: [142, 144] },
    ] },
  },
  {
    id: 'walking-lunge', name: 'Shallow Walking Lunge', type: 'strength', mode: 'time', duration: 40,
    primary: ['quads', 'glutes'], secondary: ['hamstrings', 'hipFlexors'],
    cues: ['Step forward into a short, shallow lunge — no deeper than halfway.', 'Keep your front knee over your ankle.', 'Push off and step through with the other leg.', 'Smooth and controlled at half speed.'],
    anim: { dur: 0.9, frames: [
      { t: 2, aL: [190, 180], aR: [170, 175], lL: [184, 182], lR: [176, 180] },
      { t: 2, aL: [160, 150], aR: [200, 200], lR: [128, 178], lL: [210, 248, 168] },
    ] },
  },
  {
    id: 'side-shuffle', name: 'Side Shuffle', type: 'strength', mode: 'time', duration: 40,
    primary: ['glutes', 'adductors'], secondary: ['quads', 'calves'],
    cues: ['Get in a low athletic stance: knees bent, chest up.', 'Shuffle sideways without crossing or clicking your feet.', 'Push off the trailing foot.', 'Go both directions at half speed.'],
    anim: { view: 'front', anchor: 'hip', steady: true, dur: 0.32, hold: 0.05, frames: [
      { t: 0, aL: [200, 150], aR: [160, 210], lL: [200, 172], lR: [160, 188], lift: 0.4 },
      { t: 0, aL: [200, 150], aR: [160, 210], lL: [196, 168], lR: [164, 192], lift: 0.4 },
    ] },
  },
  {
    id: 'backpedal', name: 'Backpedal', type: 'strength', mode: 'time', duration: 40,
    primary: ['quads', 'calves'], secondary: ['hamstrings', 'glutes'],
    cues: ['Stay low with your weight on the balls of your feet.', 'Take quick, short steps backward.', 'Keep your chest over your knees and arms pumping.', 'Half speed — look over your shoulder now and then.'],
    anim: { anchor: 'hip', steady: true, dur: 0.32, hold: 0.05, frames: [
      { t: 12, aL: [140, 70], aR: [210, 130], lR: [150, 205, 120], lL: [206, 200, 140], lift: 0.5 },
      { t: 12, aR: [140, 70], aL: [210, 130], lL: [150, 205, 120], lR: [206, 200, 140], lift: 0.5 },
    ] },
  },
  {
    id: 'build-up-sprints', name: 'Build-Up Sprints', type: 'strength', mode: 'reps', reps: 4,
    primary: ['quads', 'hamstrings', 'glutes'], secondary: ['calves', 'hipFlexors'],
    cues: ['Run the length of the court — each rep is one length.', 'First at about 50%, then 75%, then 90%.', 'Drive your arms and stay tall.', 'Ease to a stop; walk back to start.'],
    anim: { anchor: 'hip', steady: true, dur: 0.34, hold: 0.04, frames: [
      { t: 12, aL: [130, 60], aR: [225, 150], lR: [118, 205, 120], lL: [212, 268, 220], lift: 1.5 },
      { t: 12, aR: [130, 60], aL: [225, 150], lL: [118, 205, 120], lR: [212, 268, 220], lift: 1.5 },
    ] },
  },
  {
    id: 'cut-and-stop', name: 'Cuts & Stops', type: 'strength', mode: 'reps', reps: 6,
    primary: ['quads', 'glutes'], secondary: ['adductors', 'calves'],
    cues: ['Jog a few steps, then plant and change direction.', 'Sink your hips and keep the knee over the foot as you plant.', 'Mix in a few quick stops.', 'Half speed only — this is a rehearsal, not a sprint.'],
    anim: { view: 'front', anchor: 'ankleR', dur: 0.7, frames: [
      { t: 0, aL: [200, 150], aR: [160, 210], lL: [186, 178], lR: [174, 182] },
      { t: -6, pv: 0, aL: [215, 160], aR: [165, 200], lL: [208, 176], lR: [160, 164] },
    ] },
  },
];
