// Questions for the two intermediate apps (g7 and g8). Same formats as content.js, written in a shorter way:
//   F(id, skill, lesson, 'the|sentence|in|pieces', index of the wrong piece from 0, right piece, host line, why, English)
//   E(id, skill, lesson, start, English, [text, host line, why] ×3), with the right ending first
// All original sentences, at A2. Never reuse or rename an id: progress is saved under it.
const F = (id, s, l, w, bad, fix, say, why, en) => ({ id, k: 'fix', s, l, w: w.split('|'), bad, fix, say, why, en });
const E = (id, s, l, stem, en, ...opts) => ({ id, k: 'end', s, l, stem, en, opts });

export const UNITS = [
  { n: 1, name: 'Amigos y planes', ready: true, lessons: [
    ['Cómo eres, cómo estás', 'ser, estar, ponerse', ['ser']],
    ['El instituto', 'muy, mucho, demasiados', ['cua']],
    ['¿Quedamos?', 'voy a ir, venir, traer', ['ira']],
  ] },
  { n: 2, name: 'Gente extraordinaria', ready: true, lessons: [
    ['Vidas de artistas', 'nací, pintó, hizo', ['ind']],
    ['Campeones', 'vi a mi profe, dijo, tuvo', ['apr']],
    ['Sueños', 'a los diez años, primer', ['dur']],
  ] },
  { n: 3, name: 'Antes y ahora', lessons: [['La vida de antes', 'era, vivía, jugaba'], ['Escuela y juegos', 'el mío, el tuyo'], ['Los medios', 'estoy leyendo']] },
  { n: 4, name: 'Viajes', lessons: [['Viajar', 'he viajado'], ['Hacer planes', 'lo, la, los, las'], ['Aventuras', 'me da miedo']] },
  { n: 5, name: 'Ropa y objetos', lessons: [['Hacer cosas', 'para, necesito'], ['La ropa', 'este, ese, aquel'], ['De compras', 'me lo llevo']] },
  { n: 6, name: 'La gran liada', lessons: [['Deportes', 'todo mezclado'], ['Naturaleza', 'todo mezclado'], ['Experiencias', 'todo mezclado']] },
];

export const SKILLS = {
  ser: { u: 1, name: 'ser, estar, ponerse', en: 'Ser is what you’re like, estar is how you are now, ponerse is how you react.', ex: 'Es tímido, pero hoy está contento.' },
  cua: { u: 1, name: 'muy, mucho', en: 'How much? Muy goes with adjectives, mucho with verbs and nouns.', ex: 'Es muy grande y come mucho.' },
  ira: { u: 1, name: 'voy a comer', en: 'Plans: ir + a + infinitive. Plus ir, venir, llevar and traer.', ex: 'Mañana voy a comer tacos.' },
  pal1: { u: 1, words: true, name: 'Palabras', en: 'Character, school and making plans.', ex: '¿Te apetece ir al cine?' },
  ind: { u: 2, name: 'comí, pintó, hizo', en: 'The indefinido: things that happened and finished.', ex: 'Ayer comí doce helados.' },
  apr: { u: 2, name: 'vi a mi profe', en: 'When the verb is done to a person, add a. Plus tuvo, dijo and dio.', ex: 'Ayer vi a mi profe.' },
  dur: { u: 2, name: 'a los diez años', en: 'When it happened and how long it lasted, plus first, second, third.', ex: 'Aprendió a nadar a los ochenta años.' },
  pal2: { u: 2, words: true, name: 'Palabras', en: 'Artists, sport and big feelings.', ex: 'Ganó una medalla de oro.' },
};

export const ITEMS = [
  // ══ Unidad 1 ══
  // ── ser, estar, ponerse
  F('a1', 'ser', 1, 'Mi gato|es|nervioso|porque|viene|el veterinario.', 1, 'está', 'Yo también.', 'He’s nervous now, because of the vet. How you feel right now takes estar.', 'My cat is nervous because the vet is coming.'),
  F('a2', 'ser', 1, 'Mi hermana|está|alta,|simpática|y un poco|pirata.', 1, 'es', '¡Arrr!', 'This is what she’s like in general: ser.', 'My sister is tall, nice and a bit of a pirate.'),
  F('a3', 'ser', 1, 'Mi profe|es|muy contento|hoy.|¡Qué miedo!', 1, 'está', 'Seguro que hay examen.', 'Hoy = today. It’s how he feels now: está.', 'My teacher is very happy today. How scary!'),
  F('a4', 'ser', 1, '¿Dónde|es|mi bocadillo?|¿Quién|lo tiene?', 1, 'está', 'Yo no sé nada.', 'Where something is takes estar.', 'Where is my sandwich? Who has it?'),
  F('a5', 'ser', 1, 'Me|pone|rojo|cuando|canto|en la ducha.', 1, 'pongo', 'Los vecinos también.', 'It’s about yo: me pongo.', 'I go red when I sing in the shower.'),
  F('a6', 'ser', 1, 'Nosotros|nos|pongo|tristes|cuando|no hay|croquetas.', 2, 'ponemos', 'Es normal.', 'Nosotros nos ponemos. The verb has to match.', 'We get sad when there are no croquettes.'),
  F('a7', 'ser', 1, 'El instituto|es|al lado de|una fábrica|de chocolate.', 1, 'está', '¡Qué suerte!', 'The place where something is takes estar.', 'The school is next to a chocolate factory.'),
  F('a8', 'ser', 1, 'Los lunes|soy|cansado.|Los martes|también.', 1, 'estoy', 'Y los miércoles, más.', 'Being tired is how you feel, not who you are: estoy.', 'On Mondays I’m tired. On Tuesdays too.'),
  F('a9', 'ser', 1, 'Mi loro|está|colombiano|y habla|tres idiomas.', 1, 'es', 'Y sabe decir «no».', 'Where you’re from takes ser.', 'My parrot is Colombian and speaks three languages.'),
  E('b1', 'ser', 1, 'Hoy hay pizza en el comedor. Por eso…', 'There’s pizza in the canteen today. That’s why we’re happy.', ['estamos contentos.', '¡Pizza, pizza, pizza!', 'It’s how we feel today: estamos.'], ['somos contentos.', '¿Siempre? ¿También con sopa?', 'Contento is a feeling, so it takes estar.'], ['estamos contento.', '¿Solo uno?', 'There are several of us: contentos.']),
  E('b2', 'ser', 1, 'Mi hermano llega tarde todos los días.', 'My brother arrives late every day. He’s unpunctual.', ['Es impuntual.', 'Llega mañana.', 'That’s what he’s like: ser.'], ['Está impuntual.', '¿Solo hoy? No, no.', 'Every day means it’s his character: es.'], ['Se pone impuntual.', '¿Como un sombrero?', 'Ponerse is for a quick reaction. This is his character: es.']),
  E('b3', 'ser', 1, 'Cuando veo una araña,…', 'When I see a spider, I get nervous.', ['me pongo nervioso.', 'La araña también.', 'A reaction to something: me pongo.'], ['soy nervioso.', 'Eso es tu carácter.', 'Soy = always. You’re reacting to the spider: me pongo.'], ['pongo nervioso.', '¿A quién? ¿A la araña?', 'Don’t forget me: me pongo.']),
  E('b4', 'ser', 1, 'El director no es malo. Hoy…', 'The headteacher isn’t mean. Today he’s in a bad mood.', ['está de mal humor.', 'No digas nada.', 'Estar de mal humor: it’s only today.'], ['es de mal humor.', 'Hoy, solo hoy.', 'Moods change, so they take estar.'], ['pone de mal humor.', 'Falta algo.', 'It would be se pone. Here you just need está.']),
  E('b5', 'ser', 1, 'Mi móvil no funciona porque…', 'My phone doesn’t work because it’s in the soup.', ['está en la sopa.', 'Sopa de móvil. Rica.', 'Where something is: estar.'], ['es en la sopa.', 'El móvil no es sopa.', 'For where something is, use está.'], ['se pone en la sopa.', '¿Él solo?', 'You’re saying where it is: está.']),
  // ── muy, mucho, demasiados
  F('c1', 'cua', 2, 'Tengo|muy|deberes|y solo|dos manos.', 1, 'muchos', 'Pide ayuda a un pulpo.', 'Deberes is a noun, so use muchos.', 'I have a lot of homework and only two hands.'),
  F('c2', 'cua', 2, 'Mi mochila|es|mucho|grande.|Dentro vive|un gato.', 2, 'muy', 'Miau.', 'Grande is an adjective, so use muy.', 'My backpack is very big. A cat lives inside.'),
  F('c3', 'cua', 2, 'Hay|demasiado|exámenes|y pocas|vacaciones.', 1, 'demasiados', 'Estoy de acuerdo.', 'Exámenes is masculine plural: demasiados.', 'There are too many exams and not many holidays.'),
  F('c4', 'cua', 2, 'En mi clase|hay|poco|chicas|y un canguro.', 2, 'pocas', 'El canguro salta mucho.', 'Chicas is feminine plural: pocas.', 'In my class there are few girls, and a kangaroo.'),
  F('c5', 'cua', 2, 'Mi madre|habla|muy|con|sus plantas.', 2, 'mucho', 'Ellas escuchan.', 'With a verb, use mucho.', 'My mum talks to her plants a lot.'),
  F('c6', 'cua', 2, 'Mi perro|duerme|muchas|y trabaja|poco.', 2, 'mucho', 'Es mi héroe.', 'With a verb, mucho never changes.', 'My dog sleeps a lot and doesn’t work much.'),
  F('c7', 'cua', 2, 'Tengo|los mismas|zapatos|que|mi abuelo.', 1, 'los mismos', 'Tu abuelo tiene estilo.', 'Zapatos is masculine: los mismos.', 'I have the same shoes as my grandad.'),
  F('c8', 'cua', 2, 'Mi hermano|tiene|más|calcetines|como|yo.', 4, 'que', 'Ninguno es igual.', 'More than = más… que.', 'My brother has more socks than me.'),
  F('c9', 'cua', 2, 'Este año|tenemos|bastante|asignaturas|raras.', 2, 'bastantes', 'Yo estudio siesta.', 'With a plural noun: bastantes.', 'This year we have quite a few strange subjects.'),
  E('d1', 'cua', 2, 'No puedo salir:', 'I can’t go out: I have too much homework.', ['tengo demasiados deberes.', 'Hasta 2040.', 'Deberes is masculine plural: demasiados.'], ['tengo demasiado deberes.', 'Falta una letra.', 'It has to match deberes: demasiados.'], ['tengo muy deberes.', '¿Muy deberes?', 'Muy never goes with a noun.']),
  E('d2', 'cua', 2, 'Nadie gana a mi abuela. Es…', 'Nobody beats my grandma. She’s very fast.', ['muy rápida.', 'Corre con zapatillas de casa.', 'Rápida is an adjective, so use muy.'], ['mucho rápida.', 'Mucho no, muy.', 'Before an adjective, it’s always muy.'], ['muchas rápida.', '¿Cuántas abuelas hay?', 'Before an adjective, it’s always muy.']),
  E('d3', 'cua', 2, 'Mi gato duerme veinte horas y yo, ocho. Mi gato duerme…', 'My cat sleeps twenty hours and I sleep eight. My cat sleeps more than me.', ['más que yo.', 'Es un profesional.', 'More than = más que.'], ['más como yo.', 'Como, no. Que.', 'Más always goes with que.'], ['menos que yo.', 'Cuenta otra vez.', 'Menos = less. Twenty is more than eight.']),
  E('d4', 'cua', 2, 'Yo estudio historia y mi hermana también. Estudiamos…', 'I study history and so does my sister. We study the same subject.', ['la misma asignatura.', 'Y tenéis las mismas notas.', 'Asignatura is feminine: la misma.'], ['el mismo asignatura.', 'Asignatura es femenina.', 'It has to match asignatura: la misma.'], ['la mismo asignatura.', 'Mitad y mitad.', 'Both words have to match: la misma.']),
  E('d5', 'cua', 2, 'Somos treinta y solo hay tres sillas. Hay…', 'There are thirty of us and only three chairs. There are few chairs.', ['pocas sillas.', '¡Corre!', 'Sillas is feminine plural: pocas.'], ['poco sillas.', 'Casi.', 'It has to match sillas: pocas.'], ['muchas sillas.', '¿Tres son muchas?', 'Muchas = a lot. Three chairs are pocas.']),
  // ── ir a + infinitivo, venir, traer
  F('e1', 'ira', 3, 'Mañana|voy|comer|veinte|tacos.', 1, 'voy a', '¿Solo veinte?', 'Plans need a: voy a comer.', 'Tomorrow I’m going to eat twenty tacos.'),
  F('e2', 'ira', 3, 'El sábado|vamos|a|vemos|una peli|de zombis.', 3, 'ver', 'Los zombis traen las palomitas.', 'After vamos a, use the infinitive: ver.', 'On Saturday we’re going to watch a zombie film.'),
  F('e3', 'ira', 3, 'Mi abuela|voy|a|hacer|surf.', 1, 'va', 'El mar tiene miedo.', 'Mi abuela is she: va.', 'My grandma is going to go surfing.'),
  F('e4', 'ira', 3, '¿Vas|a mi casa?|Estoy aquí|con|una tarta.', 0, '¿Vienes', 'Ya estoy en la puerta.', 'You’re at home, so they come towards you: venir.', 'Are you coming to my house? I’m here with a cake.'),
  F('e5', 'ira', 3, 'El domingo|voy|a|durmiendo|todo|el día.', 3, 'dormir', 'Un plan perfecto.', 'After voy a, use the infinitive: dormir.', 'On Sunday I’m going to sleep all day.'),
  F('e6', 'ira', 3, 'Ven|a mi casa|y|lleva|tu guitarra|invisible.', 3, 'trae', 'Suena muy bien.', 'Bring something here, to me: traer.', 'Come to my house and bring your invisible guitar.'),
  F('e7', 'ira', 3, 'Mis padres|van|a|compran|un elefante|pequeño.', 3, 'comprar', 'Pequeño como una casa.', 'After van a, use the infinitive: comprar.', 'My parents are going to buy a small elephant.'),
  F('e8', 'ira', 3, '¿Te apetece|vienes|al zoo|conmigo?', 1, 'venir', 'Los monos nos esperan.', 'After te apetece, use the infinitive: venir.', 'Do you fancy coming to the zoo with me?'),
  F('e9', 'ira', 3, '¿Por qué|no|quedar|el domingo|en la luna?', 2, 'quedamos', 'Está un poco lejos.', '¿Por qué no…? takes a normal verb: quedamos.', 'Why don’t we meet on Sunday on the moon?'),
  E('f1', 'ira', 3, 'Este finde no salgo:', 'I’m not going out this weekend: I’m going to tidy my room.', ['voy a ordenar mi cuarto.', 'Suerte. Hay cosas vivas ahí.', 'Voy + a + infinitive.'], ['voy ordenar mi cuarto.', 'Falta una letra muy pequeña.', 'Don’t forget a: voy a ordenar.'], ['voy a ordeno mi cuarto.', 'Dos verbos, un lío.', 'After voy a, use the infinitive: ordenar.']),
  E('f2', 'ira', 3, '«¿Vienes a mi casa?»', '“Are you coming to my house?” “Yes, I’m coming now.”', ['«Sí, ahora voy.»', 'Mentira. Está en pijama.', 'You’re moving away from where you are, so Spanish says voy.'], ['«Sí, ahora vengo.»', 'Eso es inglés con sombrero.', 'English says “I’m coming”, but Spanish says voy.'], ['«Sí, ahora traigo.»', '¿Qué traes?', 'Traer = to bring. You need voy.']),
  E('f3', 'ira', 3, 'Mañana es la fiesta de Ana. Voy a su casa y…', 'Tomorrow is Ana’s party. I’m going to her house and I’m taking a cake.', ['llevo una tarta.', 'Llega media tarta.', 'You’re taking it there: llevar.'], ['traigo una tarta.', '¿Aquí? La fiesta es allí.', 'Traer = to bring here. You’re going there: llevo.'], ['vengo una tarta.', 'Tú no eres una tarta.', 'Venir = to come. You need llevo.']),
  E('f4', 'ira', 3, 'Mi pez tiene un plan. El año que viene…', 'My fish has a plan. Next year he’s going to write a book.', ['va a escribir un libro.', 'Se llama «Glu glu».', 'He: va a + infinitive.'], ['va escribir un libro.', 'Falta algo pequeño.', 'Don’t forget a: va a escribir.'], ['voy a escribir un libro.', '¿Tú eres el pez?', 'Voy = I. For the fish, use va.']),
  E('f5', 'ira', 3, 'Quieres invitar a un amigo. Dices: «¿Te apetece…', 'You want to invite a friend. You say: “Do you fancy going to the park?”', ['ir al parque?»', 'Sí, pero invitas tú.', 'Te apetece + infinitive.'], ['vas al parque?»', 'Uno de los dos verbos sobra.', 'After te apetece, use the infinitive: ir.'], ['yendo al parque?»', 'Muy inglés.', 'English says “going”, Spanish says ir.']),
  // ── palabras 1
  E('w1', 'pal1', 1, 'Mi primo habla poco y se pone rojo. Es…', 'My cousin doesn’t say much and goes red. He’s shy.', ['tímido.', 'No le digas que es guapo.', 'Tímido = shy.'], ['hablador.', '¡Si no habla!', 'Hablador = chatty. He’s tímido.'], ['antipático.', 'No, es majo.', 'Antipático = unfriendly. He’s only shy: tímido.']),
  E('w2', 'pal1', 1, 'Leo tiene cuatro exámenes mañana. Está…', 'Leo has four exams tomorrow. He’s stressed.', ['estresado.', 'Respira, Leo.', 'Estresado = stressed.'], ['tranquilo.', '¿Con cuatro exámenes?', 'Tranquilo = calm. Not today.'], ['enamorado.', '¿De las matemáticas?', 'Enamorado = in love. He’s estresado.']),
  E('w3', 'pal1', 1, 'Mi hermano no hace nada en casa. Es…', 'My brother does nothing at home. He’s lazy.', ['vago.', 'El sofá es su amigo.', 'Vago = lazy.'], ['trabajador.', '¿Seguro?', 'Trabajador = hard-working. The opposite!'], ['puntual.', 'Sí, para comer.', 'Puntual = on time. Doing nothing is vago.']),
  E('w4', 'pal1', 2, 'Aquí comemos croquetas todos los días:', 'We eat croquettes here every day: the canteen.', ['el comedor.', '¿Hay más?', 'Comedor = canteen or dining room.'], ['la biblioteca.', 'Los libros no se comen.', 'Biblioteca = library. You eat in el comedor.'], ['el gimnasio.', 'Primero corre.', 'Gimnasio = gym. You eat in el comedor.']),
  E('w5', 'pal1', 2, 'Hay mil libros y nadie habla. Es…', 'There are a thousand books and nobody talks. It’s the library.', ['la biblioteca.', 'Shhh.', 'Biblioteca = library.'], ['la librería.', 'Ahí hay que pagar.', 'Librería = bookshop. It looks like “library”, but it isn’t.'], ['el patio.', '¿Libros en el patio?', 'Patio = playground. Quiet books are in la biblioteca.']),
  E('w6', 'pal1', 2, 'Entre clase y clase, todos gritan en…', 'Between lessons, everyone shouts in the playground.', ['el patio.', 'Mis pobres oídos.', 'Patio = playground.'], ['la sala de profesores.', 'Bueno, a veces.', 'That’s the staff room. Students shout in el patio.'], ['la biblioteca.', '¡Shhh!', 'Biblioteca = library. No shouting there.']),
  E('w7', 'pal1', 3, '«¿Vamos al cine?» Tú quieres ir. Dices:', '“Shall we go to the cinema?” You want to go. You say: “OK, great!”', ['«¡Vale, genial!»', 'Yo quiero palomitas.', 'Vale = OK.'], ['«Lo siento, no puedo.»', '¡Pero si quieres ir!', 'That means “Sorry, I can’t”.'], ['«Es que tengo un pez.»', '¿Y el pez qué dice?', 'Es que… starts an excuse.']),
  E('w8', 'pal1', 3, 'No quieres ir a la fiesta. Buscas una excusa:', 'You don’t want to go to the party. You need an excuse.', ['«Lo siento, es que voy a lavar a mi pez.»', 'El pez está muy limpio.', 'Lo siento, es que… = Sorry, it’s just that…'], ['«¡Perfecto!»', 'Pues ahora tienes que ir.', 'Perfecto means you accept.'], ['«De acuerdo.»', 'Eso es un sí.', 'De acuerdo = agreed.']),
  E('w9', 'pal1', 3, '«Quedamos a las cinco» significa que…', '“Quedamos a las cinco” means we’re meeting at five.', ['nos vemos a las cinco.', 'Llegas a las seis, ¿no?', 'Quedar = to arrange to meet.'], ['nos vamos a las cinco.', 'No, no. A las cinco empieza.', 'Quedar isn’t leaving, it’s meeting.'], ['son las cinco.', '¿Ya?', 'That’s “it’s five o’clock”. Quedamos = we’re meeting.']),

  // ══ Unidad 2 ══
  // ── pretérito indefinido
  F('g1', 'ind', 1, 'Ayer|como|doce|helados|y lloré.', 1, 'comí', 'De frío.', 'Ayer = yesterday, so como becomes comí.', 'Yesterday I ate twelve ice creams and cried.'),
  F('g2', 'ind', 1, 'Mi tío|nacieron|en un avión|en 1980.', 1, 'nació', 'Su casa es el cielo.', 'One person: nació.', 'My uncle was born on a plane in 1980.'),
  F('g3', 'ind', 1, 'El año pasado|mi gato|pinta|tres cuadros.', 2, 'pintó', 'Todos son de atún.', 'Last year is finished: pintó.', 'Last year my cat painted three pictures.'),
  F('g4', 'ind', 1, 'Dalí|hice|un teléfono|con|una langosta.', 1, 'hizo', '¡Es verdad! Búscalo.', 'Hice = I made. Dalí is he: hizo.', 'Dalí made a telephone with a lobster.'),
  F('g5', 'ind', 1, 'Ayer|mis padres|fue|al cine|sin mí.', 2, 'fueron', 'Y comieron palomitas.', 'Two people: fueron.', 'Yesterday my parents went to the cinema without me.'),
  F('g6', 'ind', 1, 'Anoche|yo|escribió|un poema|para mi bocadillo.', 2, 'escribí', 'Y luego te lo comiste.', 'Yo: escribí.', 'Last night I wrote a poem for my sandwich.'),
  F('g7', 'ind', 1, 'El domingo|nosotros|viajé|a la cocina|diez veces.', 2, 'viajamos', 'Un viaje con queso.', 'Nosotros: viajamos.', 'On Sunday we travelled to the kitchen ten times.'),
  F('g8', 'ind', 1, '¿Tú|hizo|los deberes|o los hizo|tu perro?', 1, 'hiciste', 'El perro escribe mejor.', 'Tú: hiciste.', 'Did you do your homework or did your dog do it?'),
  E('h1', 'ind', 1, 'La semana pasada mi abuela…', 'Last week my grandma won a medal.', ['ganó una medalla.', 'De comer churros.', 'Last week is finished. She: ganó.'], ['gana una medalla.', '¿Ahora? Fue la semana pasada.', 'Gana = wins, now. Last week: ganó.'], ['gané una medalla.', '¿Tú o tu abuela?', 'Gané = I won. She won: ganó.']),
  E('h2', 'ind', 1, 'Ayer fui a la playa y…', 'Yesterday I went to the beach and a crab bit me.', ['me mordió un cangrejo.', 'Está muy contento.', 'It happened yesterday: mordió.'], ['me muerde un cangrejo.', '¿Todavía? ¡Llama a alguien!', 'Muerde = is biting, now. Yesterday: mordió.'], ['me va a morder un cangrejo.', '¿Puedes ver el futuro?', 'Va a morder is the future. Yesterday: mordió.']),
  E('h3', 'ind', 1, 'Picasso nació en Málaga y…', 'Picasso was born in Málaga and painted a lot of pictures.', ['pintó muchos cuadros.', 'Mi gato, solo tres.', 'He: pintó.'], ['pintaron muchos cuadros.', '¿Cuántos Picassos hay?', 'Pintaron = they painted. One person: pintó.'], ['pinté muchos cuadros.', '¡Hola, Picasso!', 'Pinté = I painted. He painted: pintó.']),
  E('h4', 'ind', 1, '«¿Qué hiciste ayer?»', '“What did you do yesterday?” “I made a giant omelette.”', ['«Hice una tortilla gigante.»', 'Con cien huevos.', 'I made: hice.'], ['«Hizo una tortilla gigante.»', '¿Quién la hizo?', 'Hizo = he or she made. I made: hice.'], ['«Hago una tortilla gigante.»', 'Ayer, no ahora.', 'Hago = I make, now. Yesterday: hice.']),
  E('h5', 'ind', 1, 'El martes mis amigos…', 'On Tuesday my friends went to the museum in pyjamas.', ['fueron al museo en pijama.', 'El museo abre a las ocho.', 'They: fueron.'], ['fue al museo en pijama.', '¿Solo uno?', 'Fue = he or she went. They: fueron.'], ['fui al museo en pijama.', '¿Tú también?', 'Fui = I went. They: fueron.']),
  // ── a + persona, tuvo, dijo, dio
  F('i1', 'apr', 2, 'Ayer|vi|mi profe|en|el supermercado.', 2, 'a mi profe', '¡Los profes comen!', 'You saw a person, so add a.', 'Yesterday I saw my teacher in the supermarket.'),
  F('i2', 'apr', 2, 'Por la noche|veo|a la tele|con|mi tortuga.', 2, 'la tele', 'Ella elige el canal. Despacio.', 'The TV is a thing, so there’s no a.', 'At night I watch TV with my tortoise.'),
  F('i3', 'apr', 2, 'La campeona|abrazó|su entrenadora|y|lloró.', 2, 'a su entrenadora', 'Yo también lloré.', 'She hugged a person, so add a.', 'The champion hugged her coach and cried.'),
  F('i4', 'apr', 2, 'Mi tía|tuve|un accidente|con|una croqueta.', 1, 'tuvo', 'La croqueta está bien.', 'Tuve = I had. She: tuvo.', 'My aunt had an accident with a croquette.'),
  F('i5', 'apr', 2, 'El entrenador|me|dije:|«Corre,|viene un pato».', 2, 'dijo', 'Y corrí mucho.', 'Dije = I said. He: dijo.', 'The coach told me: “Run, there’s a duck coming.”'),
  F('i6', 'apr', 2, 'Ayer|conocí|una campeona|de|siestas.', 2, 'a una campeona', 'No habló. Dormía.', 'You met a person, so add a.', 'Yesterday I met a champion napper.'),
  F('i7', 'apr', 2, 'Los jugadores|dio|las gracias|al|árbitro.', 1, 'dieron', '¡Eso es nuevo!', 'Several players: dieron.', 'The players thanked the referee.'),
  F('i8', 'apr', 2, 'Mi equipo|perdió|porque|no|tuvimos|portero.', 4, 'tuvo', 'Nueve a cero.', 'Mi equipo is one team: tuvo.', 'My team lost because it didn’t have a goalkeeper.'),
  E('j1', 'apr', 2, 'En el parque vi…', 'In the park I saw my neighbour with a duck.', ['a mi vecina con un pato.', 'El pato dice hola.', 'You saw a person, so add a.'], ['mi vecina con un pato.', 'Falta una letra.', 'With people, add a: a mi vecina.'], ['de mi vecina con un pato.', 'De, no.', 'You need a, not de.']),
  E('j2', 'apr', 2, 'En el museo vi…', 'In the museum I saw a painting of a potato.', ['un cuadro de una patata.', 'Arte moderno.', 'A painting is a thing, so there’s no a.'], ['a un cuadro de una patata.', '¿Y qué dijo el cuadro?', 'The a is only for people (and pets).'], ['con un cuadro de una patata.', '¿Ibas con él?', 'Con = with. You just saw it: vi un cuadro.']),
  E('j3', 'apr', 2, 'La nadadora ganó y…', 'The swimmer won and thanked her mother.', ['dio las gracias a su madre.', 'Su madre estaba en el agua.', 'She: dio.'], ['di las gracias a su madre.', '¿Ganaste tú?', 'Di = I gave. She: dio.'], ['dieron las gracias a su madre.', '¿Cuántas nadadoras hay?', 'Dieron = they gave. She: dio.']),
  E('j4', 'apr', 2, '«¿Qué te dijo el médico?»', '“What did the doctor tell you?” “He told me: less pizza.”', ['«Me dijo: menos pizza.»', 'Cambia de médico.', 'He: dijo.'], ['«Me dije: menos pizza.»', '¿Hablas solo?', 'Me dije = I told myself. He: dijo.'], ['«Me dijeron: menos pizza.»', '¿Cuántos médicos hay?', 'Dijeron = they said. One doctor: dijo.']),
  E('j5', 'apr', 2, 'Quiero mucho…', 'I love my dog very much.', ['a mi perro.', 'Él quiere tu bocadillo.', 'Pets count as family here: a mi perro.'], ['mi perro.', 'Se pone triste.', 'With people and pets you love, add a.'], ['en mi perro.', '¿Dentro?', 'En = in or on. You need a.']),
  // ── cuándo, cuánto tiempo, ordinales
  F('k1', 'dur', 3, 'Vivo|en el|primero|piso|con|cien plantas.', 2, 'primer', 'Es una selva.', 'Primero loses its o before a masculine noun: primer.', 'I live on the first floor with a hundred plants.'),
  F('k2', 'dur', 3, 'Estudié|piano|a las|diez minutos|y|lo dejé.', 2, 'durante', 'Los vecinos dan las gracias.', 'How long it lasted: durante.', 'I studied piano for ten minutes and gave up.'),
  F('k3', 'dur', 3, 'Mi abuela|aprendió|a nadar|en los|ochenta|años.', 3, 'a los', 'Ahora nada con delfines.', 'At an age: a los… años.', 'My grandma learned to swim at eighty.'),
  F('k4', 'dur', 3, 'Llegué|la|tercero|y ya|no había|tarta.', 2, 'tercera', 'Lucía llegó la primera. Mira su cara.', 'La tells you it’s feminine: tercera.', 'I (a girl) got there third and there was no cake left.'),
  F('k5', 'dur', 3, 'Es|la|primero|vez|que|como cactus.', 2, 'primera', 'Y la última.', 'Vez is feminine: primera.', 'It’s the first time I’ve eaten cactus.'),
  F('k6', 'dur', 3, 'Quedé|en|tercero|lugar.|Éramos|tres.', 2, 'tercer', '¡Medalla de bronce!', 'Tercero loses its o before a masculine noun: tercer.', 'I came in third place. There were three of us.'),
  F('k7', 'dur', 3, 'El semana|pasada|perdí|mis gafas|en la nevera.', 0, 'La semana', 'Están frías.', 'Semana is feminine: la semana pasada.', 'Last week I lost my glasses in the fridge.'),
  F('k8', 'dur', 3, 'El año|pasada|mi tortuga|cumplió|cien años.', 1, 'pasado', 'La tarta tenía cien velas. ¡Fuego!', 'Año is masculine: pasado.', 'Last year my tortoise turned a hundred.'),
  E('l1', 'dur', 3, 'Mozart empezó a escribir música…', 'Mozart started writing music at the age of five.', ['a los cinco años.', 'Yo, a los cinco, comía arena.', 'At an age: a los… años.'], ['en los cinco años.', 'Casi.', 'For an age, use a los.'], ['durante cinco años.', 'No, no paró.', 'Durante = for. You mean the age he started: a los.']),
  E('l2', 'dur', 3, 'Mi padre bailó sin parar…', 'My dad danced non-stop for six hours.', ['durante seis horas.', 'Hay vídeo.', 'How long: durante.'], ['desde seis horas.', 'Muy inglés.', 'Desde = since. How long is durante.'], ['a los seis horas.', 'Eso es para la edad.', 'A los… años is for ages. How long is durante.']),
  E('l3', 'dur', 3, 'Mi profe vive en el…', 'My teacher lives on the third floor.', ['tercer piso.', 'Sé dónde dejar los deberes.', 'Before a masculine noun: tercer.'], ['tercero piso.', 'Le sobra una letra.', 'Tercero loses its o before piso: tercer.'], ['tres piso.', 'Tres es un número.', 'Third is tercer. Three is tres.']),
  E('l4', 'dur', 3, 'Viví en una isla con un mono…', 'I lived on an island with a monkey from 2018 to 2020.', ['de 2018 a 2020.', 'El mono todavía me escribe.', 'From… to… = de… a…'], ['de 2018 en 2020.', 'Una palabra está mal.', 'From… to… = de… a…'], ['durante 2018 a 2020.', 'O una cosa o la otra.', 'From… to… = de… a…']),
  E('l5', 'dur', 3, 'Era mi primer día de clase y…', 'It was my first day of class and I sat in the teacher’s chair.', ['me senté en la silla del profe.', 'Era muy cómoda.', 'It happened once, that day: me senté.'], ['me siento en la silla del profe.', '¿Todavía estás ahí?', 'Me siento = I sit, now. That day: me senté.'], ['me voy a sentar en la silla del profe.', '¿Otra vez?', 'That’s a plan. It already happened: me senté.']),
  // ── palabras 2
  E('x1', 'pal2', 1, 'Marta hace figuras de piedra. Es…', 'Marta makes figures out of stone. She’s a sculptor.', ['escultora.', 'Hizo un pato de dos toneladas.', 'Escultora = sculptor.'], ['escritora.', 'Las piedras no se escriben.', 'Escritora = writer. With stone: escultora.'], ['cantante.', 'Las piedras no cantan.', 'Cantante = singer. With stone: escultora.']),
  E('x2', 'pal2', 1, 'Grita «¡Acción!» y todos corren. Es…', 'She shouts “Action!” and everyone runs. She’s a film director.', ['directora de cine.', '¡Corten!', 'Directora de cine = film director.'], ['pintora.', 'Los cuadros no corren.', 'Pintora = painter.'], ['escultora.', 'Las estatuas no corren.', 'Escultora = sculptor.']),
  E('x3', 'pal2', 1, 'Una biografía empieza así:', 'A biography starts like this: “She was born in 1904.”', ['«Nació en 1904.»', 'Y lloró mucho.', 'Nacer = to be born.'], ['«Murió en 1989.»', '¡Eso es el final!', 'Morir = to die. That’s the end of the story.'], ['«Había una vez un sapo.»', 'Depende de la persona.', 'That’s how a fairy tale starts.']),
  E('x4', 'pal2', 2, 'Llegó la primera. Le dieron…', 'She came first. They gave her a gold medal.', ['una medalla de oro.', 'Intentó comérsela.', 'Medalla = medal.'], ['una mala nota.', '¡Pero si ganó!', 'Mala nota = bad mark.'], ['un equipo.', 'Es demasiado grande.', 'Equipo = team. The prize is una medalla.']),
  E('x5', 'pal2', 2, 'Prepara a los jugadores y grita mucho. Es…', 'She trains the players and shouts a lot. She’s the coach.', ['la entrenadora.', 'No tiene voz los lunes.', 'Entrenadora = coach.'], ['la escritora.', 'Esa grita en los libros.', 'Escritora = writer.'], ['la campeona.', 'Esa tiene la medalla.', 'Campeona = champion. The one who trains them is la entrenadora.']),
  E('x6', 'pal2', 2, 'Mi equipo metió cero goles. El otro, nueve.', 'My team scored zero goals. The other one, nine. We lost.', ['Perdimos.', 'Pero con estilo.', 'Perder = to lose.'], ['Ganamos.', 'Mira otra vez.', 'Ganar = to win. Nine to zero is losing.'], ['Empatamos.', '¿Cero y nueve son iguales?', 'Empatar = to draw.']),
  E('x7', 'pal2', 3, 'Tiene miedo, pero lo hace. Es…', 'She’s scared, but she does it. She’s brave.', ['valiente.', 'Come el brócoli sin llorar.', 'Valiente = brave.'], ['vaga.', '¡Si lo hace todo!', 'Vaga = lazy.'], ['egoísta.', 'No, no. Comparte el postre.', 'Egoísta = selfish. She’s valiente.']),
  E('x8', 'pal2', 3, 'Tu amiga sacó un diez. Le dices:', 'Your friend got full marks. You say: “Congratulations!”', ['«¡Felicidades!»', 'Y luego: «¿Me ayudas?»', 'Felicidades = congratulations.'], ['«¡Lo siento!»', 'No murió nadie.', 'Lo siento = sorry.'], ['«¡Que te mejores!»', 'Está muy bien, gracias.', 'Que te mejores = get well soon.']),
  E('x9', 'pal2', 3, 'Mi hermano rompió mi móvil. Yo…', 'My brother broke my phone. I got angry with him.', ['me enfadé con él.', 'Normal.', 'Enfadarse con = to get angry with.'], ['le felicité.', '¿Gracias, hermano?', 'Felicitar = to congratulate.'], ['me enamoré de él.', 'Eh… no.', 'Enamorarse = to fall in love.']),
];

export const ALSO = {
  c1: ['demasiados', 'bastantes', 'pocos'], c2: ['demasiado', 'bastante'], c3: ['muchos', 'bastantes'], c4: ['muchas', 'bastantes', 'demasiadas'],
  c5: ['demasiado', 'bastante', 'poco'], c6: ['demasiado', 'bastante'], c9: ['muchas', 'demasiadas', 'pocas'], e8: ['ir'], k3: ['con'], k2: ['unos'],
};

export const OJOS = {
  ser1: { s: 'ser', t: 'ser aburrido, estar aburrido', en: 'Es aburrido = he is boring. Está aburrido = he is bored. Careful!', ex: ['El libro es aburrido.', 'Estoy aburrido.'] },
  ser2: { s: 'ser', t: 'estar para lugares', en: 'Where something is always takes estar, even for a house that never moves.', ex: ['Madrid está en España.', 'El baño está allí.'] },
  ser3: { s: 'ser', t: 'me pongo, te pones, se pone', en: 'Ponerse always needs its little word: me, te, se, nos…', ex: ['Me pongo rojo.', 'Se pone nerviosa.'] },
  cua1: { s: 'cua', t: 'muy grande, come mucho', en: 'Never say “muy mucho”. For “very much”, mucho is enough.', ex: ['Es muy grande.', 'Me gusta mucho.'] },
  cua2: { s: 'cua', t: 'muchos deberes, muchas sillas', en: 'Before a noun it changes: mucho, mucha, muchos, muchas. After a verb it never changes.', ex: ['Tengo muchas clases.', 'Ellas estudian mucho.'] },
  cua3: { s: 'cua', t: 'más que, tan como', en: 'Más and menos go with que. Tan and tanto go with como.', ex: ['Come más que yo.', 'Es tan alto como yo.'] },
  ira1: { s: 'ira', t: 'voy a comer', en: 'Don’t drop the a. It’s small, but the sentence breaks without it.', ex: ['Voy a comer.', 'Vamos a bailar.'] },
  ira2: { s: 'ira', t: '¡Ya voy!', en: 'When someone calls you, English says “I’m coming!” Spanish says “Voy”, never “Vengo”.', ex: ['¡A cenar! ¡Ya voy!'] },
  ira3: { s: 'ira', t: 'llevar, traer', en: 'Llevar = take it there. Traer = bring it here, to the person speaking.', ex: ['Llevo una tarta a tu casa.', 'Trae una tarta a mi casa.'] },
  pal11: { s: 'pal1', l: 1, t: 'estoy constipado', en: 'It means “I have a cold”. It is not what English speakers think!', ex: ['Estoy constipado. ¡Achís!'] },
  pal12: { s: 'pal1', l: 2, t: 'la librería, la biblioteca', en: 'Librería is a bookshop. A library is a biblioteca.', ex: ['Compro libros en la librería.', 'Leo en la biblioteca.'] },
  pal13: { s: 'pal1', l: 3, t: 'quedar, quedarse', en: 'Quedar = to meet up. Quedarse = to stay. One little se changes your whole weekend.', ex: ['Quedamos a las cinco.', 'Me quedo en casa.'] },
  ind1: { s: 'ind', t: 'fui, fue, hice, hizo', en: 'Regular verbs have an accent (comí, comió). These don’t.', ex: ['Fui al cine.', 'Hizo una tarta.'] },
  ind2: { s: 'ind', t: 'fui = fui', en: 'Ser and ir are identical here. The rest of the sentence tells you which one it is.', ex: ['Fui al parque. (ir)', 'Fue un éxito. (ser)'] },
  ind3: { s: 'ind', t: 'hice, pero hizo', en: 'He or she is hizo with a z, so it keeps the same sound.', ex: ['Yo hice la cena.', 'Ella hizo la cena.'] },
  ind4: { s: 'ind', t: 'canto, cantó', en: 'One accent changes the person and the time! Canto = I sing. Cantó = he or she sang.', ex: ['Yo canto mal.', 'Ayer ella cantó bien.'] },
  apr1: { s: 'apr', t: 'veo a Leo, veo la tele', en: 'Add a for people, not for things. English has nothing like it, so it’s easy to forget.', ex: ['Veo a mi amiga.', 'Veo una serie.'] },
  apr2: { s: 'apr', t: 'a + el = al', en: 'A and el join together. De and el do too: del.', ex: ['Vi al profe.', 'Es el perro del vecino.'] },
  apr3: { s: 'apr', t: 'dijeron, no dijieron', en: 'Decir loses its i with they: dijeron.', ex: ['Me dijeron la verdad.'] },
  dur1: { s: 'dur', t: 'primer piso, tercer piso', en: 'Primero and tercero lose their o before a masculine noun. The others don’t.', ex: ['el primer día', 'el segundo día', 'el tercer día'] },
  dur2: { s: 'dur', t: 'tengo diez años', en: 'In Spanish you have years. And don’t forget the ñ: ano is a very different word!', ex: ['Tengo trece años.', 'A los diez años…'] },
  pal21: { s: 'pal2', l: 1, t: 'el artista, la artista', en: 'It ends in -a for everyone. Only el or la changes.', ex: ['el artista', 'la artista', 'el futbolista'] },
  pal22: { s: 'pal2', l: 2, t: 'el campeón, la campeona', en: 'Campeona loses the accent. So does the plural: campeones.', ex: ['un campeón', 'una campeona', 'dos campeones'] },
  pal23: { s: 'pal2', l: 3, t: 'el éxito', en: 'Éxito is not an exit. It means success! The exit is la salida.', ex: ['La película fue un éxito.', '¿Dónde está la salida?'] },
};
export const OJO_FOR = {
  a4: 'ser2', a7: 'ser2', b5: 'ser2', a5: 'ser3', a6: 'ser3', b3: 'ser3', a8: 'ser1',
  c5: 'cua1', d2: 'cua1', c6: 'cua2', c1: 'cua2', c8: 'cua3', d3: 'cua3',
  e1: 'ira1', f1: 'ira1', f2: 'ira2', e4: 'ira2', e6: 'ira3', f3: 'ira3', w5: 'pal12', w9: 'pal13',
  g4: 'ind3', h4: 'ind1', g5: 'ind2', h1: 'ind4', g3: 'ind4',
  i1: 'apr1', i2: 'apr1', j2: 'apr1', j1: 'apr1', i7: 'apr2', i5: 'apr3', j4: 'apr3', k1: 'dur1', k6: 'dur1', l3: 'dur1', k3: 'dur2', l1: 'dur2', x5: 'pal22',
};

export const REVIEW = {
  ser: [
    { t: 'ser', en: 'What someone or something is like, and where they’re from.', ex: [['Es tímida.', 'She’s shy.'], ['Somos de Cuba.', 'We’re from Cuba.']] },
    { t: 'estar', en: 'How you feel now, and where things are.', ex: [['Hoy estoy cansado.', 'I’m tired today.'], ['El perro está en mi cama.', 'The dog is on my bed.']] },
    { t: 'ponerse', en: 'How you react when something happens.', ex: [['Me pongo rojo.', 'I go red.'], ['Se pone triste.', 'He gets sad.']] },
  ],
  cua: [
    { t: 'muy, mucho', en: 'Muy with adjectives, mucho with verbs.', ex: [['Es muy rápida.', 'She’s very fast.'], ['Corre mucho.', 'She runs a lot.']] },
    { t: 'Con cosas, cambia', en: 'Before a noun, it has to match.', ex: [['demasiados deberes', 'too much homework'], ['muchas clases', 'a lot of classes'], ['bastantes amigos', 'quite a few friends'], ['pocas sillas', 'not many chairs']] },
    { t: 'Comparar', en: 'More, less and the same.', ex: [['más que yo', 'more than me'], ['menos que tú', 'less than you'], ['la misma clase', 'the same class']] },
  ],
  ira: [
    { t: 'voy a comer', en: 'Plans: ir + a + infinitive.', ex: [['Voy a dormir.', 'I’m going to sleep.'], ['Vamos a jugar.', 'We’re going to play.'], ['¿Vas a venir?', 'Are you going to come?']] },
    { t: 'aquí, allí', en: 'Venir and traer are towards the person speaking. Ir and llevar are away from them.', ex: [['Ven a mi casa y trae pizza.', 'Come to my house and bring pizza.'], ['Voy a tu casa y llevo pizza.', 'I’m going to your house and I’m taking pizza.']] },
    { t: 'Invitar', en: 'Three ways to suggest a plan.', ex: [['¿Te apetece ir al cine?', 'Do you fancy going to the cinema?'], ['¿Te gustaría venir?', 'Would you like to come?'], ['¿Por qué no quedamos?', 'Why don’t we meet up?']] },
  ],
  pal11: [{ t: 'Cómo es, cómo está', en: 'Words for lesson 1.', ex: [['tímido, tímida', 'shy'], ['hablador, habladora', 'chatty'], ['vago, vaga', 'lazy'], ['estresado, estresada', 'stressed'], ['de mal humor', 'in a bad mood']] }],
  pal12: [{ t: 'En el instituto', en: 'Words for lesson 2.', ex: [['el comedor', 'the canteen'], ['la biblioteca', 'the library'], ['el patio', 'the playground'], ['la asignatura', 'the subject'], ['los deberes', 'homework']] }],
  pal13: [{ t: 'Sí o no', en: 'Saying yes, saying no and making excuses.', ex: [['¡Vale, genial!', 'OK, great!'], ['De acuerdo.', 'Agreed.'], ['Lo siento, no puedo.', 'Sorry, I can’t.'], ['Es que…', 'It’s just that…']] }],
  ind: [
    { t: 'Ayer comí', en: 'For things that happened and finished. Ayer, el año pasado and en 2020 are clues.', ex: [['Ayer comí paella.', 'Yesterday I ate paella.'], ['En 2020 nació mi hermano.', 'My brother was born in 2020.']] },
    { t: '-ar', en: 'Pintar', ex: [['yo pinté', 'I painted'], ['tú pintaste', 'you painted'], ['ella pintó', 'she painted'], ['nosotros pintamos', 'we painted'], ['ellos pintaron', 'they painted']] },
    { t: '-er, -ir', en: 'Comer and escribir have the same endings.', ex: [['yo comí', 'I ate'], ['tú comiste', 'you ate'], ['ella comió', 'she ate'], ['nosotros comimos', 'we ate'], ['ellos comieron', 'they ate']] },
    { t: 'Los raros', en: 'You’ll use these all the time. I, he or she, they.', ex: [['ir, ser', 'fui, fue, fueron'], ['hacer', 'hice, hizo, hicieron']] },
  ],
  apr: [
    { t: 'Vi a mi profe', en: 'When the verb is done to a person, put a before them.', ex: [['Conocí a una actriz.', 'I met an actress.'], ['Vi una película.', 'I saw a film. (no a)']] },
    { t: 'Más raros', en: 'I, he or she, they.', ex: [['tener', 'tuve, tuvo, tuvieron'], ['decir', 'dije, dijo, dijeron'], ['dar', 'di, dio, dieron']] },
  ],
  dur: [
    { t: '¿Cuándo?', en: 'When it happened.', ex: [['a los diez años', 'at the age of ten'], ['la semana pasada', 'last week'], ['en 2020', 'in 2020']] },
    { t: '¿Cuánto tiempo?', en: 'How long it lasted.', ex: [['durante dos horas', 'for two hours'], ['de 2018 a 2020', 'from 2018 to 2020']] },
    { t: 'Primero, segundo, tercero', en: 'They match the noun.', ex: [['el primer día', 'the first day'], ['la segunda vez', 'the second time'], ['el tercer piso', 'the third floor']] },
  ],
  pal21: [{ t: 'Artistas', en: 'Words for lesson 1.', ex: [['la pintora', 'the painter'], ['el escultor', 'the sculptor'], ['la directora de cine', 'the film director'], ['nacer, morir', 'to be born, to die']] }],
  pal22: [{ t: 'Deporte', en: 'Words for lesson 2.', ex: [['ganar, perder', 'to win, to lose'], ['la medalla', 'the medal'], ['el entrenador', 'the coach'], ['el equipo', 'the team'], ['el campeón, la campeona', 'the champion']] }],
  pal23: [{ t: 'Sentimientos', en: 'Words for lesson 3.', ex: [['valiente', 'brave'], ['enfadarse con', 'to get angry with'], ['felicitar', 'to congratulate'], ['tener miedo', 'to be scared']] }],
};
