// The timetable: who is waiting at each stop, which elf is on duty, and what everybody says about it.
export const STOPS = [
  { name: 'Frosty Halt', who: ['dragon'], elf: 'julio', colour: 'BERRY RED', intro: [['julio', 'Becky! Thank goodness. The humbugs have got into the presents!'], ['becky', "Humbugs? As in the sweets?"], ['julio', 'As in the GRUMPS. They eat all the cheer. Poor Ember opened one and now he will not even roar.'], ['dragon', '...meh.'], ['becky', "Right. Pass me those crackers. Let's fill this box with cheer!"]], outro: [['dragon', 'It is full of WARM! RAAAR! Is there room for one more on that train?'], ['becky', 'Hop on, big guy.']] },
  { name: 'Icicle Junction', who: ['starry'], elf: 'beets', colour: 'SPARKLE BLUE', intro: [['beets', 'BECKY BECKY BECKY! STARRY HAS LOST HIS TWINKLE!'], ['starry', 'I am not shiny. I am just... spotty.'], ['becky', "You're both. Hang on, let me sort this box out."]], outro: [['starry', 'SHINY! It is full of SHINY! I am coming with you!'], ['beets', 'I WANT TO GO ON THE TRAIN! CAN I DRIVE THE TRAIN?'], ['becky', 'Absolutely not. See you at the tree!']] },
  { name: 'Disco Sidings', who: ['boogie', 'robo'], elf: 'mei', colour: 'JINGLE GOLD', intro: [['mei', 'The dance floor has gone quiet, Becky. It is simply awful.'], ['boogie', 'I tried to shuffle. I only shuffled PAPERS.'], ['robo', 'He has done my taxes. Twice.'], ['becky', "This is an emergency. Crackers, please!"]], outro: [['boogie', 'And we are BACK! Shuffle! Beep! All ABOARD!'], ['robo', 'I have packed sandwiches. I do not know why. I do not eat.']] },
  { name: 'Cargo Central', who: ['prime', 'convoy'], elf: 'pouch', colour: 'SLEIGH SILVER', intro: [['pouch', '*yawn* Two very big robots. One very small sulk.'], ['prime', 'CONVOY SAYS CHRISTMAS IS INEFFICIENT.'], ['convoy', 'PRIME SAID IT FIRST.'], ['becky', "You're both wrong, and there's a present in it for you."]], outro: [['prime', 'I FEEL... FESTIVE. IS THAT A MALFUNCTION?'], ['convoy', 'IF IT IS, I HAVE IT TOO. MOVE UP. I NEED TWO SEATS.'], ['pouch', "I'll catch the next one. Or the one after. Zzz."]] },
  { name: 'Castle Terminus', who: ['xeno'], elf: 'harry', colour: 'ROYAL PURPLE', intro: [['harry', 'Good news! The Queen is here! Bad news! She is SULKING!'], ['xeno', 'I WAITED UP. NOBODY CAME. I ATE THE MINCE PIE MYSELF.'], ['becky', "Well, somebody's here now."]], outro: [['xeno', 'A WHOLE BOX. FOR ME. I SHALL SIT AT THE FRONT.'], ['rudy', 'Hronk?'], ['xeno', '...NEAR THE FRONT.']] },
  { name: 'The Big Tree', who: [], elf: 'julio', colour: 'EVERY COLOUR', intro: [['julio', 'Last stop! The Big Tree! And the biggest box of humbugs I have EVER seen!'], ['dragon', 'We will help!'], ['prime', 'ALL OF US.'], ['becky', "You heard them. Let's finish this!"]], outro: [] },
];
export const CHAT = [
  [['rudy', 'Hronk!'], ['becky', 'Next stop: Frosty Halt! Hold on to your antlers!']],
  [['dragon', 'I have never been on a train! Usually I am chasing them!']],
  [['starry', 'Look! Trees! Look! MORE trees!']],
  [['robo', 'We are travelling at exactly one jingle per hour.'], ['boogie', 'Can we go FASTER?']],
  [['convoy', 'I COULD HAVE DRIVEN US.'], ['prime', 'YOU ARE A TRUCK. LET THE TRAIN HAVE THIS.']],
  [['xeno', 'ARE WE NEARLY THERE.'], ['becky', 'Yes, actually. Look at the size of that tree!']],
];
export const PARTY = [['harry', 'Every present is full! This is the best Christmas EVER!'], ['boogie', 'DANCE FLOOR! TREE! NOW!'], ['xeno', 'I BROUGHT SPROUTS FOR THE TRAIN HOME.'], ['becky', "Merry Christmas, everybody. Mind the gap."], ['rudy', 'HRONK!']];
