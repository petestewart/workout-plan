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
 *     youtube: 'VIDEO_ID',
 *   },
 *
 * RULES:
 *   - Key must exactly match the exercise text shown on the page (case-sensitive)
 *   - steps: required, array of strings, each one short imperative sentence
 *   - tips: optional, array of safety cues or form reminders
 *   - youtube: optional, YouTube video ID for embedded demo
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
    youtube: 'Jl-9x8DKmkQ',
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
    youtube: 'GCzecFateXc',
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
    youtube: 'zUu0zs9WeSg',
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
    youtube: 'XewzQ9MRDh8',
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
    youtube: 'eEhoSeBFoBk',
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
    youtube: 'VBpNAHGRAFQ',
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
    youtube: '_zcNYPRfqSo',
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
    youtube: 'ueu0PsYSbiQ',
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
    youtube: 'CPm1FtiVvaU',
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
    youtube: 'iXtAv61NEIo',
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
    youtube: '3h8_DwH061Q',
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
    youtube: 'BtfMX4WqUBo',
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
    youtube: 'uqI3GVwfToU',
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
    youtube: 'WNmE5PqDze4',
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
    youtube: 'WOSdJzdrSEM',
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
    youtube: 'fe4JN3BrlsY',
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
    youtube: 'AfUBZg7_lDQ',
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
    youtube: '6lkDCqFKBjs',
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
    youtube: 'JQnNas11CQo',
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
    youtube: 'Nbbyv-nngVc',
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
    youtube: 'TYRvj6U_ZWM',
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
    youtube: 'sEi4Db2RlBs',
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
    youtube: 'wu9FLv0LS8Y',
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
    youtube: 'n4CEULDvATA',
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
    youtube: 'iKrKgWR9wbY',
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
    youtube: 'HLGYnq_SuD8',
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
    youtube: 'HLGYnq_SuD8',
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
    youtube: 'C6vCa3Y-0hw',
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
    youtube: 'C6vCa3Y-0hw',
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
    youtube: 'ZFnBwlPCQtY',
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
    youtube: 'ZFnBwlPCQtY',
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
    youtube: 'OOUtV11bSa8',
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
    youtube: 'A3uK5TPzHq8',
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
    youtube: 'Gg4o745td04',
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
    youtube: '4LkeU468Xds',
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
    youtube: 'SFJprbDnaS0',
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
    youtube: '0VWnOjUO7ks',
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
    youtube: 'YlF9mvIOo8I',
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
    youtube: '2iU6Ry89evI',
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
    youtube: '9V9csctSKj0',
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
    youtube: 'vo3csqN6rpo',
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
    youtube: 'h3fYOyVj1DM',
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
    youtube: '2BKmOGjE-d0',
  },

};
