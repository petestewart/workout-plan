/**
 * Exercise Details Database
 *
 * Equipment: Mikolo M4-2.0 Elite Smith Machine, Bench, Free Weights, Therapy Ball
 *
 * TEMPLATE — copy this block to add a new exercise:
 *
 *   'Exercise Name': {
 *     steps: [
 *       'Step 1 instruction',
 *       'Step 2 instruction',
 *       'Step 3 instruction',
 *     ],
 *     tips: [
 *       'Optional coaching cue or safety note',
 *     ],
 *     illustration: `<svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
 *       <!-- SVG paths here -->
 *     </svg>`,
 *   },
 *
 * RULES:
 *   - Key must exactly match the exercise text shown on the page (case-sensitive)
 *   - steps: required, array of strings, each one short imperative sentence
 *   - tips: optional, array of safety cues or form reminders
 *   - illustration: optional, inline SVG string
 *   - If no entry exists for an exercise, the modal shows a placeholder
 */

const EXERCISES = {

  // ──────────────────────────────────────────────
  // WARM UP / CARDIO
  // ──────────────────────────────────────────────

  'Incline walk or bike': {
    steps: [
      'Set treadmill to a moderate incline or use stationary bike',
      'Maintain an easy pace for 5-10 minutes',
      'Focus on loosening up hips and warming the legs',
    ],
    tips: [
      'Keep your breathing relaxed and conversational',
    ],
  },

  'Bike or walk': {
    steps: [
      'Use stationary bike or walk on treadmill at flat or low incline',
      'Easy pace for 5-10 minutes',
      'Goal is to raise body temperature, not fatigue',
    ],
  },

  'Cardio': {
    steps: [
      'Choose bike, treadmill walk, or rower',
      '5-10 minutes at easy to moderate effort',
    ],
  },

  'Incline walk': {
    steps: [
      'Set treadmill to moderate incline (6-10%)',
      'Walk at a brisk but comfortable pace',
      '10-15 minutes to finish the session',
    ],
  },

  'Easy cardio': {
    steps: [
      'Choose any low-impact cardio: walk, bike, or rower',
      '10-15 minutes at an easy pace',
    ],
  },

  'Steady cardio': {
    steps: [
      'Choose bike, treadmill, or rower',
      'Maintain a steady moderate pace for 10-15 minutes',
      'You should be able to hold a conversation',
    ],
  },

  'Foam roller warm-up': {
    steps: [
      'Roll out quads and IT bands for 30 seconds each side',
      'Roll upper back and thoracic spine for 30 seconds',
      'Roll calves and hamstrings for 30 seconds each side',
      'Finish with hip circles and arm circles to loosen joints',
    ],
    tips: [
      'Spend extra time on any tight spots \u2014 pause and breathe into them',
      'Keep movements slow and controlled, not fast',
    ],
  },

  'Dynamic warm-up circuit': {
    steps: [
      'Perform 20 jumping jacks to raise heart rate',
      'Do 10 bodyweight squats with arms reaching forward',
      'Perform 10 alternating leg swings (front to back) each side',
      'Do 10 hip circles each direction',
      'Finish with 5 inchworms with a brief hold at the bottom',
    ],
    tips: [
      'The goal is to raise body temperature and loosen joints, not fatigue',
      'Spend about 5 minutes total',
    ],
  },

  'Foam roller cooldown': {
    steps: [
      'Roll out all major muscle groups worked during the session',
      'Spend 30-60 seconds per area: quads, hamstrings, glutes, upper back',
      'Pause on any tender spots and breathe deeply',
      'Finish with gentle full-body stretching for 2-3 minutes',
    ],
    tips: [
      'Keep the rolling slow and deliberate \u2014 this is recovery, not punishment',
      'Total cooldown should be 5-10 minutes',
    ],
  },

  'Standing stretch sequence': {
    steps: [
      'Hold a hip flexor stretch for 30 seconds each side',
      'Perform a standing quad stretch for 30 seconds each side',
      'Do a standing hamstring stretch with foot on the bench for 30 seconds each side',
      'Finish with a chest doorway stretch and cross-body shoulder stretch, 20 seconds each',
    ],
    tips: [
      'Breathe deeply and do not force any stretch',
      'Hold each position steady \u2014 no bouncing',
    ],
  },

  // ──────────────────────────────────────────────
  // CORE ACTIVATION
  // ──────────────────────────────────────────────

  'Dead bug': {
    steps: [
      'Lie on your back with arms reaching toward ceiling',
      'Lift knees to 90 degrees over hips',
      'Slowly extend one arm overhead while extending the opposite leg',
      'Return to start and repeat on the other side',
    ],
    tips: [
      'Press your lower back flat into the floor throughout',
      'Move slowly \u2014 3 seconds out, 3 seconds back',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="95" x2="220" y2="95" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="60" cy="80" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="70" y1="80" x2="130" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="80" y1="80" x2="75" y2="45" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="95" y1="78" x2="100" y2="50" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="130" y1="82" x2="145" y2="60" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="145" y1="60" x2="155" y2="78" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="130" y1="84" x2="175" y2="88" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M75 48 L72 38" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDB)"/>
      <path d="M172 88 L185 90" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDB)"/>
      <defs><marker id="arrDB" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball dead bug': {
    steps: [
      'Lie on your back holding the therapy ball between your hands and knees',
      'Press the ball firmly \u2014 hands push down, knees push up',
      'Extend one arm overhead and the opposite leg out while keeping the ball held by the other hand and knee',
      'Return to center and switch sides',
    ],
    tips: [
      'The ball creates feedback \u2014 if you lose pressure, your core disengaged',
      'Keep your lower back glued to the floor',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="95" x2="220" y2="95" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="60" cy="80" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="70" y1="80" x2="130" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <circle cx="110" cy="62" r="12" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <line x1="80" y1="78" x2="100" y2="65" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="95" y1="78" x2="90" y2="45" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="130" y1="82" x2="120" y2="68" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="130" y1="84" x2="175" y2="88" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M90 48 L87 38" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBDB)"/>
      <path d="M172 88 L185 90" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBDB)"/>
      <defs><marker id="arrBDB" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball glute bridge march': {
    steps: [
      'Lie on your back with heels on top of the therapy ball',
      'Drive hips up into a bridge, squeezing glutes',
      'Slowly lift one foot off the ball and drive that knee toward your chest',
      'Replace the foot and lift the other \u2014 this is a slow march',
    ],
    tips: [
      'The ball will wobble \u2014 that is the point, your core must stabilize',
      'Keep hips level and high throughout the march',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="50" cy="88" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="59" y1="86" x2="85" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="85" y1="82" x2="125" y2="58" stroke="#e8e0d4" stroke-width="2.5"/>
      <circle cx="170" cy="85" r="16" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <line x1="125" y1="58" x2="157" y2="75" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="125" y1="60" x2="140" y2="42" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M138 45 L142 35" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBGM)"/>
      <line x1="70" y1="85" x2="65" y2="98" stroke="#a89f93" stroke-width="1.5"/>
      <defs><marker id="arrBGM" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Bird dog on ball': {
    steps: [
      'Place both hands on the therapy ball, knees on the floor',
      'Brace your core hard to stabilize on the unstable surface',
      'Extend your right arm forward and left leg back simultaneously',
      'Hold 2-3 seconds, return slowly, switch sides',
    ],
    tips: [
      'The ball makes this much harder \u2014 start with small ranges of motion',
      'If you wobble, narrow your focus to core tension',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="105" x2="220" y2="105" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="85" cy="65" r="18" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <circle cx="90" cy="38" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="98" y1="42" x2="155" y2="48" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="95" y1="44" x2="88" y2="52" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="145" y1="48" x2="140" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="98" y1="40" x2="55" y2="34" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="155" y1="48" x2="200" y2="44" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M58 34 L45 31" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBDOB)"/>
      <path d="M197 44 L210 42" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBDOB)"/>
      <defs><marker id="arrBDOB" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Weighted dead bug': {
    steps: [
      'Lie on your back holding a light dumbbell in each hand, arms reaching toward ceiling',
      'Lift knees to 90 degrees over hips',
      'Slowly extend one arm overhead with the dumbbell while extending the opposite leg',
      'Return to start and repeat on the other side',
    ],
    tips: [
      'The added weight makes your core work much harder to keep your back flat',
      'Start light \u2014 even 5 lb dumbbells make this significantly harder',
      'Press your lower back into the floor throughout',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="95" x2="220" y2="95" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="60" cy="80" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="70" y1="80" x2="130" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="80" y1="80" x2="75" y2="45" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="72" y="38" width="6" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <line x1="95" y1="78" x2="100" y2="50" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="130" y1="82" x2="145" y2="60" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="145" y1="60" x2="155" y2="78" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="130" y1="84" x2="175" y2="88" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M75 48 L72 38" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrWDB)"/>
      <path d="M172 88 L185 90" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrWDB)"/>
      <defs><marker id="arrWDB" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Plank dumbbell pull-through': {
    steps: [
      'Get into a push-up position with a dumbbell placed on the floor outside one hand',
      'Brace your core hard to resist rotation',
      'Reach under your body with the opposite hand and drag the dumbbell to the other side',
      'Place your hand back down, then repeat with the other arm',
    ],
    tips: [
      'Your hips should not rotate or sway \u2014 this is an anti-rotation exercise',
      'Widen your feet for more stability if needed',
      'Use a moderate weight \u2014 too heavy and form breaks down',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="65" cy="38" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="72" y1="45" x2="75" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="75" y1="55" x2="180" y2="62" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="180" y1="62" x2="200" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="108" y="78" width="8" height="12" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <line x1="75" y1="58" x2="108" y2="82" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M100 80 L115 80" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrPDP)"/>
      <defs><marker id="arrPDP" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball stir-the-pot': {
    steps: [
      'Place forearms on the therapy ball in a plank position, toes on the floor',
      'Brace your core as hard as possible',
      'Slowly move your forearms in small circles on the ball',
      'Do 5 circles clockwise, then 5 counter-clockwise',
    ],
    tips: [
      'Keep your hips from sagging or piking \u2014 stay in a straight line',
      'Smaller circles = more control, bigger circles = harder',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="105" x2="220" y2="105" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="80" cy="72" r="20" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <circle cx="75" cy="45" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="80" y1="52" x2="78" y2="58" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="78" y1="58" x2="165" y2="68" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="165" y1="68" x2="195" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <ellipse cx="80" cy="60" rx="8" ry="6" stroke="#d4a04a" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
      <path d="M88 58 L91 55" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrSTP)"/>
      <defs><marker id="arrSTP" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  // ──────────────────────────────────────────────
  // COMPOUND STRENGTH — LOWER BODY
  // ──────────────────────────────────────────────

  'Smith machine squat': {
    steps: [
      'Position the Smith bar across your upper back and unrack',
      'Set feet slightly forward of the bar, shoulder width apart',
      'Brace your core hard, then sit back and down into a squat',
      'Drive through your heels to stand, keeping core engaged throughout',
    ],
    tips: [
      'The Smith bar guides the path \u2014 focus on depth and core bracing',
      'Exhale on the way up, inhale on the way down',
      'Keep your chest tall and avoid rounding your back',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="55" y="5" width="6" height="130" rx="1" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="179" y="5" width="6" height="130" rx="1" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="55" y1="50" x2="185" y2="50" stroke="#a89f93" stroke-width="3"/>
      <circle cx="120" cy="38" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="120" y1="48" x2="118" y2="85" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="118" y1="85" x2="100" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="118" y1="85" x2="136" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="100" y1="110" x2="98" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="136" y1="110" x2="138" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="116" y1="55" x2="100" y2="50" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="124" y1="55" x2="140" y2="50" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M150 82 L150 65" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrSMS)"/>
      <defs><marker id="arrSMS" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Bulgarian split squat with dumbbells': {
    steps: [
      'Place your rear foot on the bench behind you, laces down',
      'Hold a dumbbell in each hand at your sides',
      'Brace your core and lower until your front thigh is parallel to the floor',
      'Drive through the front heel to stand back up',
      'Complete all reps on one side, then switch',
    ],
    tips: [
      'Keep your front knee tracking over your toes, not caving inward',
      'Your torso stays upright \u2014 core does the stabilizing work',
      'If balance is tough, start with bodyweight only',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="150" y="105" width="55" height="12" rx="3" fill="#3a332b" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="105" cy="30" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="105" y1="40" x2="105" y2="80" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="105" y1="80" x2="85" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="85" y1="110" x2="82" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="105" y1="80" x2="135" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="135" y1="100" x2="160" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="100" y1="48" x2="88" y2="82" stroke="#e8e0d4" stroke-width="1.5"/>
      <rect x="84" y="80" width="7" height="12" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <line x1="110" y1="48" x2="122" y2="82" stroke="#e8e0d4" stroke-width="1.5"/>
      <rect x="119" y="80" width="7" height="12" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <path d="M70 78 L70 95" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBSS)"/>
      <defs><marker id="arrBSS" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable squat to row': {
    steps: [
      'Set both cables to low position and hold handles',
      'Stand facing the machine, arms extended',
      'Squat down while keeping arms straight',
      'At the bottom of the squat, pull handles to your ribcage in a row',
      'Hold the row for a beat, then extend arms and stand up',
    ],
    tips: [
      'Rowing at the bottom of the squat demands serious core bracing under load',
      'Keep your chest tall during the row \u2014 do not round forward',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="120" x2="90" y2="80" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="110" cy="48" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="110" y1="58" x2="108" y2="88" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="108" y1="88" x2="90" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="108" y1="88" x2="126" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="90" y1="110" x2="88" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="126" y1="110" x2="128" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="108" y1="65" x2="90" y2="80" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="108" y1="65" x2="90" y2="62" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M95 62 L105 62" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCSR)"/>
      <path d="M128 85 L128 68" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCSR)"/>
      <defs><marker id="arrCSR" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable squat to press': {
    steps: [
      'Set cables to low position and hold handles at shoulder height',
      'Squat down with handles at your shoulders',
      'As you drive up from the squat, press handles overhead',
      'Lower handles back to shoulders as you descend into the next squat',
    ],
    tips: [
      'This is a full-body compound \u2014 legs, shoulders, and core all work',
      'The press should be powered by your leg drive, not just your arms',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="115" x2="95" y2="55" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="110" cy="48" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="110" y1="58" x2="108" y2="88" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="108" y1="88" x2="90" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="108" y1="88" x2="126" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="90" y1="110" x2="88" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="126" y1="110" x2="128" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="106" y1="60" x2="95" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="114" y1="60" x2="125" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="95" y1="55" x2="98" y2="25" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="125" y1="55" x2="122" y2="25" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M98 32 L98 20" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCSP2)"/>
      <path d="M122 32 L122 20" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCSP2)"/>
      <defs><marker id="arrCSP2" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Bench step-up to knee drive': {
    steps: [
      'Stand facing the bench with dumbbells at your sides',
      'Step up onto the bench with one foot, driving through the heel',
      'At the top, drive the trailing knee up toward your chest',
      'Step down with control and repeat on the same side',
    ],
    tips: [
      'The knee drive at the top fires your hip flexors and demands core stability',
      'Do not push off the back foot \u2014 all the work comes from the front leg',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="80" y="105" width="55" height="15" rx="3" fill="#3a332b" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="115" cy="28" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="38" x2="115" y2="75" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="115" y1="75" x2="108" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="75" x2="130" y2="55" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="108" y1="105" x2="105" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="110" y1="48" x2="98" y2="72" stroke="#e8e0d4" stroke-width="1.5"/>
      <line x1="120" y1="48" x2="132" y2="72" stroke="#e8e0d4" stroke-width="1.5"/>
      <path d="M132 58 L135 48" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBSK)"/>
      <defs><marker id="arrBSK" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Bench step-up to overhead press': {
    steps: [
      'Hold dumbbells at shoulder height, facing the bench',
      'Step up onto the bench with one foot, driving through the heel',
      'At the top, press the dumbbells overhead as you stand tall',
      'Lower dumbbells to shoulders, step down with control',
    ],
    tips: [
      'This combines unilateral leg strength with an overhead press \u2014 total body',
      'Brace your core before pressing to protect your lower back',
    ],
  },

  'Dumbbell step-up to overhead press': {
    steps: [
      'Hold dumbbells at shoulder height, stand facing the bench',
      'Step up with one foot, pressing through the heel',
      'At the top, press both dumbbells overhead',
      'Lower dumbbells, step down, alternate legs each rep',
    ],
    tips: [
      'Every rep demands single-leg balance, core bracing, and overhead strength',
      'Keep your ribs down when pressing \u2014 do not flare your lower back',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="80" y="105" width="55" height="15" rx="3" fill="#3a332b" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="115" cy="22" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="32" x2="115" y2="72" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="115" y1="72" x2="108" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="108" y1="105" x2="105" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="72" x2="130" y2="115" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="108" y1="40" x2="95" y2="12" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="122" y1="40" x2="135" y2="12" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="91" y="6" width="8" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <rect x="131" y="6" width="8" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <path d="M95 18 L95 8" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDSP)"/>
      <path d="M135 18 L135 8" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDSP)"/>
      <defs><marker id="arrDSP" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Dumbbell thruster': {
    steps: [
      'Hold dumbbells at shoulder height, feet shoulder width apart',
      'Squat down until thighs are parallel, core braced',
      'Drive explosively out of the squat and press dumbbells overhead in one motion',
      'Lower dumbbells to shoulders as you descend into the next squat',
    ],
    tips: [
      'This is the king of compound movements \u2014 legs drive the press',
      'Keep elbows high during the squat so the dumbbells stay at your shoulders',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="85" cy="48" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="85" y1="58" x2="83" y2="88" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="83" y1="88" x2="68" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="83" y1="88" x2="98" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="68" y1="110" x2="66" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="98" y1="110" x2="100" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="80" y1="60" x2="72" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="90" y1="60" x2="98" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="68" y="50" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <rect x="95" y="50" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <path d="M120 70 L145 70" stroke="#a89f93" stroke-width="2" marker-end="url(#arrDT)"/>
      <circle cx="170" cy="25" r="10" stroke="#d4a04a" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="170" y1="35" x2="170" y2="85" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="170" y1="85" x2="160" y2="135" stroke="#a89f93" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="170" y1="85" x2="180" y2="135" stroke="#a89f93" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="165" y1="40" x2="157" y2="12" stroke="#a89f93" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="175" y1="40" x2="183" y2="12" stroke="#a89f93" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="153" y="6" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1" fill="none" stroke-dasharray="3 2"/>
      <rect x="180" y="6" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1" fill="none" stroke-dasharray="3 2"/>
      <defs><marker id="arrDT" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#a89f93"/></marker></defs>
    </svg>`,
  },

  'Smith machine hip thrust': {
    steps: [
      'Sit on the floor with your upper back against the bench',
      'Roll the Smith bar over your hips (use a pad for comfort)',
      'Plant feet flat on the floor, shoulder width apart',
      'Brace your core and drive hips up by squeezing glutes',
      'Pause at the top for 2 seconds, then lower with control',
    ],
    tips: [
      'Your chin should tuck slightly at the top \u2014 look at your knees, not the ceiling',
      'The Smith bar path keeps you locked in \u2014 focus entirely on the glute squeeze',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="105" x2="220" y2="105" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="40" y="60" width="50" height="12" rx="3" fill="#3a332b" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="30" y="5" width="6" height="100" rx="1" stroke="#4a4238" stroke-width="1"/>
      <rect x="185" y="5" width="6" height="100" rx="1" stroke="#4a4238" stroke-width="1"/>
      <circle cx="72" cy="52" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="78" y1="58" x2="90" y2="62" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="90" y1="62" x2="135" y2="48" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="30" y1="55" x2="191" y2="55" stroke="#a89f93" stroke-width="3"/>
      <line x1="135" y1="48" x2="155" y2="80" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="155" y1="80" x2="155" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M115 52 L115 38" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrHT)"/>
      <defs><marker id="arrHT" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable reverse lunge to row': {
    steps: [
      'Set cable to chest height, stand facing the machine holding a handle',
      'Step one foot back into a reverse lunge',
      'As you drive back to standing, pull the cable into a single-arm row',
      'Return the handle, then lunge again \u2014 complete all reps on one side, then switch',
    ],
    tips: [
      'The lunge-to-row forces your core to resist rotation under load',
      'Stand tall between reps \u2014 reset your brace each time',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="65" x2="100" y2="65" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="115" cy="30" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="40" x2="115" y2="78" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="112" y1="55" x2="100" y2="65" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="78" x2="100" y2="108" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="100" y1="108" x2="98" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="78" x2="145" y2="115" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="145" y1="115" x2="150" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M105 65 L112 60" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCLR)"/>
      <path d="M142 80 L152 95" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCLR)"/>
      <defs><marker id="arrCLR" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball wall squat with dumbbell press': {
    steps: [
      'Place the therapy ball between your lower back and the wall',
      'Hold dumbbells at shoulder height, feet slightly forward',
      'Squat down, rolling the ball down the wall, until thighs are parallel',
      'As you stand back up, press the dumbbells overhead',
      'Lower dumbbells to shoulders as you descend into the next squat',
    ],
    tips: [
      'The ball supports your back while you build squat-to-press coordination',
      'Keep your core tight throughout \u2014 the wall helps but does not do the work',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="190" y1="5" x2="190" y2="135" stroke="#4a4238" stroke-width="2"/>
      <circle cx="172" cy="78" r="16" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <circle cx="145" cy="48" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="145" y1="58" x2="158" y2="85" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="158" y1="85" x2="138" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="138" y1="110" x2="135" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="158" y1="85" x2="165" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="165" y1="110" x2="168" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="140" y1="60" x2="125" y2="35" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="150" y1="60" x2="165" y2="35" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="121" y="28" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <rect x="162" y="28" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <path d="M125 35 L125 22" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBWS)"/>
      <defs><marker id="arrBWS" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  // ──────────────────────────────────────────────
  // COMPOUND STRENGTH — UPPER BODY
  // ──────────────────────────────────────────────

  'Cable chest press to lunge': {
    steps: [
      'Set cables to chest height, stand between the pulleys holding handles at chest',
      'Step forward into a lunge with one foot as you press the handles forward simultaneously',
      'Hold the lunge and press for a beat, then push back to standing and return handles to chest',
      'Alternate which leg lunges forward each rep',
    ],
    tips: [
      'The lunge-to-press makes this a full-body compound \u2014 chest, legs, and core all fire together',
      'Keep your core braced to resist the cable pulling you backward during the lunge',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="60" x2="90" y2="65" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="105" cy="32" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="105" y1="42" x2="105" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="102" y1="60" x2="155" y2="58" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="105" y1="82" x2="80" y2="115" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="80" y1="115" x2="75" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="105" y1="82" x2="135" y2="115" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="135" y1="115" x2="138" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M130 58 L150 58" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCCPL)"/>
      <path d="M128 95 L140 108" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCCPL)"/>
      <defs><marker id="arrCCPL" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable chest press': {
    steps: [
      'Set cables to chest height, stand in a split stance between the pulleys',
      'Hold handles at chest level, elbows bent',
      'Brace your core hard in the split stance and press handles forward',
      'Slowly return to chest with control',
    ],
    tips: [
      'The split stance forces your core to resist rotation \u2014 feel that anti-rotation',
      'Switch which foot is forward each set for balance',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="60" x2="90" y2="65" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="105" cy="32" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="105" y1="42" x2="105" y2="92" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="102" y1="60" x2="90" y2="65" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="102" y1="60" x2="155" y2="60" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="105" y1="92" x2="90" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="105" y1="92" x2="120" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M120 60 L148 60" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCCP)"/>
      <defs><marker id="arrCCP" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable lat pulldown': {
    steps: [
      'Sit at the lat pulldown station and grip the bar or handles',
      'Brace your core and pull the bar down toward your upper chest',
      'Squeeze your lats at the bottom for 1 second',
      'Slowly return the bar overhead with control',
    ],
    tips: [
      'Engage your core to resist arching \u2014 your abs work to stabilize your spine',
      'Think about driving your elbows down into your pockets',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="130" x2="220" y2="130" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="80" y1="15" x2="160" y2="15" stroke="#4a4238" stroke-width="2"/>
      <line x1="120" y1="5" x2="120" y2="15" stroke="#4a4238" stroke-width="2"/>
      <line x1="120" y1="15" x2="120" y2="35" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="85" y1="55" x2="155" y2="55" stroke="#a89f93" stroke-width="2"/>
      <circle cx="120" cy="48" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="120" y1="58" x2="120" y2="105" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="115" y1="65" x2="88" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="125" y1="65" x2="152" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="120" y1="105" x2="105" y2="130" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="120" y1="105" x2="135" y2="130" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M120 38 L120 50" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCLP)"/>
      <defs><marker id="arrCLP" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Dumbbell reverse lunge to curl': {
    steps: [
      'Hold dumbbells at your sides, standing tall',
      'Step one foot back into a reverse lunge',
      'As you drive back to standing, curl both dumbbells up',
      'Lower dumbbells and step the other foot back',
    ],
    tips: [
      'The lunge-to-curl demands core stability to prevent swaying',
      'Control the curl \u2014 do not swing the dumbbells',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="100" cy="28" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="100" y1="38" x2="100" y2="78" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="100" y1="78" x2="85" y2="108" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="85" y1="108" x2="82" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="100" y1="78" x2="130" y2="115" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="130" y1="115" x2="135" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="96" y1="50" x2="88" y2="42" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="104" y1="50" x2="112" y2="42" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="84" y="36" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <rect x="109" y="36" width="7" height="10" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <path d="M88 45 L90 38" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDLC)"/>
      <path d="M127 118 L138 125" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrDLC)"/>
      <defs><marker id="arrDLC" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Dumbbell reverse lunge to curl to press': {
    steps: [
      'Hold dumbbells at your sides, standing tall',
      'Step one foot back into a reverse lunge',
      'As you drive to standing, curl dumbbells to shoulders',
      'At the top, press the dumbbells overhead',
      'Lower dumbbells, step the other foot back \u2014 lunge, curl, press',
    ],
    tips: [
      'Three movements chained together \u2014 your core works throughout',
      'Keep reps controlled, not rushed',
    ],
  },

  'Spiderman push-up': {
    steps: [
      'Start in a standard push-up position, hands shoulder-width apart on the floor',
      'As you lower into the push-up, bring one knee up toward the same-side elbow',
      'Push back up while returning the leg to the starting position',
      'Alternate legs each rep',
    ],
    tips: [
      'The knee drive adds hip flexor and oblique work to each rep',
      'Keep your hips level \u2014 resist the urge to rotate toward the driving knee',
      'Go slow and controlled \u2014 this is harder than it looks',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="65" cy="38" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="72" y1="45" x2="75" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="75" y1="55" x2="175" y2="62" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="175" y1="62" x2="200" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="175" y1="64" x2="140" y2="52" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M145 52 L135 50" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrSPU)"/>
      <path d="M65 42 L65 52" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrSPU)"/>
      <defs><marker id="arrSPU" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Decline Spiderman push-up': {
    steps: [
      'Place your feet on the bench and hands on the floor in a push-up position',
      'As you lower into the push-up, bring one knee toward the same-side elbow',
      'Push back up while returning the leg to the bench',
      'Alternate legs each rep',
    ],
    tips: [
      'The decline angle increases chest and shoulder demand on top of the core work',
      'Keep your hips from sagging \u2014 the elevated feet make this harder to maintain',
    ],
  },

  'Ball push-up': {
    steps: [
      'Place both hands on the therapy ball, arms straight, in a push-up position',
      'Brace your core hard to stabilize on the unstable surface',
      'Lower your chest toward the ball with control',
      'Press back up to the starting position',
    ],
    tips: [
      'Your entire core fires to keep you from falling off the ball',
      'If too hard, start with the ball against a wall for partial stability',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="72" cy="72" r="18" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <circle cx="70" cy="38" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="75" y1="46" x2="72" y2="58" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="72" y1="58" x2="180" y2="68" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="180" y1="68" x2="200" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M70 42 L70 52" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBPU)"/>
      <defs><marker id="arrBPU" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball push-up with rotation': {
    steps: [
      'Start in a push-up position with hands on the therapy ball',
      'Perform a push-up, then at the top rotate to one side',
      'Extend one arm toward the ceiling in a T-shape, balancing on the ball with one hand',
      'Return to push-up position and repeat on the other side',
    ],
    tips: [
      'The rotation adds an anti-rotation core demand on top of the push-up',
      'Move slowly \u2014 speed is not the goal here',
    ],
  },

  'Ball hamstring curl': {
    steps: [
      'Lie on your back with heels on top of the therapy ball',
      'Lift hips into a bridge position, squeezing glutes',
      'Pull the ball toward you by curling your heels to your glutes',
      'Extend legs back out with control, keeping hips high',
    ],
    tips: [
      'Your core and glutes must stay engaged to keep hips from dropping',
      'This is harder than it looks \u2014 slow down if you lose form',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="40" cy="85" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="49" y1="83" x2="75" y2="80" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="75" y1="80" x2="120" y2="55" stroke="#e8e0d4" stroke-width="2.5"/>
      <circle cx="165" cy="75" r="18" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <line x1="120" y1="55" x2="150" y2="65" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="120" y1="57" x2="140" y2="85" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="140" y1="85" x2="150" y2="72" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M155 62 L145 72" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBHC)"/>
      <defs><marker id="arrBHC" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  // ──────────────────────────────────────────────
  // CORE FINISHERS
  // ──────────────────────────────────────────────

  'Plank rollout': {
    steps: [
      'Kneel on the floor and place your forearms on the therapy ball or foam roller',
      'Brace your core and slowly roll forward by extending your arms',
      'Go as far as you can without your hips sagging or back arching',
      'Pull back to the starting position using your abs',
    ],
    tips: [
      'The therapy ball adds more instability, the foam roller rolls straighter \u2014 both work',
      'Keep your glutes squeezed to protect your lower back',
    ],
  },

  'Ball plank rollout': {
    steps: [
      'Kneel on the floor and place your forearms on the therapy ball',
      'Brace your core and slowly roll the ball forward by extending your arms',
      'Go as far as you can without your hips sagging or back arching',
      'Pull the ball back to the starting position using your abs',
    ],
    tips: [
      'This is an ab wheel replacement \u2014 the ball adds instability',
      'Keep your glutes squeezed to protect your lower back',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="105" cy="62" r="20" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <circle cx="75" cy="42" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="82" y1="48" x2="92" y2="52" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="92" y1="52" x2="160" y2="65" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="160" y1="65" x2="165" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="160" y1="65" x2="175" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M108 50 L125 48" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBPR)"/>
      <defs><marker id="arrBPR" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable Pallof press with reverse lunge': {
    steps: [
      'Set cable to chest height and stand sideways to the machine',
      'Hold the handle at your chest with both hands',
      'Step the far leg back into a reverse lunge while pressing the handle straight out',
      'Hold the lunge and press for 2 seconds, resisting rotation',
      'Drive back to standing while returning handle to chest',
      'Complete all reps on one side, then turn around and repeat',
    ],
    tips: [
      'The lunge makes this a full compound \u2014 legs, core anti-rotation, and balance all at once',
      'The cable pulls you sideways while the lunge challenges your balance \u2014 brace hard',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="65" x2="100" y2="65" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="115" cy="35" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="45" x2="115" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="115" y1="62" x2="165" y2="62" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="82" x2="100" y2="110" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="100" y1="110" x2="98" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="82" x2="150" y2="118" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="150" y1="118" x2="155" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M140 62 L160 62" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrPFL)"/>
      <path d="M142 100 L152 112" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrPFL)"/>
      <defs><marker id="arrPFL" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable Pallof press': {
    steps: [
      'Set cable to chest height and stand sideways to the machine',
      'Hold the handle at your chest with both hands',
      'Press the handle straight out in front of you',
      'Hold for 2 seconds, resisting the rotation',
      'Return to chest and repeat',
    ],
    tips: [
      'Your body should not rotate \u2014 that is the whole point',
      'Brace your core as if someone is about to push you',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="65" x2="100" y2="65" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="115" cy="35" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="45" x2="115" y2="95" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="115" y1="62" x2="100" y2="65" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="62" x2="165" y2="62" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="115" y1="95" x2="105" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="95" x2="125" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M140 62 L160 62" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrPF)"/>
      <defs><marker id="arrPF" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Cable woodchop': {
    steps: [
      'Set cable to high position, stand sideways to the machine',
      'Grab the handle with both hands above the shoulder closest to the machine',
      'Rotate your torso and pull the handle diagonally down across your body',
      'Finish with hands outside the opposite knee',
      'Return with control and repeat, then switch sides',
    ],
    tips: [
      'The power comes from your core rotation, not your arms',
      'Keep your hips relatively stable \u2014 the rotation is in your torso',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <rect x="15" y="10" width="12" height="125" rx="2" stroke="#4a4238" stroke-width="1.5"/>
      <line x1="27" y1="30" x2="95" y2="38" stroke="#a89f93" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="115" cy="35" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="115" y1="45" x2="115" y2="95" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="112" y1="50" x2="95" y2="38" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="95" y1="38" x2="155" y2="110" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="115" y1="95" x2="105" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="115" y1="95" x2="125" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <path d="M135 82 L150 102" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrCW)"/>
      <defs><marker id="arrCW" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Side plank': {
    steps: [
      'Lie on your side with elbow under your shoulder',
      'Stack or stagger your feet',
      'Lift hips off the ground to form a straight line',
      'Hold for 20-30 seconds, then switch sides',
    ],
    tips: [
      'Keep your hips from sagging or piking',
    ],
    illustration: `<svg viewBox="0 0 240 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="220" y2="100" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="70" cy="28" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="75" y1="36" x2="85" y2="55" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="85" y1="55" x2="85" y2="100" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="85" y1="55" x2="155" y2="65" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="155" y1="65" x2="195" y2="100" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="80" y1="50" x2="190" y2="72" stroke="#d4a04a" stroke-width="1" stroke-dasharray="6 4"/>
    </svg>`,
  },

  'Side plank on ball': {
    steps: [
      'Place your forearm on the therapy ball, lying on your side',
      'Stack your feet and lift hips to form a straight line',
      'Hold for 15-30 seconds, then switch sides',
    ],
    tips: [
      'The unstable ball makes this dramatically harder for your obliques',
      'Start with shorter holds and build up',
    ],
  },

  'Ball Russian twist': {
    steps: [
      'Sit on the floor with knees bent, holding the therapy ball at your chest',
      'Lean back slightly so your core is engaged',
      'Rotate your torso to one side, touching the ball to the floor',
      'Rotate to the other side \u2014 that is one rep',
    ],
    tips: [
      'Keep your chest tall \u2014 the rotation comes from your obliques, not rounding forward',
      'For more challenge, lift your feet off the floor',
    ],
    illustration: `<svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="105" x2="220" y2="105" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="120" cy="40" r="9" stroke="#d4a04a" stroke-width="2"/>
      <line x1="120" y1="49" x2="120" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="120" y1="82" x2="100" y2="105" stroke="#e8e0d4" stroke-width="2"/>
      <circle cx="95" cy="62" r="12" stroke="#6a9a5a" stroke-width="1.5" fill="rgba(106,154,90,0.15)"/>
      <line x1="115" y1="58" x2="98" y2="58" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="98" y1="58" x2="145" y2="62" stroke="#a89f93" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M85 55 L75 50" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBRT)"/>
      <path d="M138 62 L148 65" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrBRT)"/>
      <defs><marker id="arrBRT" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

  'Ball pike': {
    steps: [
      'Start in a plank position with your shins on the therapy ball',
      'Brace your core and lift your hips toward the ceiling',
      'Pull the ball toward your hands by piking your body into an inverted V',
      'Lower with control back to plank',
    ],
    tips: [
      'Keep your legs as straight as possible during the pike',
      'This is an advanced core exercise \u2014 start with small range of motion',
    ],
  },

  'Ball jackknife': {
    steps: [
      'Start in a plank with shins on the therapy ball',
      'Brace your core and tuck your knees toward your chest',
      'The ball rolls forward as you crunch your knees in',
      'Extend legs back to plank with control',
    ],
    tips: [
      'Easier than a ball pike but still very effective for lower abs',
      'Keep your shoulders directly over your hands',
    ],
  },

  'Suitcase carry': {
    steps: [
      'Hold a dumbbell in one hand at your side',
      'Stand tall and walk slowly for 20-30 steps',
      'Switch hands and repeat',
    ],
    tips: [
      'Do not lean to the loaded side \u2014 stay perfectly upright',
      'This is an anti-lateral-flexion core exercise',
    ],
    illustration: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="135" x2="220" y2="135" stroke="#4a4238" stroke-width="1.5"/>
      <circle cx="120" cy="22" r="10" stroke="#d4a04a" stroke-width="2"/>
      <line x1="120" y1="32" x2="120" y2="82" stroke="#e8e0d4" stroke-width="2.5"/>
      <line x1="116" y1="45" x2="105" y2="78" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="124" y1="45" x2="138" y2="78" stroke="#e8e0d4" stroke-width="2"/>
      <rect x="134" y="78" width="8" height="14" rx="2" stroke="#a89f93" stroke-width="1.5" fill="#3a332b"/>
      <line x1="120" y1="82" x2="108" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="120" y1="82" x2="132" y2="135" stroke="#e8e0d4" stroke-width="2"/>
      <line x1="120" y1="10" x2="120" y2="135" stroke="#d4a04a" stroke-width="1" stroke-dasharray="6 4" opacity="0.4"/>
      <path d="M155 120 L175 120" stroke="#d4a04a" stroke-width="1.5" marker-end="url(#arrSC)"/>
      <defs><marker id="arrSC" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#d4a04a"/></marker></defs>
    </svg>`,
  },

};
