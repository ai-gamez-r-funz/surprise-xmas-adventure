// Silent Bite: who is who, what the clues say, and every line of dialogue.
export const SUSPECTS = {
  julio: { name: 'Julio', belt: 1, pom: 0, red: 0, room: 'cargo' },
  beets: { name: 'Beets', belt: 1, pom: 1, red: 1, room: 'observatory' },
  pouch: { name: 'Pouch', belt: 0, pom: 1, red: 0, room: 'quarters' },
  mei: { name: 'Mei', belt: 0, pom: 0, red: 1, room: 'hydro' },
};
// Any two clues single out one elf; the third confirms it.
export const CLUES = {
  belt: [['No belt buckle', "Someone squeezed past here with a very large pudding. Custard everywhere, but not one scratch on the paint. So they were NOT wearing a buckled belt."], ['Belt buckle', "A fresh scratch in the paint at belt height, with custard in it. Whoever took the pudding wears a BUCKLED BELT."]],
  pom: [['No pom-pom', "Wet paint, and somebody's hat has brushed it. Just a plain smudge. Whoever it was, their hat does NOT have a white pom-pom."], ['White pom-pom', "A tuft of white fluff, stuck down with brandy butter. This came off a hat with a WHITE POM-POM."]],
  red: [['Not red shoes', "A custardy footprint, and a scuff of shoe polish. It could be green or brown, but it is definitely NOT red."], ['Red shoes', "A custardy footprint, with a scuff of bright RED shoe polish next to it."]],
};
export const INTRO = [
  ['xeno', 'WELCOME, TINY GUESTS, TO MY STATION. I HAVE HOSTED CHRISTMAS DINNER FOR FOUR HUNDRED YEARS.'],
  ['julio', "It's lovely! How many people usually come?"],
  ['xeno', 'YOU ARE THE FIRST.'],
  ['becky', "...I stomped on you like two weeks ago."],
  ['xeno', 'YES. IT WAS THE MOST ANYONE HAS EVER TALKED TO ME.'],
  ['beets', 'IS THAT THE PUDDING?! IT IS BIGGER THAN ME!'],
  ['xeno', 'IT HAS BEEN MATURING SINCE THE LAST CENTURY. FIRST, WE ALL EAT OUR SPROUTS. THEN...'],
];
export const DARK = [
  ['mei', 'Oh! That was the lights!'], ['pouch', 'Finally.'], ['rudy', 'HRONK?!'],
];
export const GONE = [
  ['xeno', 'MY PUDDING. MY PUDDING IS GONE.'],
  ['xeno', 'NOBODY LEAVES THIS STATION. AND NOBODY HAS FINISHED THEIR SPROUTS.'],
  ['becky', "Everybody just ran off in the dark. Great. Okay. Find who took it, before she finds me with that fork."],
];
export const TALK = {
  julio: [['julio', "Becky! Shh! I'm hiding in the cargo bay. I had NINE sprouts, Becky. NINE."], ['becky', 'Where were you when the lights went out?'], ['julio', 'Under the table. Tactically.']],
  beets: [['beets', 'THIS IS THE BEST CHRISTMAS EVER! IT HAS A CRIME IN IT!'], ['becky', 'Did you take the pudding?'], ['beets', "I was SO excited I blacked out! ...Or that was the lights!"]],
  pouch: [['pouch', "zzz... mm? Oh. Hi. Somebody turned the lights off, so I went to bed. Seemed polite."], ['becky', 'There is a monster looking for us.'], ['pouch', 'Tell her I had mine...']],
  mei: [['mei', 'La la la! I am singing to the sprouts. It helps them grow!'], ['becky', 'Please stop helping them grow.'], ['mei', 'Too late! They know the second verse!']],
};
export const AGAIN = {
  julio: ['Pull a cracker near her. She cannot resist reading out the joke.', "I'm not here. You didn't see me."],
  beets: ['DID YOU SOLVE IT? DID YOU SOLVE IT? HOW ABOUT NOW?', 'I HEARD HER! SHE SAID "PARSNIPS"! IT WAS TERRIFYING!'],
  pouch: ['zzz... not guilty... zzz', 'zzz... five more suspects... zzz'],
  mei: ['She is only lonely, you know. She hums when she thinks nobody can hear.', 'Listen! That one is a D minor sprout!'],
};
export const CHEF = [['dragon', 'I cooked that pudding. By BREATHING on it. For a HUNDRED years.'], ['becky', 'Any idea who took it?'], ['dragon', 'All elves look the same from up here. Look at their hats, their belts and their shoes. A good chef checks the details.']];
export const RUDY = [['rudy', 'HRONK. Hronk hronk. HRONK.'], ['becky', 'You saw an elf take it?'], ['rudy', 'Hronk.'], ['becky', '...That narrows it down to everyone.']];
export const SEEN = ['YOU HAVE NOT FINISHED YOUR SPROUTS.', 'THERE YOU ARE. YOU ARE SKIN AND BONE.', 'JUST ONE MORE. FOR ME.', 'DO NOT RUN. YOU WILL GET INDIGESTION.', 'THEY ARE BUTTERED THIS TIME.'];
export const LOST = ['HM. I WAS SURE I SMELLED A GUEST.', 'THEY WILL GET COLD...', 'PERHAPS I SHOULD HAVE DONE PARSNIPS.', '...IT IS VERY QUIET, FOR A PARTY.'];
export const EAT = [['OPEN WIDE.', 'HERE COMES THE SPACESHIP.'], ['SEE? DELICIOUS.', 'I GREW THEM MYSELF.'], ['ONE MORE AND YOU ARE FULL.', 'MY MOTHER\'S RECIPE. SHE ATE US.']];
export const JOKES = ['WHY DID THE SNOWMAN CALL HIS DOG FROST? BECAUSE FROST BITES. HA. HA.', 'WHAT DO YOU GET IF YOU CROSS A SNOWMAN AND A VAMPIRE? FROSTBITE. I AM LAUGHING.', 'WHAT DO MONKEYS SING AT CHRISTMAS? JUNGLE BELLS. OH, THAT IS GOOD.', 'WHO HIDES IN A BAKERY AT CHRISTMAS? A MINCE SPY. HA. LIKE YOU.', 'WHY ARE CHRISTMAS TREES BAD AT KNITTING? THEY KEEP DROPPING THEIR NEEDLES.'];
export const CONFESS = {
  julio: [['julio', "Okay! Okay. I only wanted to check it was structurally sound."], ['becky', 'And was it?'], ['julio', "It was until I sat on it."]],
  beets: [['beets', 'I ONLY SHOOK IT A LITTLE BIT! TO SEE IF IT WAS READY!'], ['becky', 'And?'], ['beets', 'IT WAS SO READY! IT IS ON THE CEILING!']],
  pouch: [['pouch', "It was so big. And so soft. And the lights were already off..."], ['becky', 'You used the pudding as a pillow.'], ['pouch', 'Best sleep of my life. I dreamed in custard.']],
  mei: [['mei', 'It was humming! A perfect G! I had to take it to choir practice!'], ['becky', 'Puddings do not hum, Mei.'], ['mei', '...Then I have some bad news about how long it has been maturing.']],
};
export const WRONG = { julio: "ME?! I'm wounded, Becky. And full of sprouts.", beets: 'IT WAS NOT ME! BUT THANK YOU FOR THINKING OF ME!', pouch: "I'd have to have been awake for that.", mei: 'Me? I would have done it with a song!' };
export const FINALE = [
  ['xeno', 'YOU TOOK MY PUDDING... BECAUSE YOU LIKED IT?'],
  ['becky', "I mean... yeah. Looks like it."],
  ['xeno', 'FOUR HUNDRED YEARS. NOBODY HAS EVER GONE BACK FOR SECONDS.'],
  ['mei', 'Oh, she is crying! It is burning through the floor!'],
  ['becky', "We're not leaving, okay? Sit down. You haven't eaten anything all night."],
  ['xeno', '...WOULD SOMEBODY PASS THE SPROUTS?'],
  ['rudy', 'HRONK!'],
];
export const ROOMNAMES = { dining: 'Dining Hall', kitchen: 'Kitchen', corridor: 'Main Corridor', hydro: 'Sprout Garden', observatory: 'Observatory', quarters: 'Sleeping Quarters', cargo: 'Cargo Bay' };
export const JUNK = {
  dining: ["A present with my name on it. It's sprout-shaped."],
  kitchen: ["Just washing up. She's even made a rota. It's only got her on it.", "Sprouts. Baked, roasted, and one lot... whisked?"],
  corridor: ["A vent. Nobody ever hides in these? Really? Oh. She keeps her knitting in it.", "Gravy. This whole barrel is gravy."],
  hydro: ["Compost. Ew. It's made of even older sprouts.", "A watering machine. There's a note: 'SING TO THEM. THEY LIKE IT.'"],
  observatory: ["Star charts. She's circled Earth and written 'NICE PEOPLE?' next to it.", "A satellite dish, tuned to the Christmas specials. All four hundred of them."],
  quarters: ["Lockers. A tiny apron, a big apron, and a REALLY big apron.", "A guest book, under the bed. It's empty. ...That's actually kind of sad."],
  cargo: ["Invitations! 'TO ANYONE.' There are thousands of them, all returned to sender.", "A spacesuit. There's a sprout in the helmet. HOW."],
};
