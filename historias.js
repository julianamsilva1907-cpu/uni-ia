/* Learn, níveis 5 a 26. Cada nível tem 3 histórias e muda o que ela aprende e o jeito de falar.
   Passos: toque (pontos que brilham), acha (tocar na imagem), conta (contar tocando), opcoes (escolher a resposta certa),
   fala (repetir com a Uni), responde (ela responde sozinha), escolhe (ela decide e pede),
   livre (resposta aberta), monta (tocar os desenhos na ordem da frase), qual (qual imagem é; a primeira é a certa), cena (troca a imagem), ordem (o que vem primeiro), diz (a Uni conta).
   Posições em % da imagem. Partes da frase: "emoji palavra|emoji palavra". */
(()=>{
const lugar=(y,x=24)=>`<svg viewBox="0 0 48 48" width="1em" height="1em"><path d="M8 ${y==='in'?18:y==='on'?24:10}h32v${y==='under'?5:20}H8z" fill="#c98a4b" stroke="#2b2150" stroke-width="2"/>${y==='under'?'<path d="M11 15v27M37 15v27" stroke="#2b2150" stroke-width="4"/>':''}<circle cx="${x}" cy="${y==='in'?17:y==='on'?15:33}" r="8" fill="#ff5fa2" stroke="#2b2150" stroke-width="2"/>${y==='in'?'<path d="M8 22h32v16H8z" fill="#e0a463" stroke="#2b2150" stroke-width="2"/>':''}</svg>`;
const IN=lugar('in'),ON=lugar('on'),UNDER=lugar('under');
const NIVEIS=[
{e:'🎈',n:'Playing',pt:'Brincando: quem é e o que faz'},{e:'🍽️',n:'Eating',pt:'Comendo: frases com objeto'},{e:'🌙',n:'Sleeping',pt:'Dormindo: frases com lugar'},{e:'✨',n:'Doing things',pt:'Várias ações'},
{e:'🎨',n:'Colors',pt:'Cores: responder "que cor é?"'},{e:'🔢',n:'Numbers',pt:'Números: contar e responder "quantos?"'},{e:'📦',n:'Where is it?',pt:'Lugares: dentro, em cima, embaixo'},
{e:'💛',n:'Feelings',pt:'Sentimentos: como ele se sente e o que quer'},{e:'💬',n:"Let's talk",pt:'Conversa: pedir, escolher e agradecer'},{e:'📚',n:'Big stories',pt:'Histórias com começo e fim, contadas por ela'},
{e:'👨‍👩‍👧',n:'Family',pt:'Família: mãe, pai, avó e dizer que ama'},{e:'🌦️',n:'Weather',pt:'O tempo: sol, chuva e neve'},{e:'↔️',n:'Opposites',pt:'Opostos: grande e pequeno, alto e baixo, rápido e devagar'},
{e:'🚜',n:'The farm',pt:'A fazenda: o que cada bicho faz e tem'},{e:'🚌',n:"Let's go",pt:'Passeio: aonde vai e o que consegue fazer'},{e:'⏰',n:'My day',pt:'Meu dia: frases com três ações em ordem'},
{e:'🚒',n:'Jobs',pt:'Profissões: quem é e quem ajuda'},{e:'🤝',n:'Good friends',pt:'Amizade: explicar o porquê, dividir e pedir desculpas'},{e:'🍕',n:'Big conversations',pt:'Conversas maiores: pedir, perguntar e responder'},{e:'👑',n:'My storybook',pt:'O livro dela: histórias no passado, contadas por ela'},
{e:'🖐️',n:'My body',pt:'Meu corpo: mostrar, dizer o nome e mexer'},{e:'👗',n:'My clothes',pt:'Minhas roupas: dizer o que está vestindo'},{e:'🏖️',n:'Where am I?',pt:'Onde estou: praia, neve, festa e jardim'},
{e:'😋',n:'Yummy food',pt:'Comidas: quente, fria, doce e as cores'},{e:'💪',n:'I can!',pt:'O que eu sei fazer: pular, dançar, bater palmas'},{e:'💖',n:'What I like',pt:'Do que eu gosto: responder sim e não'}
];
const CORES=[['🔴','red'],['🔵','blue'],['🟢','green']];
const SENTE=[['😢','sad'],['😋','hungry'],['😴','tired']];
const ONDE=[[IN,'in the box'],[ON,'on the table'],[UNDER,'under the table']];
const H=[
/* 5. cores */
{id:'hat',n:5,eq:'🐶',curta:'The hat is red.',cheia:'The dog has a red hat.',p:[
['toque',[[46,62],"It's a dog.",'🐶','dog'],[[50,18],"It's a hat.",'🎩','hat']],
['opcoes','What color is the hat?',CORES,0,"It's red!"],
['fala','The hat is red.','🎩 hat|🔴 red'],
['fala','The dog has a red hat.','🐶 dog|🔴 red|🎩 hat'],
['responde','What color is the hat?',"It's red!",'🎩 hat|🔴 red']]},
{id:'car',n:5,eq:'🐻',curta:'The car is blue.',cheia:'The bear has a blue car.',p:[
['toque',[[27,45],"It's a bear.",'🐻','bear'],[[70,68],"It's a car.",'🚙','car']],
['opcoes','What color is the car?',CORES,1,"It's blue!"],
['responde','What color is the car?',"It's blue!",'🚙 car|🔵 blue'],
['fala','The bear has a blue car.','🐻 bear|🔵 blue|🚙 car']]},
{id:'balloon',n:5,eq:'🐘',curta:'The balloon is green.',cheia:'The elephant has a green balloon.',p:[
['toque',[[33,52],"It's an elephant.",'🐘','elephant'],[[75,21],"It's a balloon.",'<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg>','balloon']],
['responde','What color is the balloon?',"It's green!",'<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg> balloon|🟢 green'],
['fala','The elephant has a green balloon.','🐘 elephant|🟢 green|<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg> balloon']]},
/* 6. números */
{id:'birds2',n:6,eq:'🐤',curta:'Two birds are singing.',cheia:'Two birds are singing.',p:[
['conta',[[28,50],[69,48]],'🐤','Two birds!'],
['responde','How many birds?','Two birds!','2️⃣ two|🐤 birds'],
['fala','Two birds are singing.','2️⃣ two|🐤 birds|🎶 singing']]},
{id:'ducks3',n:6,eq:'🦆',curta:'Three ducks are swimming.',cheia:'Three ducks are swimming.',p:[
['conta',[[20,60],[48,60],[76,59]],'🦆','Three ducks!'],
['opcoes','How many ducks?',[['2️⃣','two'],['3️⃣','three'],['4️⃣','four']],1,'Three ducks!'],
['responde','How many ducks?','Three ducks!','3️⃣ three|🦆 ducks'],
['fala','Three ducks are swimming.','3️⃣ three|🦆 ducks|🏊 swimming']]},
{id:'rabbits4',n:6,eq:'🐰',curta:'Four rabbits are jumping.',cheia:'Four rabbits are jumping.',p:[
['conta',[[17,51],[39,48],[62,51],[83,51]],'🐰','Four rabbits!'],
['responde','How many rabbits?','Four rabbits!','4️⃣ four|🐰 rabbits'],
['responde','What are the rabbits doing?','They are jumping!','🐰 rabbits|🦘 jumping'],
['fala','Four rabbits are jumping.','4️⃣ four|🐰 rabbits|🦘 jumping']]},
/* 7. lugares */
{id:'catbox',n:7,eq:'🐱',curta:'The cat is in the box.',cheia:'The cat is in the box.',p:[
['toque',[[55,31],"It's a cat.",'🐱','cat'],[[50,72],"It's a box.",'📦','box']],
['fala','In the box.',[[IN,'in the box']]],
['fala','The cat is in the box.',[['🐱','cat'],[IN,'in the box']]],
['responde','Where is the cat?','In the box!',[['🐱','cat'],[IN,'in the box']]]]},
{id:'dogtable',n:7,eq:'🐶',curta:'The dog is under the table.',cheia:'The dog is under the table.',p:[
['acha','Where is the dog?',[46,66],'🐶'],
['opcoes','Is the dog on the table or under the table?',[[ON,'on the table'],[UNDER,'under the table']],1,'Under the table!'],
['fala','The dog is under the table.',[['🐶','dog'],[UNDER,'under the table']]],
['responde','Where is the dog?','Under the table!',[['🐶','dog'],[UNDER,'under the table']]]]},
{id:'monkeytable',n:7,eq:'🐵',curta:'The monkey is on the table.',cheia:'The monkey is on the table.',p:[
['opcoes','Where is the monkey?',ONDE,1,'On the table!'],
['responde','Where is the monkey?','On the table!',[['🐵','monkey'],[ON,'on the table']]],
['fala','The monkey is on the table.',[['🐵','monkey'],[ON,'on the table']]]]},
/* 8. sentimentos */
{id:'bearsad',n:8,eq:'🐻',curta:'The bear is sad.',cheia:'The bear is sad. He wants a hug.',p:[
['diz','Look at the bear!','🐻 bear'],
['opcoes','How does the bear feel?',SENTE,0,'He is sad.'],
['fala','He is sad.','🐻 he|😢 sad'],
['fala','He wants a hug.','🐻 he|🤗 a hug'],
['cena','bearhappy'],
['diz','Now he is happy!','🐻 he|😊 happy'],
['responde','How does the bear feel now?','He is happy!','🐻 he|😊 happy']]},
{id:'rabbithungry',n:8,eq:'🐰',curta:'The rabbit is hungry.',cheia:'The rabbit is hungry. She wants a carrot.',p:[
['opcoes','How does the rabbit feel?',SENTE,1,'She is hungry.'],
['responde','How does the rabbit feel?','She is hungry!','🐰 she|😋 hungry'],
['acha','What does the rabbit want?',[81,60],'❓'],
['fala','She wants a carrot.','🐰 she|🥕 a carrot']]},
{id:'cattired',n:8,eq:'🐱',curta:'The cat is tired.',cheia:'The cat is tired. She wants to sleep.',p:[
['responde','How does the cat feel?','She is tired!','🐱 she|😴 tired'],
['fala','She wants to sleep.','🐱 she|🛏️ to sleep'],
['responde','What does the cat want?','She wants to sleep!','🐱 she|🛏️ to sleep']]},
/* 9. conversa */
{id:'picnic',n:9,eq:'🐵',curta:'A picnic with the monkey',cheia:'I want an apple, please.',p:[
['diz',"Let's have a picnic with the monkey!",'🐵 monkey|🧺 picnic'],
['fala',"Hello, monkey! I'm hungry!",'👋 hello|😋 hungry'],
['escolhe','What do you want?',[['🍎','An apple?','I want an apple, please.','👉 I want|🍎 an apple|🙏 please'],['🍌','A banana?','I want a banana, please.','👉 I want|🍌 a banana|🙏 please'],['🍓','A strawberry?','I want a strawberry, please.','👉 I want|🍓 a strawberry|🙏 please']],'Here you are!'],
['responde','What do you say now?','Thank you!','💖 thank you']]},
{id:'icecream',n:9,eq:'🐻',curta:'At the ice cream shop',cheia:'I want chocolate, please.',p:[
['diz','Welcome to the ice cream shop!','🐻 bear|🍦 ice cream'],
['escolhe','What ice cream do you want?',[['🍓','Strawberry?','I want strawberry, please.','👉 I want|🍓 strawberry|🙏 please'],['🍫','Chocolate?','I want chocolate, please.','👉 I want|🍫 chocolate|🙏 please'],['🍦','Vanilla?','I want vanilla, please.','👉 I want|🍦 vanilla|🙏 please']],'Good choice!'],
['escolhe','Big or small?',[['🐘','Big?','Big, please!','🐘 big|🙏 please'],['🐭','Small?','Small, please!','🐭 small|🙏 please']],'Here you are!'],
['responde','What do you say now?','Thank you! Goodbye!','💖 thank you|👋 goodbye']]},
{id:'toys',n:9,eq:'🐰',curta:'Playing with the rabbit',cheia:"Let's play with the ball!",p:[
['diz','The rabbit wants to play with you!','🐰 rabbit|🤸 play'],
['responde','Do you want to play?',"Yes! Let's play!",'👍 yes|🤸 play'],
['escolhe','What do you want to play with?',[['⚽','The ball?',"Let's play with the ball!",'🤸 play|⚽ the ball'],['🚗','The car?',"Let's play with the car!",'🤸 play|🚗 the car'],['🧸','The teddy bear?',"Let's play with the teddy bear!",'🤸 play|🧸 the teddy bear']],'Great idea!']]},
/* 10. histórias grandes: duas cenas, e no fim ela conta sozinha */
{id:'dogdirty',n:10,eq:'🐶',curta:'The dirty dog',cheia:'The dog is dirty. He takes a bath.',p:[
['diz','First, the dog is dirty.','1️⃣ first|🐶 dog|🟤 dirty'],
['cena','dogbath'],['diz','Then, he takes a bath.','2️⃣ then|🛁 a bath'],
['ordem','What happens first?',['dogdirty','dogbath']],
['cena','dogdirty'],['fala','First, the dog is dirty.','1️⃣ first|🐶 dog|🟤 dirty'],
['cena','dogbath'],['fala','Then, he takes a bath.','2️⃣ then|🛁 a bath']]},
{id:'catcold',n:10,eq:'🐱',curta:'The cat in the snow',cheia:'The cat is cold. She puts on a sweater.',p:[
['diz','First, the cat is cold.','1️⃣ first|🐱 cat|🥶 cold'],
['cena','catwarm'],['diz','Then, she puts on a sweater.','2️⃣ then|🧥 a sweater'],
['ordem','What happens first?',['catcold','catwarm']],
['cena','catcold'],['responde','How does the cat feel?','She is cold!','🐱 she|🥶 cold'],
['cena','catwarm'],['fala','Then, she puts on a sweater.','2️⃣ then|🧥 a sweater'],
['responde','How does the cat feel now?','She is warm!','🐱 she|☀️ warm']]},
{id:'seed',n:10,eq:'🐰',curta:'The magic flower',cheia:'The rabbit plants a seed. It grows into a flower.',p:[
['diz','First, the rabbit plants a seed.','1️⃣ first|🐰 rabbit|🌱 a seed'],
['cena','flower'],['diz','Then, it grows into a flower!','2️⃣ then|🌸 a flower'],
['ordem','What happens first?',['seed','flower']],
['cena','seed'],['fala','First, the rabbit plants a seed.','1️⃣ first|🐰 rabbit|🌱 a seed'],
['cena','flower'],['fala','Then, it grows into a flower!','2️⃣ then|🌸 a flower'],
['livre','Now you are the storyteller! Tell me a story!','What a beautiful story! You are amazing!','📖 my story']]},
/* 11. família */
{id:'bearmom',n:11,eq:'🐻',curta:'This is my mom.',cheia:'I love my mom.',p:[
['toque',[[40,28],"It's the mother bear.",'🐻','mother'],[[67,52],"It's the baby bear.",'👶','baby']],
['fala','This is my mom.','👉 this is|👩 my mom'],
['responde','Who is she?','She is my mom!','🐻 she|👩 my mom'],
['fala','I love my mom.','💖 I love|👩 my mom']]},
{id:'rabbitdad',n:11,eq:'🐰',curta:'My dad makes a cake.',cheia:'My dad makes a chocolate cake.',p:[
['opcoes','Who has glasses?',[['👨','the dad'],['👶','the baby']],0,'The dad has glasses!'],
['acha','Where is the cake?',[48,75],'🎂'],
['fala','My dad makes a cake.','👨 my dad|🎂 a cake'],
['responde','What does the dad make?','He makes a cake!','👨 he makes|🎂 a cake']]},
{id:'catgrandma',n:11,eq:'🐱',curta:'I love you, grandma!',cheia:'The cat gives a flower to grandma.',p:[
['diz','Look! This is the grandma.','👵 grandma'],
['opcoes','What does the cat give to grandma?',[['🌼','a flower'],['🎈','a balloon'],['🍎','an apple']],0,'A flower!'],
['monta','The cat gives a flower.','🐱 the cat|🤲 gives|🌼 a flower'],
['fala','I love you, grandma!','💖 I love you|👵 grandma'],
['livre','Who is in your family?','What a beautiful family!','👨‍👩‍👧 my family']]},
/* 12. tempo */
{id:'dogsun',n:12,eq:'🐶',curta:"It's sunny today.",cheia:'The dog wears yellow sunglasses.',p:[
['toque',[[45,42],"It's a dog.",'🐶','dog'],[[77,13],"It's the sun.",'☀️','sun']],
['opcoes','How is the weather?',[['☀️','sunny'],['🌧️','rainy'],['❄️','snowy']],0,"It's sunny!"],
['fala',"It's sunny today.","☀️ it's sunny|📅 today"],
['fala','The dog wears yellow sunglasses.','🐶 the dog wears|🕶️ yellow sunglasses']]},
{id:'frograin',n:12,eq:'🐸',curta:"It's rainy today.",cheia:'The frog has a red umbrella.',p:[
['responde','How is the weather?',"It's rainy!","🌦️ it's|🌧️ rainy"],
['acha','Where is the umbrella?',[52,26],'☂️'],
['fala','The frog has a red umbrella.','🐸 the frog|🔴 red|☂️ umbrella'],
['monta',"It's rainy, and the frog is happy!","🌧️ it's rainy|🐸 the frog|😊 is happy"]]},
{id:'penguinsnow',n:12,eq:'🐧',curta:"It's snowy today.",cheia:'The penguin makes a big snowman.',p:[
['responde','How is the weather?',"It's snowy!","🌦️ it's|❄️ snowy"],
['opcoes','What does the penguin make?',[['⛄','a snowman'],['🎂','a cake'],['🏰','a castle']],0,'A snowman!'],
['fala','The penguin makes a big snowman.','🐧 the penguin|🐘 big|⛄ snowman'],
['livre','What weather do you like?','I like that too!','💖 I like']]},
/* 13. opostos */
{id:'elephantmouse',n:13,eq:'🐘',curta:'The elephant is big.',cheia:'The elephant is big, and the mouse is small.',p:[
['toque',[[35,30],'The elephant is big.','🐘','big'],[[76,63],'The mouse is small.','🐭','small']],
['responde','Is the mouse big or small?','The mouse is small!','🐭 the mouse|🤏 small'],
['fala','The elephant is big, and the mouse is small.','🐘 the elephant is big|🐭 the mouse is small']]},
{id:'giraffeduck',n:13,eq:'🦒',curta:'The giraffe is tall.',cheia:'The giraffe is tall, and the duck is short.',p:[
['acha','Who is tall?',[66,38],'❓'],['acha','Who is short?',[25,70],'❓'],
['monta','The giraffe has a long neck.','🦒 the giraffe|👉 has|📏 a long neck'],
['fala','The giraffe is tall, and the duck is short.','🦒 the giraffe is tall|🦆 the duck is short']]},
{id:'fastslow',n:13,eq:'🐢',curta:'The rabbit is fast.',cheia:'The rabbit is fast, but the turtle is slow.',p:[
['acha','Who is slow?',[21,40],'❓'],
['responde','Is the rabbit fast or slow?','The rabbit is fast!','🐰 the rabbit|💨 fast'],
['fala','The rabbit is fast, but the turtle is slow.','🐰 the rabbit is fast|🐢 the turtle is slow'],
['qual','Which picture is big and small?',['elephantmouse','giraffeduck','fastslow']]]},
/* 14. fazenda */
{id:'cow',n:14,eq:'🐮',curta:'The cow says moo.',cheia:'The cow gives us milk.',p:[
['toque',[[33,38],"It's a cow.",'🐮','cow'],[[68,48],"It's milk.",'🥛','milk']],
['fala','The cow says moo.','🐮 the cow|💬 says moo'],
['monta','The cow gives us milk.','🐮 the cow|🤲 gives us|🥛 milk'],
['responde','What does the cow give us?','She gives us milk!','🐮 she gives us|🥛 milk']]},
{id:'pig',n:14,eq:'🐷',curta:'The pig is dirty.',cheia:'The pig is playing in the mud.',p:[
['opcoes','Is the pig clean?',[['👍','yes'],['👎','no']],1,'No! The pig is dirty!'],
['fala','The pig is playing in the mud.','🐷 the pig|🤸 is playing|🟤 in the mud'],
['responde','Where is the pig?','In the mud!','🐷 the pig|🟤 in the mud'],
['responde','Who is watching the pig?','The yellow chick!','👀 watching|🐥 the yellow chick']]},
{id:'hen',n:14,eq:'🐔',curta:'The hen has three eggs.',cheia:'The hen has three white eggs.',p:[
['opcoes','How many eggs?',[['2️⃣','two'],['3️⃣','three'],['4️⃣','four']],1,'Three eggs!'],
['fala','The hen has three white eggs.','🐔 the hen|3️⃣ three|🥚 white eggs'],
['responde','What does the hen have?','She has three eggs!','🐔 she has|🥚 three eggs'],
['livre','What farm animal do you like?','I like that animal too!','💖 I like']]},
/* 15. passeio */
{id:'bus',n:15,eq:'🐵',curta:'The bus is yellow.',cheia:'The monkey drives a yellow bus.',p:[
['opcoes','What color is the bus?',[['🔴','red'],['🟡','yellow'],['🔵','blue']],1,"It's yellow!"],
['fala','The monkey drives a yellow bus.','🐵 the monkey|👐 drives|🚌 a yellow bus'],
['responde','What does the monkey drive?','He drives a yellow bus!','🐵 he drives|🚌 a yellow bus']]},
{id:'boat',n:15,eq:'🐶',curta:'The dog is in the boat.',cheia:'The boat goes on the water.',p:[
['responde','Where is the dog?','In the boat!','🐶 the dog|⛵ in the boat'],
['opcoes','Where does a boat go?',[['☁️','in the sky'],['🌊','on the water'],['🛣️','on the road']],1,'On the water!'],
['monta','The boat goes on the water.','⛵ the boat|➡️ goes|🌊 on the water'],
['fala','The boat goes on the water.','⛵ the boat|➡️ goes|🌊 on the water']]},
{id:'plane',n:15,eq:'🐱',curta:'The cat can fly.',cheia:'The cat can fly a purple plane.',p:[
['fala','The cat can fly a purple plane.','🐱 the cat|💪 can fly|✈️ a purple plane'],
['responde','Can the cat fly a plane?','Yes, she can!','✈️ fly|👍 yes, she can'],
['qual','Which one can fly?',['plane','bus','boat']],
['livre','Where do you want to go?',"Let's go together!",'👉 I want to go']]},
/* 16. meu dia */
{id:'morning',n:16,eq:'🐻',curta:'Good morning!',cheia:'I wake up in the morning.',p:[
['acha','Where is the clock?',[90,69],'⏰'],
['opcoes','What does the bear do in the morning?',[['⏰','he wakes up'],['😴','he sleeps'],['🏊','he swims']],0,'He wakes up!'],
['fala','Good morning! I wake up.','🌅 good morning|⏰ I wake up'],
['fala','I wake up in the morning.','⏰ I wake up|🌅 in the morning']]},
{id:'breakfast',n:16,eq:'🐱',curta:'I eat breakfast.',cheia:'I eat cereal and drink milk.',p:[
['toque',[[52,74],"It's cereal.",'🥣','cereal'],[[80,68],"It's milk.",'🥛','milk']],
['fala','I eat cereal and drink milk.','🥣 I eat cereal|🥛 and drink milk'],
['responde','What does the cat eat?','She eats cereal!','🐱 she eats|🥣 cereal'],
['livre','What do you eat for breakfast?','Yummy! I want that too!','😋 I eat']]},
{id:'school',n:16,eq:'🐰',curta:'I go to school.',cheia:'I wake up, I eat, and I go to school.',p:[
['acha','Where is the backpack?',[23,61],'🎒'],
['responde','Where does the rabbit go?','She goes to school!','🐰 she goes|🏫 to school'],
['ordem','What happens first?',['morning','breakfast','school']],
['monta','I wake up, I eat, and I go to school.','⏰ I wake up|🥣 I eat|🏫 I go to school'],
['fala','I wake up, I eat, and I go to school.','⏰ I wake up|🥣 I eat|🏫 I go to school']]},
/* 17. profissões */
{id:'doctor',n:17,eq:'🐻',curta:'He is a doctor.',cheia:'The doctor helps the frog.',p:[
['opcoes','Who is the bear?',[['👨‍⚕️','a doctor'],['👨‍🍳','a chef'],['👨‍🚒','a firefighter']],0,'He is a doctor!'],
['fala','The doctor helps the frog.','👨‍⚕️ the doctor|🤝 helps|🐸 the frog'],
['responde','Who helps you when you are sick?','The doctor helps me!','🤒 sick|👨‍⚕️ the doctor helps me']]},
{id:'firefighter',n:17,eq:'🐶',curta:'He is a firefighter.',cheia:'The firefighter drives a big red truck.',p:[
['responde','Who is the dog?','He is a firefighter!','🐶 he is|👨‍🚒 a firefighter'],
['acha','Where is the fire truck?',[67,47],'🚒'],
['monta','The firefighter drives a big red truck.','👨‍🚒 the firefighter|👐 drives|🚒 a big red truck'],
['fala','The firefighter drives a big red truck.','👨‍🚒 the firefighter|👐 drives|🚒 a big red truck']]},
{id:'chef',n:17,eq:'🐵',curta:'He is a chef.',cheia:'The chef makes a hot pizza.',p:[
['responde','Who is the monkey?','He is a chef!','🐵 he is|👨‍🍳 a chef'],
['fala','The chef makes a hot pizza.','👨‍🍳 the chef|👐 makes|🍕 a hot pizza'],
['qual','Who helps when there is a fire?',['firefighter','doctor','chef']],
['livre','What do you want to be?','Wow! You can be anything!','👉 I want to be']]},
/* 18. bons amigos: o porquê */
{id:'teddylost',n:18,eq:'🐰',curta:'The lost teddy bear',cheia:'She is happy because she found her teddy bear.',p:[
['responde','How does the rabbit feel?','She is sad!','🐰 she is|😢 sad'],
['fala','She is sad because she lost her teddy bear.','😢 she is sad|❓ because|🧸 she lost her teddy bear'],
['acha','Can you find the teddy bear?',[80,62],'🧸'],
['cena','teddyfound'],['responde','How does the rabbit feel now?','She is happy!','🐰 she is|😊 happy'],
['fala','She is happy because she found her teddy bear.','😊 she is happy|❓ because|🧸 she found her teddy bear']]},
{id:'share',n:18,eq:'🐻',curta:'Good friends share.',cheia:'Do you want some of my cookie?',p:[
['diz','The bear has one big cookie.','🐻 the bear|🍪 one big cookie'],
['fala','Do you want some of my cookie?','👉 do you want|🍪 my cookie'],
['opcoes','What does the monkey say?',[['💖','thank you'],['😴','good night'],['👋','goodbye']],0,'Thank you, my friend!'],
['responde','What do good friends do?','Good friends share!','👫 good friends|🍪 share']]},
{id:'sorry',n:18,eq:'🐱',curta:"I'm sorry.",cheia:"I'm sorry. Let's build it again together.",p:[
['diz','Oh no! The blocks fell down!','😮 oh no|🧱 the blocks'],
['opcoes','What does the cat say?',[['🙏',"I'm sorry"],['👋','goodbye'],['😴','good night']],0,"I'm sorry!"],
['fala',"I'm sorry. Let's build it again together.","🙏 I'm sorry|🧱 let's build it again|👫 together"],
['responde','What does the dog say?',"It's okay! We are friends!","👍 it's okay|👫 we are friends"]]},
/* 19. conversas maiores */
{id:'pizza',n:19,eq:'🐵',curta:'At the pizza shop',cheia:'Can I have a pizza, please?',p:[
['diz','Welcome to my pizza shop!','🐵 monkey|🍕 pizza'],
['fala','Hello! Can I have a pizza, please?','👋 hello|🍕 can I have a pizza|🙏 please'],
['escolhe','What do you want on your pizza?',[['🧀','Cheese?','I want cheese on my pizza.','👉 I want|🧀 cheese|🍕 on my pizza'],['🍄','Mushrooms?','I want mushrooms on my pizza.','👉 I want|🍄 mushrooms|🍕 on my pizza'],['🍅','Tomatoes?','I want tomatoes on my pizza.','👉 I want|🍅 tomatoes|🍕 on my pizza']],'Good choice!'],
['escolhe','What do you want to drink?',[['💧','Water?','Can I have water, please?','👉 can I have|💧 water|🙏 please'],['🍊','Orange juice?','Can I have orange juice, please?','👉 can I have|🍊 orange juice|🙏 please'],['🥛','Milk?','Can I have milk, please?','👉 can I have|🥛 milk|🙏 please']],'Here you are!'],
['responde','Do you like the pizza?','Yes! It is delicious!','👍 yes|😋 it is delicious']]},
{id:'safari',n:19,eq:'🐘',curta:'At the safari park',cheia:'Excuse me, where is the lion?',p:[
['diz','Welcome to the safari park!','🐘 elephant|🌴 safari park'],
['escolhe','What animal do you want to see?',[['🦁','The lion?','I want to see the lion.','👉 I want to see|🦁 the lion'],['🦒','The giraffe?','I want to see the giraffe.','👉 I want to see|🦒 the giraffe'],['🐵','The monkey?','I want to see the monkey.','👉 I want to see|🐵 the monkey']],"Good idea! Let's go!"],
['fala','Excuse me, where is the lion?','🙋 excuse me|🦁 where is the lion'],
['responde','Do you like the safari park?','Yes! I want to come back!','👍 yes|🔁 I want to come back'],
['livre','Tell me about your favorite animal!','I love that animal too!','💖 my favorite animal']]},
{id:'birthday',n:19,eq:'🐶',curta:'The birthday party',cheia:'Happy birthday, my friend!',p:[
['diz','Today is a special day! The dog has a birthday party!','🐶 the dog|🎉 birthday party'],
['fala','Happy birthday, my friend!','🎂 happy birthday|👫 my friend'],
['escolhe','What present do you have for the dog?',[['⚽','A ball?','I have a ball for you!','👉 I have|⚽ a ball|🎁 for you'],['📖','A book?','I have a book for you!','👉 I have|📖 a book|🎁 for you'],['🎩','A hat?','I have a hat for you!','👉 I have|🎩 a hat|🎁 for you']],'Thank you! I love it!'],
['responde','Do you want some cake?','Yes, please! I love cake!','👍 yes, please|🎂 I love cake'],
['livre','What do you want for your birthday?','What a great present!','🎁 I want']]},
/* 20. o livro dela: histórias no passado, com ela contando */
{id:'starsad',n:20,eq:'⭐',curta:'The little star',cheia:'The moon helped the star go home.',p:[
['diz','Once upon a time, a little star fell from the sky.','📖 once upon a time|⭐ a little star|⬇️ fell'],
['responde','How was the star?','The star was sad.','⭐ the star|😢 was sad'],
['cena','starhappy'],['diz','Then, the moon helped the star go home.','🌙 the moon helped|⭐ the star|🏠 go home'],
['monta','The moon helped the star go home.','🌙 the moon|🤝 helped the star|🏠 go home'],
['cena','starsad'],['fala','Once upon a time, a little star fell from the sky.','📖 once upon a time|⭐ a little star|⬇️ fell from the sky'],
['cena','starhappy'],['fala','Then, the moon helped the star go home.','🌙 the moon helped|⭐ the star|🏠 go home']]},
{id:'piratemap',n:20,eq:'🏴‍☠️',curta:'The pirate monkey',cheia:'The monkey found a big treasure.',p:[
['diz','Once upon a time, a pirate monkey found a map.','📖 once upon a time|🐵 a pirate monkey|🗺️ a map'],
['cena','treasure'],['diz','He looked and looked, and he found a big treasure!','👀 he looked|💎 a big treasure'],
['ordem','What happened first?',['piratemap','treasure']],
['cena','piratemap'],['fala','Once upon a time, a pirate monkey found a map.','📖 once upon a time|🐵 a pirate monkey|🗺️ found a map'],
['cena','treasure'],['responde','What did the monkey find?','He found a big treasure!','🐵 he found|💎 a big treasure'],
['livre','What is in your treasure box?','Wow! What a beautiful treasure!','💎 my treasure']]},
{id:'alone',n:20,eq:'🐘',curta:'The surprise party',cheia:'His friends came with a big cake.',p:[
['diz','It was a special day, but the elephant was alone.','📅 a special day|🐘 the elephant|😢 was alone'],
['cena','party'],['diz','Then, his friends came with a big cake! Surprise!','👫 his friends came|🎂 a big cake'],
['ordem','What happened first?',['alone','party']],
['cena','alone'],['fala','The elephant was sad because he was alone.','🐘 the elephant was sad|❓ because|😢 he was alone'],
['cena','party'],['fala','Then, his friends came with a big cake!','👫 his friends came|🎂 with a big cake'],
['responde','How was the elephant at the end?','He was very happy!','🐘 he was|🥳 very happy'],
['livre','Now you are the storyteller! Tell me a story!','What a beautiful story! You are amazing!','📖 my story']]},
/* 21. meu corpo: mostrar, nomear e mexer */
{id:'bodyface',n:21,eq:'🦄',curta:'My face',cheia:'Open your eyes!',p:[
['toque',[[53,73],'Nose!','👃','nose'],[[73,31],'Ears!','👂','ears']],
['acha','Find the eyes!',[52,63],'👀'],['acha','Find the mouth!',[52,81],'👄'],
['opcoes','What is this?',[['👃','nose'],['👂','ears'],['🦶','foot']],0,'Nose!'],
['fala','Open your eyes!','👐 open|👀 your eyes'],['fala','Open your mouth!','👐 open|👄 your mouth']]},
{id:'bodyarms',n:21,eq:'🦄',curta:'My arms and legs',cheia:'Open your arms!',p:[
['toque',[[72,41],'Hand!','🖐️','hand'],[[38,81],'Foot!','🦶','foot']],
['acha','Find the arm!',[64,43,36,43],'💪'],['acha','Find the leg!',[61,72,42,75],'🦵'],
['fala','Open your arms!','👐 open|💪 your arms'],['cena','bodyleg'],['fala','Stand on one leg!','🧍 stand|🦵 on one leg'],
['qual','Open your arms!',['bodyarms','bodyleg','ugarden']]]},
{id:'bodyup',n:21,eq:'🦄',curta:'Move with me',cheia:'Put your arms up!',p:[
['fala','Put your arms up!','⬆️ put|💪 your arms up'],['cena','ugarden'],['fala','Sit down!','🪑 sit|⬇️ down'],['cena','cclap'],['fala','Clap your hands!','👏 clap|🖐️ your hands'],
['qual','Put your arms up!',['bodyup','ugarden','cclap']],['qual','Sit down!',['ugarden','bodyup','bodyleg']],
['responde','Do you want to play?','Yes, please!','👍 yes|💖 please']]},
/* 22. minhas roupas */
{id:'wdress',n:22,eq:'🦄',curta:'I wear a dress.',cheia:'I wear a dress.',p:[
['toque',[[50,68],'Dress!','👗','dress'],[[50,20],'Hat!','👒','hat']],['acha','Find the shoes!',[50,91],'👠'],
['fala','I wear a dress.','👉 I wear|👗 a dress'],['fala','I wear a hat.','👉 I wear|👒 a hat'],
['responde','What is this?',"It's a hat!","👉 it's|👒 a hat"]]},
{id:'wglasses',n:22,eq:'🦄',curta:'I wear glasses.',cheia:'I wear pants.',p:[
['toque',[[50,33],'Glasses!','👓','glasses'],[[48,77],'Pants!','👖','pants']],['acha','Find the shirt!',[50,57],'👕'],
['fala','I wear glasses.','👉 I wear|👓 glasses'],['fala','I wear pants.','👉 I wear|👖 pants'],
['qual','I wear glasses.',['wglasses','wdress','wjacket']]]},
{id:'wjacket',n:22,eq:'🦄',curta:'I wear a jacket.',cheia:'I wear a jacket.',p:[
['acha','Find the jacket!',[50,60],'🧥'],['fala','I wear a jacket.','👉 I wear|🧥 a jacket'],
['escolhe','What do you want to wear?',[['👗','dress','I wear a dress.','👉 I wear|👗 a dress'],['👖','pants','I wear pants.','👉 I wear|👖 pants'],['👠','shoes','I wear shoes.','👉 I wear|👠 shoes']],'So pretty!'],
['livre','What do you want to wear?','Wow! I love it!','👗 I wear']]},
/* 23. onde eu estou */
{id:'ubeach',n:23,eq:'🏖️',curta:"I'm at the beach!",cheia:"I'm in the snow!",p:[
['diz',"I'm at the beach!",'🦄 I am|🏖️ at the beach'],['acha','Find the hat!',[50,28],'👒'],['fala',"I'm at the beach!",'🦄 I am|🏖️ at the beach'],
['cena','usnow'],['responde','How is the weather?',"It's snowy!","👉 it's|❄️ snowy"],['fala',"I'm in the snow!",'🦄 I am|❄️ in the snow'],
['qual',"I'm at the beach!",['ubeach','usnow','uparty']]]},
{id:'uparty',n:23,eq:'🎉',curta:"I'm at the party!",cheia:"I'm in the garden!",p:[
['acha','Find the hat!',[55,24],'🎩'],['fala',"I'm at the party!",'🦄 I am|🎉 at the party'],
['cena','ugarden'],['toque',[[16,23],'Butterfly!','🦋','butterfly'],[[88,86],'Flower!','🌸','flower']],['fala',"I'm in the garden!",'🦄 I am|🌷 in the garden'],
['qual',"I'm in the garden!",['ugarden','uparty','usnow']]]},
{id:'usky',n:23,eq:'🎈',curta:'Where do you want to go?',cheia:"Let's go together!",p:[
['toque',[[50,22],'Balloon!','🎈','balloon'],[[17,51],'Rainbow!','🌈','rainbow']],['diz','In the sky!','🎈 in the sky'],
['fala',"Let's go together!","🚀 let's go|👫 together"],['qual',"I'm in the snow!",['usnow','ubeach','ugarden']],['qual',"I'm at the party!",['uparty','usky','ubeach']],
['livre','Where do you want to go?',"Good idea! Let's go!",'👉 I want to go']]},
/* 24. comidas gostosas: quente, fria, doce e as cores */
{id:'fcake',n:24,eq:'🎂',curta:'The cake is sweet.',cheia:'I want some cake, please.',p:[
['opcoes','What is it?',[['🎂','cake'],['🍕','pizza'],['🍎','apple']],0,'Cake!'],['acha','Where is the cake?',[37,55],'🎂'],
['fala','The cake is sweet.','🎂 the cake|🍬 is sweet'],['responde','What do you want?','I want some cake, please.','👉 I want|🎂 some cake|💖 please']]},
{id:'fhot',im:'pizza',n:24,eq:'🍕',curta:'The pizza is hot.',cheia:'The ice cream is cold.',p:[
['diz','The pizza is hot!','🍕 the pizza|🔥 is hot'],['fala','The pizza is hot.','🍕 the pizza|🔥 is hot'],['responde','Do you like the pizza?','It is delicious!','😋 it is delicious'],
['cena','icecream'],['fala','The ice cream is cold.','🍦 the ice cream|❄️ is cold'],
['qual','The pizza is hot.',['pizza','icecream','fcake']]]},
{id:'fapple',n:24,eq:'🍎',curta:'The apple is red.',cheia:'The banana is yellow.',p:[
['acha','Find the apple!',[50,58],'🍎'],['monta','The apple is red.','🍎 apple|🔴 red'],['fala','The apple is red.','🍎 the apple|🔴 is red'],
['cena','banana'],['fala','The banana is yellow.','🍌 the banana|🟡 is yellow'],['cena','cow'],['fala','The milk is white.','🥛 the milk|⚪ is white'],
['qual','The apple is red.',['fapple','banana','cow']]]},
/* 25. o que eu sei fazer */
{id:'cjump',n:25,eq:'🦘',curta:'I can jump!',cheia:'I can jump!',p:[
['fala','I can jump!','💪 I can|🦘 jump'],['responde','Can you jump?','Yes, I can!','👍 yes|💪 I can'],
['cena','cclap'],['fala','I can clap!','💪 I can|👏 clap'],['qual','I can jump!',['cjump','cclap','csleep']]]},
{id:'cdance',n:25,eq:'💃',curta:'I can dance!',cheia:'I love to dance!',p:[
['fala','I can dance!','💪 I can|💃 dance'],['responde','Can you dance?','Yes, I can!','👍 yes|💪 I can'],['fala','I love to dance!','💖 I love|💃 to dance'],
['qual','I can dance!',['cdance','csleep','fapple']],['livre','What do you like to do?','Wow! I like that too!','💖 I like']]},
{id:'csleep',n:25,eq:'😴',curta:'I can sleep.',cheia:'I sleep in my bed.',p:[
['responde','What do you want to do?','I want to sleep.','👉 I want|😴 to sleep'],['fala','I can sleep.','💪 I can|😴 sleep'],
['responde','Where do you sleep?','I sleep in my bed.','😴 I sleep|🛏️ in my bed'],
['responde','Can the cat fly a plane?',"No, I can't!","👎 no|🙅 I can't"],['qual','I can sleep.',['csleep','cjump','cdance']]]},
/* 26. do que eu gosto: sim, eu gosto / não, eu não gosto */
{id:'lcat',n:26,eq:'🐱',curta:'I like cats.',cheia:'Yes, I do!',p:[
['acha','Where is the cat?',[37,71],'🐱'],['fala','I like cats.','💖 I like|🐱 cats'],['responde','Do you like cats?','Yes, I do!','👍 yes|💖 I do'],
['escolhe','Do you like cats?',[['👍','yes','Yes, I do!','👍 yes|💖 I do'],['👎','no',"No, I don't.","👎 no|🙅 I don't"]],'Thank you for telling me!']]},
{id:'ldog',n:26,eq:'🐶',curta:'I like dogs.',cheia:'I like bunnies.',p:[
['acha','Where is the dog?',[62,71],'🐶'],['fala','I like dogs.','💖 I like|🐶 dogs'],
['escolhe','Do you like dogs?',[['👍','yes','Yes, I do!','👍 yes|💖 I do'],['👎','no',"No, I don't.","👎 no|🙅 I don't"]],'Thank you for telling me!'],
['cena','lbunny'],['acha','Where is the rabbit?',[82,75],'🐰'],['fala','I like bunnies.','💖 I like|🐰 bunnies']]},
{id:'lplay',im:'uparty',n:26,eq:'💖',curta:'What do you like?',cheia:'I like to dance.',p:[
['escolhe','What do you like to do?',[['💃','dance','I like to dance.','💖 I like|💃 to dance'],['🦘','jump','I love to jump.','💖 I love|🦘 to jump'],['🍕','pizza','I like pizza.','💖 I like|🍕 pizza']],'I like that too!'],
['responde','What is your favorite color?','I like pink!','💖 I like|🌸 pink'],['cena','bodyarms'],['fala','I love to play with you!','💖 I love|🎲 to play|👫 with you'],
['livre','Tell me about your favorite animal!','I love that animal too!','💖 my favorite animal']]}
];
/* perguntas soltas: só aparecem na lição surpresa, de vez em quando */
const SOLTAS=[
['balloon','What is your favorite color?','I love that color!','💖 color'],
['bearhappy','How do you feel today?','Thank you for telling me! I love talking with you!','💖 I am'],
['toys','What do you like to do?','Wow! I like that too!','💖 I like'],
['rabbits4','How old are you?','Wow! You are so big!','🎂 years old'],
['catbox','Where do you sleep?','Me too! I sleep in my bed!','🛏️ sleep']];
window.HISTORIAS={NIVEIS,H,SOLTAS};
/* roupas e acessórios que cada nível concluído libera no Dress up */
window.PREMIOS={1:['v6','h6'],2:['t5','h7'],3:['j4','z1'],4:['q6','h8'],5:['v7','g6'],6:['v8','h9'],7:['v9','h10'],8:['v10','h11'],9:['v11','h12'],10:['v12','h13'],
11:['t6','q7'],12:['s12','w4'],13:['t9','q10'],14:['s15','h19'],15:['t11','q12'],16:['s17','c5'],17:['t10','q11'],18:['s16','p5'],19:['s10','w5'],20:['v13','s11'],
21:['t15','n3'],22:['t16','n4'],23:['v16','g7'],24:['v14','h20'],25:['q16','t18'],26:['v15','c6']};
})();
