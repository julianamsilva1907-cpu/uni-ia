/* Learn, níveis 5 a 10. Cada nível tem 3 histórias e muda o que ela aprende e o jeito de falar.
   Passos: toque (pontos que brilham), acha (tocar na imagem), conta (contar tocando), opcoes (escolher a resposta certa),
   fala (repetir com a Uni), responde (ela responde sozinha), escolhe (ela decide e pede), manda (a Uni obedece),
   livre (resposta aberta), cena (troca a imagem), ordem (o que vem primeiro), diz (a Uni conta).
   Posições em % da imagem. Partes da frase: "emoji palavra|emoji palavra". */
(()=>{
const lugar=(y,x=24)=>`<svg viewBox="0 0 48 48" width="1em" height="1em"><path d="M8 ${y==='in'?18:y==='on'?24:10}h32v${y==='under'?5:20}H8z" fill="#c98a4b" stroke="#2b2150" stroke-width="2"/>${y==='under'?'<path d="M11 15v27M37 15v27" stroke="#2b2150" stroke-width="4"/>':''}<circle cx="${x}" cy="${y==='in'?17:y==='on'?15:33}" r="8" fill="#ff5fa2" stroke="#2b2150" stroke-width="2"/>${y==='in'?'<path d="M8 22h32v16H8z" fill="#e0a463" stroke="#2b2150" stroke-width="2"/>':''}</svg>`;
const IN=lugar('in'),ON=lugar('on'),UNDER=lugar('under');
const NIVEIS=[
{e:'🎈',n:'Playing',pt:'Brincando: quem é e o que faz'},{e:'🍽️',n:'Eating',pt:'Comendo: frases com objeto'},{e:'🌙',n:'Sleeping',pt:'Dormindo: frases com lugar'},{e:'✨',n:'Doing things',pt:'Várias ações'},
{e:'🎨',n:'Colors',pt:'Cores: responder "que cor é?"'},{e:'🔢',n:'Numbers',pt:'Números: contar e responder "quantos?"'},{e:'📦',n:'Where is it?',pt:'Lugares: dentro, em cima, embaixo'},
{e:'💛',n:'Feelings',pt:'Sentimentos: como ele se sente e o que quer'},{e:'💬',n:"Let's talk",pt:'Conversa: pedir, escolher e agradecer'},{e:'📚',n:'Big stories',pt:'Histórias com começo e fim, contadas por ela'}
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
['fala','The bear has a blue car.','🐻 bear|🔵 blue|🚙 car'],
['manda','Uni, jump!','🦄 Uni|🦘 jump','feliz','I love to jump!']]},
{id:'balloon',n:5,eq:'🐘',curta:'The balloon is green.',cheia:'The elephant has a green balloon.',p:[
['toque',[[33,52],"It's an elephant.",'🐘','elephant'],[[75,21],"It's a balloon.",'<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg>','balloon']],
['responde','What color is the balloon?',"It's green!",'<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg> balloon|🟢 green'],
['fala','The elephant has a green balloon.','🐘 elephant|🟢 green|<svg width="1em" height="1em" viewBox="0 0 40 40"><path d="M20 27q-3 6 1 12" stroke="#7a6a9a" stroke-width="2" fill="none"/><path d="M17 29l3-4 3 4z" fill="#219150"/><ellipse cx="20" cy="14" rx="11.5" ry="13.5" fill="#2fbf5b"/><ellipse cx="15.5" cy="9" rx="3" ry="4.5" fill="#fff" opacity=".55"/></svg> balloon'],
['livre','What is your favorite color?','I love that color!','💖 color']]},
/* 6. números */
{id:'birds2',n:6,eq:'🐤',curta:'Two birds are singing.',cheia:'Two birds are singing.',p:[
['conta',[[28,50],[69,48]],'🐤','Two birds!'],
['responde','How many birds?','Two birds!','2️⃣ two|🐤 birds'],
['fala','Two birds are singing.','2️⃣ two|🐤 birds|🎶 singing'],
['manda','Uni, dance!','🦄 Uni|💃 dance','feliz','I love to dance!']]},
{id:'ducks3',n:6,eq:'🦆',curta:'Three ducks are swimming.',cheia:'Three ducks are swimming.',p:[
['conta',[[20,60],[48,60],[76,59]],'🦆','Three ducks!'],
['opcoes','How many ducks?',[['2️⃣','two'],['3️⃣','three'],['4️⃣','four']],1,'Three ducks!'],
['responde','How many ducks?','Three ducks!','3️⃣ three|🦆 ducks'],
['fala','Three ducks are swimming.','3️⃣ three|🦆 ducks|🏊 swimming']]},
{id:'rabbits4',n:6,eq:'🐰',curta:'Four rabbits are jumping.',cheia:'Four rabbits are jumping.',p:[
['conta',[[17,51],[39,48],[62,51],[83,51]],'🐰','Four rabbits!'],
['responde','How many rabbits?','Four rabbits!','4️⃣ four|🐰 rabbits'],
['responde','What are the rabbits doing?','They are jumping!','🐰 rabbits|🦘 jumping'],
['fala','Four rabbits are jumping.','4️⃣ four|🐰 rabbits|🦘 jumping'],
['livre','How old are you?','Wow! You are so big!','🎂 years old']]},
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
['fala','The monkey is on the table.',[['🐵','monkey'],[ON,'on the table']]],
['livre','Where do you sleep?','Me too! I sleep in my bed!','🛏️ sleep'],
['manda','Good night, Uni!','🌙 good night|🦄 Uni','dormindo','Good night!']]},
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
['fala','She wants a carrot.','🐰 she|🥕 a carrot'],
['manda','Uni, eat!','🦄 Uni|🍎 eat','comendo','Yummy! Thank you!']]},
{id:'cattired',n:8,eq:'🐱',curta:'The cat is tired.',cheia:'The cat is tired. She wants to sleep.',p:[
['responde','How does the cat feel?','She is tired!','🐱 she|😴 tired'],
['fala','She wants to sleep.','🐱 she|🛏️ to sleep'],
['responde','What does the cat want?','She wants to sleep!','🐱 she|🛏️ to sleep'],
['livre','And you? How do you feel today?','Thank you for telling me! I love talking with you!','💖 I am']]},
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
['escolhe','What do you want to play with?',[['⚽','The ball?',"Let's play with the ball!",'🤸 play|⚽ the ball'],['🚗','The car?',"Let's play with the car!",'🤸 play|🚗 the car'],['🧸','The teddy bear?',"Let's play with the teddy bear!",'🤸 play|🧸 the teddy bear']],'Great idea!'],
['livre','What do you like to do?','Wow! I like that too!','💖 I like'],
['manda','Uni, play with me!','🦄 Uni|🤸 play','feliz','Yay! I love to play with you!']]},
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
['livre','Now you are the storyteller! Tell me a story!','What a beautiful story! You are amazing!','📖 my story']]}
];
window.HISTORIAS={NIVEIS,H};
/* roupas e acessórios que cada nível concluído libera no Dress up */
window.PREMIOS={1:['v6','h6'],2:['t5','h7'],3:['j4','z1'],4:['q6','h8'],5:['v7','g6'],6:['v8','h9'],7:['v9','h10'],8:['v10','h11'],9:['v11','h12'],10:['v12','h13']};
})();
