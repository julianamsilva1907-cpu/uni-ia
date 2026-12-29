/* Learn, níveis 5 a 26. Cada nível tem 3 histórias e muda o que ela aprende e o jeito de falar.
   Passos: toque (pontos que brilham), acha (tocar na imagem), conta (contar tocando), opcoes (escolher a resposta certa),
   fala (repetir com a Uni), responde (ela responde sozinha), escolhe (ela decide e pede),
   livre (resposta aberta), monta (tocar os desenhos na ordem da frase), qual (qual imagem é; a primeira é a certa), cena (troca a imagem), ordem (o que vem primeiro), diz (a Uni conta),
   cria (ela decide e a história muda: {a.f} nos passos seguintes usa a escolha 'a'), sozinha (com os quadros da história na tela, ela conta tudo sozinha).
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
{e:'🔎',n:'Mysteries',pt:'Mistérios: seguir pistas e explicar por que acha isso'},{e:'📅',n:'Tomorrow',pt:'O que vai acontecer: planos e o que ela vai fazer'},{e:'⏪',n:'Yesterday',pt:'Ontem: contar o que já aconteceu, na ordem'},
{e:'📏',n:'Bigger, faster',pt:'Comparar: maior, mais rápido, o melhor'},{e:'💡',n:'Good ideas',pt:'Resolver problemas: a ideia dela muda a história'},{e:'📖',n:'My own stories',pt:'Ela cria a história e conta sozinha, do começo ao fim'}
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
/* 21. mistério: seguir pistas e explicar por que acha isso */
{id:'mcake',n:21,eq:'🔎',curta:'Who ate the cake?',cheia:'We solved the mystery!',p:[
['diz','Oh no! Someone ate the birthday cake! Who was it?','😮 someone ate|🎂 the birthday cake'],
['acha','Look for clues! Touch the footprints!',[70,84,74,66],'🐾'],
['fala','The footprints are small, so it was not the elephant.','🐾 the footprints are small|➡️ so|🐘 it was not the elephant'],
['escolhe','Who do you think it was?',[['🐭','The mouse?','I think it was the mouse because the footprints are small.','🤔 I think|🐭 it was the mouse|❓ because|🐾 the footprints are small'],['🐱','The cat?','I think it was the cat because cats are very quiet.','🤔 I think|🐱 it was the cat|❓ because|🤫 cats are very quiet'],['🐻','The bear?','I think it was the bear because bears are always hungry.','🤔 I think|🐻 it was the bear|❓ because|😋 bears are always hungry']],"Good thinking! Let's find out!"],
['cena','mmouse'],['diz','Look! The mouse has cake on his face! We solved the mystery!','🐭 the mouse|🎂 has cake on his face|🔎 mystery'],
['responde','How do you know it was the mouse?','I know because he has cake on his face!','🤔 I know|❓ because|🎂 he has cake on his face'],
['livre','What will you say to the mouse?','I like your idea! Next time, the mouse will share!','🐭 to the mouse']]},
{id:'mhat',n:21,eq:'🎩',curta:'The missing hat',cheia:'The hat is a nest for the birds.',p:[
['diz','The bear is worried because he cannot find his red hat.','🐻 the bear is worried|❓ because|🎩 he cannot find his red hat'],
['responde','Why is the bear worried?','He is worried because he lost his red hat.','🐻 he is worried|❓ because|🎩 he lost his red hat'],
['escolhe','Where do you think the hat is?',[['🌳','In the garden?','I think it is in the garden because the window is open.','🤔 I think|🌳 it is in the garden|❓ because|🪟 the window is open'],['🛏️','Under the bed?','I think it is under the bed because it is dark there.','🤔 I think|🛏️ it is under the bed|❓ because|🌑 it is dark there'],['🍽️','In the kitchen?','I think it is in the kitchen because he ate breakfast there.','🤔 I think|🍽️ it is in the kitchen|❓ because|🥣 he ate breakfast there']],"Good thinking! Let's find out!"],
['cena','mnest'],['diz','The wind took the hat, and now it is a nest for the little birds!','💨 the wind took the hat|🪺 now it is a nest|🐤 for the little birds'],
['monta','The wind took the hat, and now it is a nest.','💨 the wind|🎩 took the hat|➡️ and now|🪺 it is a nest'],
['fala','The wind took the hat, and now it is a nest.','💨 the wind took the hat|➡️ and now|🪺 it is a nest'],
['livre','Should the bear take the hat back? Tell me why!','That is very kind! Thank you for explaining!','🎩 the hat|❓ because']]},
{id:'mshadow',n:21,eq:'🌙',curta:'The noise at night',cheia:'It was only the bunny.',p:[
['diz','It was a dark night, and the cat heard a strange noise.','🌙 a dark night|🐱 the cat|👂 heard a strange noise'],
['fala','The cat was scared because he saw a big shadow.','🐱 the cat was scared|❓ because|👤 he saw a big shadow'],
['opcoes','The shadow has long ears. Who has long ears?',[['🐰','bunny'],['🦆','duck'],['🐻','bear']],0,'The bunny has long ears!'],
['fala','I think it is the bunny because the shadow has long ears.','🤔 I think|🐰 it is the bunny|❓ because|👂 the shadow has long ears'],
['cena','mbunny'],['diz','Yes! It was only the bunny! She was thirsty, so she got some water.','🐰 it was only the bunny|💧 she got some water'],
['ordem','What happened first?',['mshadow','mbunny']],
['cena','mbunny'],['responde','Why did the bunny wake up?','She woke up because she was thirsty.','🐰 she woke up|❓ because|💧 she was thirsty'],
['livre','What do you do when you are scared?','Thank you for telling me! You are very brave!','🫂 when I am scared']]},
/* 22. o que vai acontecer: planos e futuro */
{id:'tpack',n:22,eq:'🧳',curta:'Tomorrow at the beach',cheia:'They are going to build a sandcastle.',p:[
['diz','Tomorrow, the dog and the bunny are going to the beach.','📅 tomorrow|🐶 the dog and the bunny|🏖️ are going to the beach'],
['escolhe','What are they going to take?',[['🕶️','Sunglasses?','They are going to take sunglasses because it is going to be sunny.','👉 they are going to take|🕶️ sunglasses|❓ because|☀️ it is going to be sunny'],['⚽','A ball?','They are going to take a ball because they want to play.','👉 they are going to take|⚽ a ball|❓ because|🤸 they want to play'],['🍉','Watermelon?','They are going to take watermelon because they are going to be hungry.','👉 they are going to take|🍉 watermelon|❓ because|😋 they are going to be hungry']],'What a good plan!'],
['monta','Tomorrow, they are going to build a big sandcastle.','📅 tomorrow|👉 they are going to|🏗️ build|🏰 a big sandcastle'],
['fala','Tomorrow, they are going to build a big sandcastle.','📅 tomorrow|🏗️ they are going to build|🏰 a big sandcastle'],
['ordem','What are they going to do first?',['tpack','tbeach']],
['cena','tbeach'],['diz','The next day, they went to the beach and built the biggest sandcastle!','📅 the next day|🏖️ they went to the beach|🏰 the biggest sandcastle'],
['livre','What are you going to do tomorrow?','That sounds like a great day!','📅 tomorrow|👉 I am going to']]},
{id:'tdream',n:22,eq:'🚀',curta:'When I grow up',cheia:'He is going to be an astronaut.',p:[
['diz','Every night, the monkey looks at the moon and dreams.','🌙 every night|🐵 the monkey looks at the moon|💭 and dreams'],
['fala','When the monkey grows up, he is going to be an astronaut.','🐵 when the monkey grows up|👉 he is going to be|👨‍🚀 an astronaut'],
['opcoes','How is he going to get to the moon?',[['🚌','bus'],['🚀','rocket'],['⛵','boat']],1,'He is going to fly in a rocket!'],
['cena','trocket'],['responde','What is the monkey going to do?','He is going to fly to the moon in a big rocket.','👉 he is going to|🌙 fly to the moon|🚀 in a big rocket'],
['escolhe','What are you going to be when you grow up?',[['👩‍⚕️','A doctor?','When I grow up, I am going to be a doctor because I like to help.','🎂 when I grow up|👩‍⚕️ I am going to be a doctor|❓ because|🤝 I like to help'],['👩‍🎨','An artist?','When I grow up, I am going to be an artist because I love to paint.','🎂 when I grow up|👩‍🎨 I am going to be an artist|❓ because|🖌️ I love to paint'],['👩‍🏫','A teacher?','When I grow up, I am going to be a teacher because I love to learn.','🎂 when I grow up|👩‍🏫 I am going to be a teacher|❓ because|📚 I love to learn']],'You can be anything you want!'],
['livre','What else do you want to do when you grow up?','Wow! What a beautiful dream!','💭 my dream']]},
{id:'tclouds',n:22,eq:'⛈️',curta:'The dark clouds',cheia:'They are not going to get wet.',p:[
['diz','Look at the dark clouds! The elephant and the duck are having a picnic.','☁️ the dark clouds|🐘 the elephant and the duck|🧺 are having a picnic'],
['acha','Touch the dark clouds!',[68,24,86,14],'☁️'],
['fala','The sky is dark, so it is going to rain soon.','☁️ the sky is dark|➡️ so|🌧️ it is going to rain soon'],
['escolhe','What are they going to do?',[['⛺','Make a tent?','They are going to make a tent, so they can stay dry.','👉 they are going to|⛺ make a tent|➡️ so|👍 they can stay dry'],['🏃','Run home?','They are going to run home before it rains.','👉 they are going to|🏠 run home|🌧️ before it rains'],['🌳','Hide under a tree?','They are going to hide under a tree until the rain stops.','👉 they are going to|🌳 hide under a tree|🌧️ until the rain stops']],"Good idea! Let's see what they did!"],
['cena','ttent'],['diz','They made a tent with the blanket, and they finished the picnic inside!','⛺ they made a tent|🧺 they finished the picnic|👉 inside'],
['responde','Are they going to get wet?','No, they are not going to get wet because they are inside the tent.','👎 no|💧 they are not going to get wet|❓ because|⛺ they are inside the tent'],
['livre','What are you going to do on the next rainy day?','I want to do that too!','🌧️ on a rainy day']]},
/* 23. ontem: contar o que já aconteceu */
{id:'yshells',n:23,eq:'🐚',curta:'A shell for mom',cheia:'She gave a shell to her mom.',p:[
['diz','Yesterday, the bunny went to the beach and found five shells.','📅 yesterday|🏖️ the bunny went to the beach|🐚 and found five shells'],
['responde','What did the bunny do yesterday?','She went to the beach and found five shells.','🏖️ she went to the beach|➡️ and|🐚 found five shells'],
['cena','yhome'],['diz','Then, she went home and gave the most beautiful shell to her mom.','🏠 then she went home|🎁 and gave|🐚 the most beautiful shell|💛 to her mom'],
['ordem','What happened first?',['yshells','yhome']],
['cena','yhome'],['fala','She went home and gave the shell to her mom.','🏠 she went home|🎁 and gave the shell|💛 to her mom'],
['responde','Why was her mom so happy?','She was happy because the bunny gave her a present.','😊 she was happy|❓ because|🎁 the bunny gave her a present'],
['livre','What did you do yesterday?','Wow! Thank you for telling me about your day!','📅 yesterday|👉 I']]},
{id:'ycookies',n:23,eq:'🍪',curta:'The burned cookies',cheia:'They ate fruit and laughed.',p:[
['diz','Yesterday, the bear and the cat made cookies, but they went out to play.','📅 yesterday|🍪 the bear and the cat made cookies|⚠️ but|⚽ they went out to play'],
['escolhe','What do you think happened to the cookies?',[['🔥','They burned?','I think the cookies burned because nobody was watching.','🤔 I think|🔥 the cookies burned|❓ because|👀 nobody was watching'],['🐭','A mouse ate them?','I think a mouse ate the cookies when they were outside.','🤔 I think|🐭 a mouse ate the cookies|🚪 when they were outside'],['😋','They were perfect?','I think the cookies were perfect and very sweet.','🤔 I think|🍪 the cookies were perfect|😋 and very sweet']],"Good thinking! Let's find out!"],
['cena','yburned'],['diz','Oh no! They forgot the cookies in the oven, and the cookies burned!','😮 they forgot the cookies|🔥 in the oven|🍪 and the cookies burned'],
['fala','They forgot the cookies in the oven, so the cookies burned.','🍪 they forgot the cookies|🔥 in the oven|➡️ so|😮 the cookies burned'],
['cena','yfruit'],['diz','But they were not sad! They made a fruit salad and laughed together.','😊 they were not sad|🍓 they made a fruit salad|😂 and laughed together'],
['responde','What did they eat in the end?','In the end, they made a fruit salad and ate it together.','🏁 in the end|🍓 they made a fruit salad|👫 and ate it together'],
['livre','Tell me about something funny that happened to you!','That is so funny! I love your stories!','😂 it was funny']]},
{id:'ytooth',n:23,eq:'🦷',curta:'The first tooth',cheia:'He found a shiny coin.',p:[
['diz','Last night, the puppy lost his first tooth, and he was very proud.','🌙 last night|🐶 the puppy lost|🦷 his first tooth|😊 he was very proud'],
['fala','Last night, the puppy lost his first tooth.','🌙 last night|🐶 the puppy lost|🦷 his first tooth'],
['diz','He put the tooth under his pillow and went to sleep.','🦷 he put the tooth|🛏️ under his pillow|😴 and went to sleep'],
['responde','Where did he put the tooth?','He put the tooth under his pillow and went to sleep.','🦷 he put the tooth|🛏️ under his pillow|😴 and went to sleep'],
['cena','ycoin'],['diz','When he woke up in the morning, he found a shiny coin!','☀️ when he woke up|🔎 he found|🪙 a shiny coin'],
['monta','When he woke up, he found a shiny coin.','☀️ when he woke up|🔎 he found|🪙 a shiny coin'],
['responde','What happened in the morning?','When he woke up, he found a shiny coin.','☀️ when he woke up|🔎 he found|🪙 a shiny coin'],
['livre','What would you buy with the shiny coin?','What a great idea!','🪙 I would buy']]},
/* 24. comparar: maior, mais rápido, o melhor */
{id:'krace',n:24,eq:'🏁',curta:'The big race',cheia:'The rabbit was the fastest.',p:[
['diz','The giraffe, the rabbit and the turtle are ready for a race.','🦒 the giraffe|🐰 the rabbit|🐢 the turtle|🏁 ready for a race'],
['fala','The giraffe is taller than the rabbit, and the turtle is the shortest.','🦒 the giraffe is taller|🐰 than the rabbit|🐢 the turtle is the shortest'],
['escolhe','Who do you think is going to win?',[['🐰','The rabbit?','I think the rabbit is going to win because he is faster than the turtle.','🐰 I think the rabbit|🏆 is going to win|❓ because|💨 he is faster than the turtle'],['🦒','The giraffe?','I think the giraffe is going to win because she has the longest legs.','🦒 I think the giraffe|🏆 is going to win|❓ because|🦵 she has the longest legs'],['🐢','The turtle?','I think the turtle is going to win because she never stops.','🐢 I think the turtle|🏆 is going to win|❓ because|💪 she never stops']],'Ready, set, go!'],
['cena','kfinish'],['diz','The rabbit was the fastest, but he waited for the turtle, and they finished together!','🐰 the rabbit was the fastest|🤝 but he waited|🐢 for the turtle|🏁 they finished together'],
['responde','Who was faster, the rabbit or the turtle?','The rabbit was faster than the turtle, but he waited for her.','🐰 the rabbit was faster|🐢 than the turtle|🤝 but he waited for her'],
['livre','Are you faster than your friends? Tell me about it!','Wow! I want to race with you!','💨 I am faster']]},
{id:'kboxes',n:24,eq:'🎁',curta:'Three presents',cheia:'The smallest box had the best surprise.',p:[
['diz','There are three presents, and the monkey can choose only one.','🎁 three presents|🐵 the monkey|☝️ can choose only one'],
['acha','Touch the biggest present!',[32,72],'🎁'],['acha','Now, touch the smallest present!',[77,82],'🎁'],
['fala','The red box is bigger than the blue box, and the golden box is the smallest.','🟥 the red box is bigger|🟦 than the blue box|🟨 the golden box is the smallest'],
['escolhe','Which box would you choose?',[['🟥','The red box?','I would choose the red box because it is the biggest.','👉 I would choose|🟥 the red box|❓ because|🐘 it is the biggest'],['🟦','The blue box?','I would choose the blue box because it is not too big and not too small.','👉 I would choose|🟦 the blue box|❓ because|👌 not too big and not too small'],['🟨','The golden box?','I would choose the golden box because it is the most beautiful.','👉 I would choose|🟨 the golden box|❓ because|✨ it is the most beautiful']],"Good choice! Let's see what the monkey did!"],
['cena','kopen'],['diz','The monkey chose the smallest box, and it had the best surprise!','🐵 the monkey chose|🟨 the smallest box|🎉 it had the best surprise'],
['responde','What was inside the smallest box?','There was a shining star inside the smallest box.','⭐ there was a shining star|🟨 inside the smallest box'],
['livre','What is the best present you ever got?','That is the best present ever!','🎁 the best present']]},
{id:'kplaces',n:24,eq:'🐧',curta:'The penguin on vacation',cheia:'The beach is hotter than the snow.',p:[
['diz','The penguin lives in the snow, and the lion lives where it is hot.','🐧 the penguin|❄️ lives in the snow|🦁 the lion|☀️ lives where it is hot'],
['fala',"The penguin's home is colder than the lion's home.","🐧 the penguin's home|❄️ is colder|🦁 than the lion's home"],
['opcoes','Which one is the coldest?',[['🍲','soup'],['🌞','sun'],['🧊','ice']],2,'The ice is the coldest!'],
['cena','kvisit'],['diz','One day, the penguin visited the lion, and they ate the biggest ice cream in the world!','📅 one day|🐧 the penguin visited the lion|🍦 the biggest ice cream'],
['fala','The penguin thinks ice cream is better than snow.','🐧 the penguin thinks|🍦 ice cream|👍 is better than|❄️ snow'],
['responde','Why did the penguin like the ice cream?','He liked it because it was colder and sweeter than snow.','🐧 he liked it|❓ because|❄️ it was colder|🍬 and sweeter than snow'],
['livre','Which is better, the beach or the snow? Tell me why!','I love how you explain things!','👍 it is better|❓ because']]},
/* 25. resolver problemas: a ideia dela muda a cena */
{id:'rriver',n:25,eq:'🌉',curta:'The broken bridge',cheia:'They crossed the river.',p:[
['diz','The bridge is broken, so the cat and the dog cannot cross the river.','🌉 the bridge is broken|➡️ so|🐱 the cat and the dog|🌊 cannot cross the river'],
['responde','What is the problem?','They cannot cross the river because the bridge is broken.','🌊 they cannot cross the river|❓ because|🌉 the bridge is broken'],
['cria','a','You are the helper! What can they do?',[
['🛶','Make a boat?','boat',{f:'They can make a boat because there is a lot of wood.',p:'👉 they can|🛶 make a boat|❓ because|🪵 there is a lot of wood',r:'They made a boat with the wood, and they crossed the river!',q:'🛶 they made a boat|🌊 they crossed the river',w:'They made a boat, so they crossed the river.',x:'🛶 they made a boat|➡️ so|🌊 they crossed the river'}],
['🐘','Ask the elephant?','elephant',{f:'They can ask the elephant for help because he is very strong.',p:'👉 they can|🐘 ask the elephant for help|❓ because|💪 he is very strong',r:'The elephant carried them on his back, and they crossed the river!',q:'🐘 the elephant carried them|🌊 they crossed the river',w:'The elephant helped them, so they crossed the river.',x:'🐘 the elephant helped them|➡️ so|🌊 they crossed the river'}],
['🎈','Fly with balloons?','balloons',{f:'They can fly over the river if they have a lot of balloons.',p:'👉 they can|🌊 fly over the river|🎈 if they have a lot of balloons',r:'They used a lot of balloons, and they flew over the river!',q:'🎈 they used balloons|🌊 they flew over the river',w:'They used balloons, so they flew over the river.',x:'🎈 they used balloons|➡️ so|🌊 they flew over the river'}]],"What a smart idea!"],
['fala','{a.f}','{a.p}'],
['cena','rriver{a.s}'],['diz','{a.r}','{a.q}'],
['responde','How did they solve the problem?','{a.w}','{a.x}'],
['livre','Tell me another idea to cross the river!','Wow! You are so good at solving problems!','💡 another idea']]},
{id:'rkite',n:25,eq:'🪁',curta:'The kite in the tree',cheia:'They got the kite back.',p:[
['diz','The bunny was flying her kite, but the wind blew, and now it is in a tall tree.','🐰 the bunny|💨 the wind blew|🪁 the kite|🌳 is in a tall tree'],
['responde','Why is the bunny sad?','She is sad because her kite is in a tall tree.','🐰 she is sad|❓ because|🪁 her kite|🌳 is in a tall tree'],
['cria','a','Who can help the bunny?',[
['🦒','The giraffe?','giraffe',{f:'If the giraffe helps, she can get the kite with her long neck.',p:'❓ if the giraffe helps|🪁 she can get the kite|🦒 with her long neck',r:'The giraffe got the kite with her long neck! The bunny said thank you!',q:'🦒 the giraffe|🪁 got the kite|🙏 thank you',w:'The giraffe helped because she is the tallest.',x:'🦒 the giraffe helped|❓ because|⬆️ she is the tallest'}],
['🐵','The monkey?','monkey',{f:'If the monkey helps, he can climb the tree and get the kite.',p:'❓ if the monkey helps|🌳 he can climb the tree|🪁 and get the kite',r:'The monkey climbed the tree and got the kite! The bunny said thank you!',q:'🐵 the monkey|🌳 climbed the tree|🙏 thank you',w:'The monkey helped because he can climb very well.',x:'🐵 the monkey helped|❓ because|🌳 he can climb very well'}],
['🐻','The bear?','bear',{f:'If the bear helps, he can bring a ladder and get the kite.',p:'❓ if the bear helps|🪜 he can bring a ladder|🪁 and get the kite',r:'The bear brought a ladder and got the kite! The bunny said thank you!',q:'🐻 the bear|🪜 brought a ladder|🙏 thank you',w:'The bear helped because he had a long ladder.',x:'🐻 the bear helped|❓ because|🪜 he had a long ladder'}]],'What a smart idea!'],
['fala','{a.f}','{a.p}'],
['cena','rkite{a.s}'],['diz','{a.r}','{a.q}'],
['responde','Who helped the bunny, and why?','{a.w}','{a.x}'],
['livre','Tell me about a time when you helped someone!','You have a big heart! I am proud of you!','🤝 I helped']]},
{id:'rrain',n:25,eq:'🌧️',curta:'If it rains',cheia:'They had fun in the rain.',p:[
['diz','The friends want to play outside, but it is raining a lot.','👫 the friends|⚽ want to play outside|🌧️ but it is raining a lot'],
['fala','They want to play outside, but it is raining a lot.','⚽ they want to play outside|⚠️ but|🌧️ it is raining a lot'],
['cria','a','What can we do if it rains?',[
['🏰','Build a fort?','fort',{f:'If it rains, we can build a fort in the living room.',p:'🌧️ if it rains|🏰 we can build a fort|🛋️ in the living room',r:'They built a fort with blankets and told stories inside!',q:'🏰 they built a fort|📖 and told stories',w:'They stayed inside and built a fort with blankets.',x:'🏠 they stayed inside|➡️ and|🏰 built a fort with blankets'}],
['👢','Jump in puddles?','puddles',{f:'If it rains, we can put on our boots and jump in the puddles.',p:'🌧️ if it rains|👢 we can put on our boots|💦 and jump in the puddles',r:'They put on their boots and jumped in all the puddles!',q:'👢 they put on their boots|💦 and jumped in the puddles',w:'They put on their boots and jumped in the puddles.',x:'👢 they put on their boots|➡️ and|💦 jumped in the puddles'}],
['🎂','Bake a cake?','cake',{f:'If it rains, we can stay inside and bake a cake together.',p:'🌧️ if it rains|🏠 we can stay inside|🎂 and bake a cake together',r:'They baked a chocolate cake together, and it was delicious!',q:'🎂 they baked a cake|😋 it was delicious',w:'They stayed inside and baked a chocolate cake.',x:'🏠 they stayed inside|➡️ and|🎂 baked a chocolate cake'}]],'What a smart idea!'],
['fala','{a.f}','{a.p}'],
['cena','rrain{a.s}'],['diz','{a.r}','{a.q}'],
['responde','What did they do when it rained?','{a.w}','{a.x}'],
['livre','What do you do if your friend is sad?','You are a wonderful friend!','💛 if my friend is sad']]},
/* 26. ela cria a história: escolhe quem, onde e como termina, e conta sozinha do começo ao fim */
{id:'shero',im:'sherocatcastle',n:26,eq:'🦸',curta:'My hero',cheia:'I made my own story!',p:[
['cria','a','You are the writer today! Who is the hero of your story?',[['🐱','A brave cat?','cat',{h:'a brave cat',t:'the cat'}],['🐻','A funny bear?','bear',{h:'a funny bear',t:'the bear'}],['🐰','A little bunny?','bunny',{h:'a little bunny',t:'the bunny'}]],'Great choice!'],
['cria','b','Where does the story happen?',[['🏰','In a castle?','castle',{g:'went to a magic castle',l:'🏰 went to a magic castle'}],['🌊','Under the sea?','sea',{g:'went to the bottom of the sea',l:'🌊 went to the bottom of the sea'}],['🌙','On the moon?','moon',{g:'went to the moon in a rocket',l:'🌙 went to the moon in a rocket'}]],'Great choice!'],
['cena','shero{a.s}{b.s}'],['fala','Once upon a time, {a.h} {b.g}.','📖 once upon a time|{a.e} {a.h}|{b.l}'],
['cria','c','What happened next?',[['💎','A treasure?','treasure',{g:'found a golden treasure',l:'💎 found a golden treasure'}],['🐲','A baby dragon?','dragon',{g:'made friends with a baby dragon',l:'🐲 made friends with a baby dragon'}],['💃','A big party?','party',{g:'danced all night at a big party',l:'💃 danced all night at a big party'}]],'I love your story!'],
['cena','send{a.s}{c.s}'],['fala','Then, {a.t} {c.g}.','➡️ then|{a.e} {a.t}|{c.l}'],
['sozinha','Now tell me the whole story, from the beginning to the end!',['shero{a.s}{b.s}','send{a.s}{c.s}'],'What a wonderful story! You are a real writer!']]},
{id:'sdragon',im:'sdragoncold',n:26,eq:'🐲',curta:'The little dragon',cheia:'I made a dragon story!',p:[
['diz','This is the little dragon, and today he has a problem.','🐲 the little dragon|⚠️ has a problem'],
['cria','a','What is his problem?',[['🥶','He is cold?','cold',{f:'The little dragon was cold because he could not make fire.',p:'🐲 the little dragon|🥶 was cold|❓ because|🔥 he could not make fire'}],['🍽️','He is hungry?','hungry',{f:'The little dragon was hungry because he lost his lunch.',p:'🐲 the little dragon|🍽️ was hungry|❓ because|🧺 he lost his lunch'}],['😢','He is lonely?','lonely',{f:'The little dragon was lonely because he had no friends.',p:'🐲 the little dragon|😢 was lonely|❓ because|👫 he had no friends'}]],'Poor little dragon!'],
['cena','sdragon{a.s}'],['fala','{a.f}','{a.p}'],
['cria','b','Who is going to help him?',[['🧚','A kind fairy?','fairy',{h:'a kind fairy'}],['🐘','A strong elephant?','elephant',{h:'a strong elephant'}],['🐵','A clever monkey?','monkey',{h:'a clever monkey'}]],'Great choice!'],
['cena','shelp{b.s}'],['fala','But {b.h} came to help him.','⚠️ but|{b.e} {b.h}|🤝 came to help him'],
['cria','c','How does your story end?',[['🥞','With pancakes?','pancakes',{g:'they ate pancakes and laughed together',l:'🥞 they ate pancakes|😂 and laughed together'}],['✨','With the stars?','stars',{g:'they looked at the stars together',l:'✨ they looked at the stars|👫 together'}],['🎵','With a song?','song',{g:'they sang a beautiful song together',l:'🎵 they sang a beautiful song|👫 together'}]],'I love your story!'],
['cena','sfim{b.s}{c.s}'],['fala','In the end, {c.g}.','🏁 in the end|{c.l}'],
['sozinha','Now tell me the whole story, from the beginning to the end!',['sdragon{a.s}','shelp{b.s}','sfim{b.s}{c.s}'],'What a wonderful story! You are a real writer!']]},
{id:'suni',im:'sunicandy',n:26,eq:'🦄',curta:'Uni and I',cheia:'Our own adventure!',p:[
['diz','This story is about you and me! We are going on an adventure!','🦄 you and me|🗺️ on an adventure'],
['cria','a','Where do we go?',[
['🍭','To candy land?','candy',{g:'went to candy land',l:'🍭 went to candy land',e1:'🍫',l1:'A chocolate river?',g1:'a chocolate river',e2:'🍪',l2:'A cookie house?',g2:'a house made of cookies'}],
['🐠','To the ocean?','ocean',{g:'went deep into the ocean',l:'🐠 went deep into the ocean',e1:'🐋',l1:'A friendly whale?',g1:'a friendly whale',e2:'🧜‍♀️',l2:'A little mermaid?',g2:'a little mermaid'}],
['🌴','To the jungle?','jungle',{g:'went to the jungle',l:'🌴 went to the jungle',e1:'🐯',l1:'A sleeping tiger?',g1:'a sleeping tiger',e2:'🦜',l2:'A talking parrot?',g2:'a talking parrot'}]],'I am so excited!'],
['cena','suni{a.s}'],['fala','One day, Uni and I {a.g}.','📅 one day|🦄 Uni and I|{a.l}'],
['cria','b','What did we see there?',[['{a.e1}','{a.l1}','1',{h:'{a.g1}'}],['{a.e2}','{a.l2}','2',{h:'{a.g2}'}]],'Wow! That is amazing!'],
['cena','suni{a.s}{b.s}'],['fala','We were surprised because we saw {b.h}.','😮 we were surprised|❓ because|{b.e} we saw {b.h}'],
['cria','c','How does our adventure end?',[['📸','With a photo?','photo',{g:'we took a photo, so we will always remember',l:'📸 we took a photo|➡️ so|💖 we will always remember'}],['🎁','With a present?','present',{g:'we brought a present home for the family',l:'🎁 we brought a present|🏠 home for the family'}],['😴','With a good sleep?','sleep',{g:'we came home and slept like babies',l:'🏠 we came home|😴 and slept like babies'}]],'I love our story!'],
['cena','sunifim{c.s}'],['fala','In the end, {c.g}.','🏁 in the end|{c.l}'],
['sozinha','Now tell me the whole story, from the beginning to the end!',['suni{a.s}','suni{a.s}{b.s}','sunifim{c.s}'],'What a wonderful story! You are a real writer!']]}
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
