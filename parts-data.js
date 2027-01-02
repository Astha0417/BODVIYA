/* Names, colours and text for every body part */
(function (BV) {

/* ---------- body part content ---------- */
const PARTS = [
  ['brain', 'Brain', 'The control centre of your body.', 'Controls thought, memory, senses and movement.', 'It has roughly 86 billion neurons.', 'Sleep well, stay active and keep learning.', 'yoga', 'wave', 'Light pulses show activity (illustrative).'],
  ['heart', 'Heart', 'The powerhouse of your body.', 'Pumps blood throughout your body.', 'Your heart beats around 100,000 times a day.', 'Exercise regularly and eat a balanced diet.', 'move', 'beat', 'Beating animation.'],
  ['lungs', 'Lungs', 'Every breath starts here.', 'Bring oxygen into the blood and remove carbon dioxide.', 'The right lung has three lobes, the left has two.', 'Avoid tobacco smoke and polluted air.', 'yoga', 'breathe', 'Breathing animation.'],
  ['liver', 'Liver', 'Your busy processing plant.', 'Processes nutrients, makes bile and breaks down drugs and toxins.', 'It can regrow after part of it is removed.', 'Limit alcohol and never exceed medicine doses.', 'meds', 'wave', ''],
  ['stomach', 'Stomach', 'Where protein digestion begins.', 'Mixes food with acid and enzymes.', 'A mucus layer protects it from its own acid.', 'Eat at regular times and notice trigger foods.', 'food', 'churn', 'Churning animation.'],
  ['intestines', 'Intestines', 'The long road of digestion.', 'Absorb nutrients and water.', 'Trillions of gut microbes live mainly in the large intestine.', 'Eat fibre: vegetables, fruit, pulses and whole grains.', 'food', 'peristalsis', 'Moving wave shows peristalsis.'],
  ['kidneys', 'Kidneys', 'Your natural filters.', 'Filter blood, balance water and salts, make urine.', 'They filter roughly 180 litres of fluid a day.', 'Stay hydrated; check blood pressure and sugar.', 'food', 'wave', 'Moving light shows flow (illustrative).'],
  ['pancreas', 'Pancreas', 'Digestion and blood sugar.', 'Makes digestive enzymes and hormones such as insulin.', 'It sits behind the stomach.', 'Keep a healthy weight and limit sugary drinks.', 'food', 'wave', ''],
  ['spleen', 'Spleen', 'A quiet guardian.', 'Filters blood and supports immunity.', 'A person can live without a spleen, with extra infection care.', 'Keep vaccinations up to date.', 'research', 'wave', ''],
  ['eyes', 'Eye', 'Your window to the world.', 'Focuses light on the retina, which sends signals to the brain.', 'Six muscles move each eye.', 'Take screen breaks: look far away every 20 minutes.', 'research', 'look', 'The eye looks around.'],
  ['teeth', 'Teeth & Jaw', 'The first step of digestion.', 'Cut and grind food and help you speak.', 'Adults can have up to 32 teeth.', 'Brush twice a day and visit a dentist.', 'food', 'spin', ''],
  ['skull', 'Skull', 'A helmet made of bone.', 'Protects the brain and shapes the face.', 'Most skull bones are joined by fixed joints called sutures.', 'Wear a helmet on two-wheelers.', 'research', 'spin', ''],
  ['spine', 'Spine', 'Your central pillar.', 'Supports the body and protects the spinal cord.', 'Discs between vertebrae act as cushions.', 'Take sitting breaks and strengthen your core.', 'yoga', 'spin', ''],
  ['ribcage', 'Rib Cage', 'Armour for heart and lungs.', 'Protects chest organs and moves when you breathe.', 'Most people have 12 pairs of ribs.', 'Sit tall and practise deep breathing.', 'yoga', 'breathe', 'Breathing animation.'],
  ['hand', 'Hand', 'Built for precision.', 'Grips, feels and makes fine movements.', 'Each hand has 27 bones.', 'Rest your hands during long typing.', 'gym', 'spin', 'Rotating model; fingers do not bend.'],
  ['foot', 'Foot', 'Your foundation.', 'Supports weight, balance and walking.', 'Each foot has 26 bones.', 'Wear well-fitting footwear.', 'move', 'spin', 'Rotating model.']
].map(([key, name, tag, func, fact, tip, more, anim, note]) => ({ key, name, tag, func, fact, tip, more, anim, note }));

const COLOR = { brain: 0xc77dff, stem: 0x9d7bff, heart: 0xb3243c, artery: 0xe8404f, vein: 0x3f6fe0, lungs: 0xe59aac, airway: 0xd8e6f0,
  liver: 0x9c4436, bile: 0x6fa653, stomach: 0xe89a72, tube: 0xcf8a80, intestines: 0xe79b86, colon: 0xc9806a, kidneys: 0xa8404e,
  pancreas: 0xe6b866, spleen: 0x8e3a66, white: 0xe9eef5, nerve: 0xffd166, tooth: 0xf7f4e8, gum: 0xd96b7c, bone: 0xe6ddc6, disc: 0x8fd3e8,
  muscle: 0xb8404c, muscles: 0xb8404c, skeleton: 0xe6ddc6, liverOrgan: 0x9c4436 };

Object.assign(BV, { PARTS, COLOR });
})(window.BV = window.BV || {});
