// Silent Bite: who is who, what the clues say, and every line of dialogue.
export const SUSPECTS = {
  julio: { name: 'Julio', belt: 1, pom: 0, red: 0, room: 'cargo' },
  beets: { name: 'Beets', belt: 1, pom: 1, red: 1, room: 'observatory' },
  pouch: { name: 'Pouch', belt: 0, pom: 1, red: 0, room: 'quarters' },
  mei: { name: 'Mei', belt: 0, pom: 0, red: 1, room: 'hydro' },
  harry: { name: 'Harry', belt: 0, pom: 0, red: 0, room: 'kitchen' },
};
// The robot guests. Each one witnessed one thing. On a hard case, one of them has politely eaten a sprout and says it backwards.
export const BOTS = {
  prime: { name: 'Mecha Prime', trait: 'pom', room: 'dining', big: 1, says: ['FROM UP HERE I SAW ONLY THE TOP OF A HEAD. THERE WAS NO WHITE POM-POM UPON IT.', 'FROM UP HERE I SAW ONLY A HAT. IT WAS CROWNED WITH A WHITE POM-POM.'] },
  convoy: { name: 'Cyber Convoy', trait: 'belt', room: 'cargo', big: 1, says: ['I SCANNED THE CULPRIT FOR BELT BUCKLES. RESULT: ZERO BUCKLES.', 'I SCANNED THE CULPRIT FOR BELT BUCKLES. RESULT: ONE BUCKLE. A GOOD ONE.'] },
  robo: { name: 'RoboFriend', trait: 'red', room: 'quarters', says: ['I am shy, so I was looking at the floor. The shoes that ran past were NOT red.', 'I am shy, so I was looking at the floor. The shoes that ran past were RED.'] },
  boogie: { name: 'Boogie', trait: 'alibi', room: 'corridor' },
};
export const ALIBI = n => `When the lights went out I was dancing with ${n}. So it was NOT ${n}. We were SPECTACULAR.`;
export const HIC = ['*hic* ...PARP. Excuse me. I ate one sprout, to be polite. ', '*hic* SPROUT DETECTED IN PRIMARY MANIFOLD. PARP. AHEM. '];
export const BOTTALK = {
  prime: [['prime', 'GREETINGS, BECKY. I AM GUARDING THE GRAVY.'], ['becky', "You're hiding your sprouts behind your leg."], ['prime', 'I DID NOT WISH TO OFFEND HER MAJESTY. I DO NOT HAVE A MOUTH.']],
  convoy: [['convoy', 'THE HOST ASKED IF I WANTED SECONDS. I SAID I WAS "WATCHING MY FIGURE".'], ['becky', "You're a truck."], ['convoy', 'A VERY TRIM TRUCK.']],
  robo: [['robo', 'Shhh. Pouch unit is in sleep mode. I am being the night light.'], ['becky', 'Did you eat your dinner?'], ['robo', 'I told the Queen it was "delicious in theory".']],
  boogie: [['boogie', 'Becky! Robot dance! Come on! Beep, boop, and SHUFFLE!'], ['becky', 'There is a monster on the loose.'], ['boogie', 'She clapped along earlier! Off the beat, but she clapped!']],
};
export const BOTAGAIN = {
  prime: ['IF SHE COMES, STAND BY ME. I HAVE PREPARED A SPEECH ABOUT THE POTATOES.', 'I HAVE COMPLIMENTED THE NAPKINS NINE TIMES. I AM RUNNING OUT OF NAPKINS.'],
  convoy: ['IF SHE IS CHASING YOU, RUN TO ME. I AM A SKILLED CONVERSATIONALIST.', 'I PUT THE SPROUTS IN MY GLOVE COMPARTMENT. PLEASE TELL NOBODY.'],
  robo: ['If she finds you, come to me. I will ask her about her garden.', 'Would you like a blanket? I have warmed it to exactly one blanket.'],
  boogie: ['If she chases you, bring her here! Nobody can resist my shuffle!', 'Left foot! Right foot! Other left foot!'],
};
export const STALL = {
  prime: ['YOUR MAJESTY! TELL ME MORE ABOUT THE NAPKINS.', 'OH! WELL. THEY ARE A LINEN BLEND...'],
  convoy: ['YOUR MAJESTY! I WOULD LOVE A SPROUT. BUT FIRST, HOW ARE THEY GROWN?', 'FINALLY. SOMEBODY ASKED. SO, YOU BEGIN WITH THE SOIL...'],
  robo: ['Your Majesty, I am full. Of electricity. But may I see your garden photos?', 'I HAVE FOUR HUNDRED. THIS IS THE FIRST ONE.'],
  boogie: ['Your Majesty! May I have this dance?', 'I... NOBODY HAS EVER ASKED. DO I LEAD?'],
};
// Two clues sometimes leave a pair of elves; all three always name exactly one.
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
  ['harry', "Well, I'm having a WONDERFUL time! Look at all these sprouts!"],
  ['prime', 'YOUR MAJESTY. THESE SPROUTS ARE... STRUCTURALLY MAGNIFICENT.'],
  ['xeno', 'THEN EAT THEM.'],
  ['prime', '...I WILL ADMIRE THEM A LITTLE LONGER.'],
  ['beets', 'IS THAT THE PUDDING?! IT IS BIGGER THAN ME!'],
  ['xeno', 'IT HAS BEEN MATURING SINCE THE LAST CENTURY. FIRST, WE ALL EAT OUR SPROUTS. THEN...'],
];
export const INTRO2 = [ // for second helpings
  ['xeno', 'WELCOME BACK, TINY GUESTS. I HAVE MADE ANOTHER PUDDING.'],
  ['convoy', 'HOW LOVELY, YOUR MAJESTY. I AM SADLY STILL FULL FROM LAST TIME.'],
  ['xeno', 'NOTHING CAN POSSIBLY GO WRONG WITH THIS ONE.'],
];
export const HARD = [['xeno', 'AND ONE OF THE ROBOTS ATE A WHOLE SPROUT, JUST TO BE POLITE. SUCH MANNERS.'], ['becky', "Uh oh. Whichever robot that was, I can't trust a word it says now."]];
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
  harry: [['harry', "Becky! I'm doing the washing up! Isn't it GREAT?"], ['becky', "There's a pudding thief on board."], ['harry', 'And I bet they are having a LOVELY time!']],
  mei: [['mei', 'La la la! I am singing to the sprouts. It helps them grow!'], ['becky', 'Please stop helping them grow.'], ['mei', 'Too late! They know the second verse!']],
};
export const AGAIN = {
  julio: ['Pull a cracker near her. She cannot resist reading out the joke.', "I'm not here. You didn't see me."],
  beets: ['DID YOU SOLVE IT? DID YOU SOLVE IT? HOW ABOUT NOW?', 'I HEARD HER! SHE SAID "PARSNIPS"! IT WAS TERRIFYING!'],
  pouch: ['zzz... not guilty... zzz', 'zzz... five more suspects... zzz'],
  harry: ['The bubbles are my favourite! No, the plates! No, YOU are!', "I've hummed so much my bells are ringing!"],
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
  harry: [['harry', 'It just looked like it needed a hug!'], ['becky', 'You hugged the pudding.'], ['harry', 'SO hard, Becky! It went EVERYWHERE! Best day of my life!']],
  mei: [['mei', 'It was humming! A perfect G! I had to take it to choir practice!'], ['becky', 'Puddings do not hum, Mei.'], ['mei', '...Then I have some bad news about how long it has been maturing.']],
};
export const WRONG = { julio: "ME?! I'm wounded, Becky. And full of sprouts.", beets: 'IT WAS NOT ME! BUT THANK YOU FOR THINKING OF ME!', pouch: "I'd have to have been awake for that.", mei: 'Me? I would have done it with a song!', harry: 'Not me! But what a LOVELY accusation!' };
export const FINALE = [
  ['xeno', 'YOU TOOK MY PUDDING... BECAUSE YOU LIKED IT?'],
  ['becky', "I mean... yeah. Looks like it."],
  ['xeno', 'FOUR HUNDRED YEARS. NOBODY HAS EVER GONE BACK FOR SECONDS.'],
  ['mei', 'Oh, she is crying! It is burning through the floor!'],
  ['becky', "We're not leaving, okay? Sit down. You haven't eaten anything all night."],
  ['prime', 'YOUR MAJESTY. WE MUST CONFESS. ROBOTS CANNOT EAT.'],
  ['xeno', 'I KNOW. I PUT BATTERIES IN YOURS.'],
  ['robo', '...I would like seconds, please.'],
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
