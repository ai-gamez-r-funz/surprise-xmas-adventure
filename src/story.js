// The whole season on one page: who needs help, what gets built, and which buildings the kaiju go for.
// Nothing here is random, so the village always grows the same way. Plot numbers index World.plots.

// Where everybody hangs out in the plaza (x, z, facing) and the day they first turn up.
export const SPOTS = { julio: [-1, 13.2, 1, 1], beets: [6.4, 12.2, .4, 2], pouch: [-7.6, 9.4, .2, 3], mei: [8.8, 6.6, .6, 4] };
export const BED = { x: -10.4, z: 7.6, ry: .5 };
export const NAMES = { becky: 'Becky', julio: 'Julio', rudy: 'Rudy', beets: 'Beets', pouch: 'Pouch', mei: 'Mei' };

// Already standing when Becky arrives.
export const START = [['cabin', 2, 'Cozy Cabin'], ['cabin', 9, 'Snug Cabin']];

// Fields: giver, type (mission mode), n, time, R (village radius), build [type, plot, name], kaiju [foe, target plots]
export const DAYS = [
  { t: 'Candy Cane Caper', gift: 'a kaiju in a pine tree', giver: 'julio', type: 'collect', item: 'candycane', icon: '🍬', n: 8, time: 100, R: 36, go: 'Find them all!',
    talk: [['julio', "Hey! You're Becky, right? I'm Julio, and the big-nosed guy is Rudy. Welcome to the smallest Christmas village in the world!"], ['becky', "Cute. I'm not really feeling Christmas this year, though. I think my spirit fell down the back of a sofa."], ['julio', "Then you're perfect! Every bit of kindness here makes Christmas Spirit, and spirit makes the village GROW. We've got twelve days."], ['julio', 'Start easy: the wind blew our candy canes everywhere. Grab 8 of them. Watch the timer!']],
    after: [['julio', "That's every last one! Now we can finally open the Candy Shop."], ['becky', 'You were waiting on eight candy canes to open a shop?'], ['julio', 'It is a VERY small village. My friends arrive tomorrow. Brace yourself.']],
    build: [['candy', 0, 'Candy Shop'], ['cabin', 6, 'Holly Cabin']] },

  { t: 'Is It Today Yet?', gift: 'some presents on the run', giver: 'beets', type: 'chase', icon: '🎁', n: 7, time: 110, R: 38, go: 'Catch the runaway presents!',
    talk: [['beets', "HI HI HI! I'm BEETS! Is it Christmas? Is it Christmas NOW?"], ['becky', "It's the second day. There are twelve."], ['beets', 'TWELVE?! I only shook the presents a LITTLE bit! To see if they were ready! And now they have LEGS!'], ['julio', 'They are wind-up toys, Becky. Beets wound them. All of them.'], ['beets', "They're so FAST! It's the best thing that has ever happened! Please catch them!"]],
    barks: [['beets', "THAT ONE WINKED AT ME!"], ['beets', 'They get tired! I never do!'], ['beets', 'Sneak up! Or run! RUN IS GOOD TOO!'], ['beets', "Is it Christmas yet? ...How about now?"]],
    after: [['beets', 'You got them! Okay. I will not touch them again. I will sit on my hands. For TEN DAYS.'], ['becky', 'I used to be like that. Counting sleeps from about October.'], ['beets', 'What happened?'], ['becky', '...I dunno. I guess I stopped counting.']],
    build: [['workshop', 4, "Beets' Workshop"], ['townhouse', 8, 'Tall Townhouse']], kaiju: [['dragon', [0]]] },

  { t: 'Night Lights', gift: 'three hours of sleep', giver: 'pouch', type: 'lights', icon: '🏮', n: 8, time: 80, R: 44, go: 'Light every lantern!',
    talk: [['julio', "Becky... last night. You turned into a GIANT STRIPY MONSTER. That was your Christmas spirit! It was so pent up it came out forty feet tall!"], ['becky', "Can we not? I'm processing."], ['pouch', "*yaaawn*... was that you? Stomping? 'S okay. I was awake. I'm always awake. I'm Pouch."], ['pouch', "I tried waiting up for Christmas. All of it. In one go. Now I'm so tired I can't remember how to sleep... and it's so dark out there..."], ['becky', 'You need a night light. Or, like... eight.']],
    barks: [['pouch', 'Ooh... warm...'], ['pouch', "Don't mind me... just resting my... my..."], ['pouch', 'One sheep... two sheep... kaiju...'], ['julio', 'The arrow points at the next lantern!']],
    after: [['pouch', "That's lovely, that is. Like stars, but closer. I might just... close one eye..."], ['becky', "That's both eyes."], ['pouch', '...zzz...'], ['becky', "Sweet dreams, little dude."]],
    build: [['cabin', 1, "Pouch's Nap Cabin"], ['ginger', 3, 'Gingerbread House'], ['townhouse', 5, 'Robin House']] },

  { t: 'The Missing Melody', gift: 'eleven missing notes', giver: 'mei', type: 'notes', item: 'note', icon: '🎵', n: 11, time: 125, R: 46, go: 'Catch the tune!',
    talk: [['mei', 'La la laaa... oh! Hello! You must be Becky! I am Mei. I sing. It is my whole thing!'], ['becky', "You're very... cheerful."], ['mei', 'I love the waiting! The waiting is where all the songs are! But the wind took my carol and scattered it, note by note.'], ['mei', 'Eleven notes. Touch one and you will hear it. By the end, I think you will know the tune.'], ['becky', '...I bet I will.']],
    barks: [['mei', 'Yes! That one! Oh, I missed that one!'], ['mei', "Do you know it yet? Hum along!"], ['mei', 'It is hiding by the houses, I can hear it!']],
    after: [['mei', 'There it is! The whole tune! You were humming, Becky.'], ['becky', 'I was not. That was... wind.'], ['mei', 'The wind has a lovely voice.']],
    build: [['bell', 7, "Mei's Bell Tower"], ['cabin', 12, 'Mistletoe Cabin']], kaiju: [['xeno', [4]]] },

  { t: 'Beets vs Sitting Still', gift: 'five golden rings', giver: 'beets', type: 'race', icon: '⭕', n: 10, time: 75, R: 50, go: 'Ride through the rings!',
    talk: [['beets', "I have been sitting still for ONE HOUR and I think I'm going to POP."], ['becky', 'Okay, new plan. We burn it off. What goes really fast?'], ['beets', 'RUDY GOES REALLY FAST!'], ['rudy', 'HRONK!'], ['becky', "Then I'll ride, you yell. Ten rings. Can you yell?"], ['beets', 'CAN I YELL?!']],
    barks: [['beets', 'GO RUDY GO RUDY GO RUDY GO!'], ['beets', 'FASTERRRRR!'], ['beets', "I'M RUNNING TOO! IN MY MIND!"], ['beets', 'THROUGH THE SHINY ONE! THE SHINY ONE!']],
    after: [['beets', 'Wow. Wow! I think... I think I am a tiny bit calm.'], ['becky', 'Really?'], ['beets', 'NO! AGAIN! ...But it did make today go quicker.']],
    build: [['townhouse', 25, 'Jolly House'], ['candy', 28, 'Lollipop Parlour']] },

  { t: 'Shhh!', gift: 'some humbugs humming', giver: 'pouch', type: 'guard', icon: '👿', n: 10, time: 110, R: 56, go: 'Keep the humbugs away from Pouch!',
    talk: [['pouch', 'I nearly did it, Becky. I nearly slept. Then the humming started.'], ['julio', 'Humbugs! Grumpy little coal goblins. They hatch when a kaiju stomps around, and they cannot stand to see anyone cosy.'], ['pouch', "If I could just have... four minutes..."], ['becky', 'Get in bed. Nobody gets past me.'], ['pouch', 'You are... a very... good...']],
    barks: [['pouch', 'zzz... no thank you, I am a teapot... zzz'], ['pouch', 'zzz... mum, the reindeer is in the bath... zzz'], ['julio', 'They are heading for the bed! Bonk them quietly!'], ['pouch', 'zzz... five more minutes...']],
    after: [['pouch', "Four whole minutes! That's the best sleep I've had since November!"], ['becky', "Why'd you try to stay up for all of it, anyway?"], ['pouch', "I didn't want to miss it. Did you ever do that? Listen for bells?"], ['becky', '...Every single year.']],
    build: [['ginger', 16, 'Cookie Cottage'], ['cabin', 20, 'Pinecone Cabin'], ['bell', 14, 'Frost Bell']], kaiju: [['dragon', [3, 5]]] },

  { t: 'Elf Groove', gift: 'seven elves a-grooving', giver: 'mei', type: 'dance', icon: '🎵', n: 5, time: 0, R: 58, go: 'Watch, then copy!',
    talk: [['mei', 'I am starting a choir! With moves! For the last night! Everyone is invited!'], ['becky', "That's nice. Have fun."], ['mei', 'You are in the front row.'], ['becky', 'Absolutely not.'], ['mei', 'The music has already started, Becky. Watch me, then copy me!']],
    after: [['mei', 'You were wonderful! You were nearly smiling!'], ['becky', 'I was out of breath.'], ['mei', 'It looks just the same from here.']],
    build: [['hall', 22, 'Choir Hall'], ['townhouse', 10, 'Bauble House']] },

  { t: 'The Waiting Game', gift: 'three trout a-napping', giver: 'beets', type: 'fish', icon: '🐟', n: 3, time: 170, R: 62, go: 'Head for the lake!',
    talk: [['beets', 'Becky! Teach me to WAIT! You are so good at it! You just stand there looking bored!'], ['becky', "...Thanks. Okay. Ice fishing. It's basically competitive waiting."], ['beets', 'I am going to be SO GOOD AT IT!'], ['becky', 'Stand at a hole, cast, wait for the bite, then keep the fish inside the green zone. Three fish. Watch and learn.']],
    barks: [['beets', 'Is that a fish?'], ['beets', 'Now? ...Now? ...How about NOW?'], ['beets', "I'm waiting! Look! LOOK HOW MUCH I'M WAITING!"], ['beets', 'I blinked. Did I miss it?'], ['beets', '...It is kind of nice out here.']],
    after: [['beets', "Becky. I figured it out. When you're waiting, it's still going to happen. It hasn't been used up yet!"], ['becky', "Huh. The waiting is the bit where you've still got all of it."], ['beets', 'That is what I SAID! Here, I made you something for the big fights. I waited until it was FINISHED and everything!']],
    boon: ['beets', "BEETS' GIFT", 'Start every fight with a Spirit Gem'],
    build: [['workshop', 18, 'Toy Works'], ['cabin', 27, 'Icicle Cabin'], ['ginger', 24, 'Ginger Villa']], kaiju: [['xeno', [7, 28]]] },

  { t: 'Cocoa Before Bed', gift: 'nine neighbours yawning', giver: 'pouch', type: 'deliver', item: 'cocoa', icon: '☕', n: 5, time: 125, R: 66, go: 'Tree to door, while it is hot!',
    talk: [['pouch', "I worked it out. I can't sleep because nobody else is asleep. I can hear everyone lying there. Being excited."], ['becky', 'You can HEAR that?'], ['pouch', 'Pointy ears. So: cocoa. Five mugs, five doors. Pick one up by the tree and take it to the glowing door.'], ['julio', 'You could ride Rudy. Walk up to him and hop on!'], ['becky', "Hot cocoa delivery on a reindeer. Fine. That's actually pretty cool."]],
    barks: [['pouch', 'Mind the marshmallows...'], ['pouch', 'It is getting quieter already... listen...'], ['pouch', "I put a bit of nutmeg in. Don't tell anyone."]],
    after: [['pouch', 'Hear that? Nothing. The whole village, fast asleep.'], ['pouch', "I don't think I need to stay up for it any more. It'll come anyway, won't it? Even if I shut my eyes."], ['becky', 'Yeah. It always did.'], ['pouch', "Have my spare quilt. It's stuffed with the good fluff. It'll keep the big ones off you. Night, Becky..."]],
    boon: ['pouch', "POUCH'S QUILT", 'Take less damage in fights'],
    build: [['hall', 38, 'Feast Hall'], ['townhouse', 31, 'Skater House'], ['cabin', 47, 'Snowdrop Cabin']] },

  { t: 'Bells on the Roof', gift: 'ten bells a-ringing', giver: 'mei', type: 'roof', item: 'bell', icon: '🔔', n: 10, time: 150, R: 70, go: 'Look up!',
    talk: [['mei', 'The choir needs handbells, so I asked Beets to pass them round.'], ['beets', 'I THREW THEM!'], ['mei', 'Beets threw them. They are all on the roofs.'], ['becky', 'Double jump, spring drum, up the eaves. Easy.'], ['mei', 'You are enjoying this!'], ['becky', 'Am not.']],
    barks: [['mei', 'Lovely! That one is a G!'], ['beets', 'I CAN SEE ONE! IT IS ON A ROOF!'], ['mei', 'Use the spring drums, they are bouncy!']],
    after: [['mei', 'Every one! Now, a question. Why did you stop singing, Becky?'], ['becky', "It just started feeling like it was for little kids. And then it didn't feel like it was for anybody."], ['mei', 'Then this one is for you. I will sing it whenever you are fighting for us. Listen for it.']],
    boon: ['mei', "MEI'S SONG", 'Slowly heal during fights'],
    build: [['wheel', 45, 'Wonder Wheel'], ['ginger', 53, 'Spice House']], kaiju: [['dragon', [18, 22]]] },

  { t: 'Grand Sleigh Rally', gift: 'eleven elves a-yelling', giver: 'julio', type: 'race', icon: '⭕', n: 16, time: 105, R: 74, go: 'The whole village is watching!',
    talk: [['julio', 'One more sleep, everybody! And you know what that means: the GRAND SLEIGH RALLY!'], ['pouch', "I slept, Becky! All night! I had a dream and everything! There was a teapot!"], ['beets', "And I have been waiting ALL MORNING and I only screamed ONCE!"], ['mei', 'And I have written you a fanfare!'], ['becky', 'You guys... Okay. Rudy. Buddy. Leave nothing in the tank.']],
    barks: [['beets', 'GO BECKY GO BECKY GO!'], ['pouch', "I'm awake! I'm watching! This is great!"], ['mei', 'La la la-la LAAAA! That is the fanfare!'], ['julio', 'Lean into the corners!']],
    after: [['julio', "A new village record! Also the only village record."], ['becky', "Hey, Julio? What do you do the day AFTER Christmas?"], ['julio', 'Start waiting for the next one. It is the best job in the world.']],
    build: [['candy', 34, 'Sugar Emporium'], ['townhouse', 41, 'Starlight House'], ['cabin', 50, 'Evergreen Cabin']] },

  { t: 'The Last Ornaments', gift: 'twelve days of Christmas', giver: 'julio', type: 'collect', item: 'ornament', icon: '🔴', n: 12, time: 130, R: 78, imps: 6, go: 'Finish the tree!',
    talk: [['julio', "It's the twelfth day. Look at it, Becky. Look what you built."], ['becky', 'We built. ...I think I found it, Julio. My spirit. It was under all the noise.'], ['becky', "First I couldn't wait. Then I got tired of waiting. I never got to the part where you just... enjoy it."], ['mei', 'That is my favourite part!'], ['julio', "Hang the last twelve ornaments and the tree is finished. But they'll BOTH come tonight. They hate finished trees."], ['becky', 'Good. I have some spirit to share with them.']],
    barks: [['beets', "IT'S TODAY! IT'S ACTUALLY TODAY!"], ['pouch', 'I am wide awake and I would not miss this.'], ['mei', 'Every ornament is a tiny little song!']],
    after: [['beets', "It's finished. It's really finished. Becky, I'm... I'm not even bouncing."], ['pouch', "Someone hold my hand. I can hear stomping."], ['mei', 'Then we sing louder. Together. Ready?'], ['becky', "Stay behind me, you three. I've got this. We've got this."]],
    build: [['bell', 36, 'Midnight Bell'], ['hall', 56, 'Twelfth Hall']], kaiju: [['dragon', [0]], ['xeno', [22, 7]]] },
];

// Things they say if you stop for a chat before the day's errand.
export const CHAT = {
  julio: ['Watch the skies after dark. Kaiju always go for something in particular.', 'If a building gets flattened, we just fix it in the morning. That is what mornings are for!', 'Rudy says hronk. I agree with Rudy.'],
  beets: ['IS IT TODAY? Oh. Okay. IS IT TODAY NOW?', "I counted the sleeps! Then I counted them AGAIN in case there were fewer!", 'Do you want to see me jump? I AM ALREADY JUMPING!', 'I got you a present! I can not tell you it is SOCKS!'],
  pouch: ['zzz... put it by the chimney... zzz', "zzz... I'm awake, I'm awake... zzz", 'zzz... that is not a hat, that is a pudding... zzz'],
  pouch2: ['I slept EIGHT HOURS. Did you know mornings have a colour?', 'I feel like a brand new sock.'],
  mei: ['La la la! Oh, did you want the second verse?', 'Everything rhymes with snow if you believe in it.', 'The best bit of a song is just before it starts.'],
};
// Said by whoever turns up to help rebuild.
export const FIXIT = {
  julio: ['Good as new. Better! It has a wonkier chimney.', 'Right, who has the snow shovel?'],
  beets: ['I HELPED! I held the hammer! Then I threw the hammer!', 'BUILDING THINGS IS JUST PRESENTS FOR THE GROUND!'],
  pouch: ['I tested the floor. By lying on it. Very good floor.', 'Can we build quietly? ...Thank you.'],
  mei: ['Tap, tap, tap! It has a lovely rhythm!', 'A house is a song with a roof on!'],
};

export const planned = d => [...START, ...DAYS.slice(0, d).flatMap(D => D.build)]; // everything finished by the end of day d
export const plotName = i => planned(12).find(q => q[1] === i)?.[2] || 'the village';
export const the = n => /'s? /.test(n) ? n : 'the ' + n; // "the Candy Shop" but "Mei's Bell Tower"
