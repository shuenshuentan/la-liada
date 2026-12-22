// Everything students read in the games. All of it is original writing.
//
// UNITS   what the unit list shows. A unit with `ready: true` can be played.
// SKILLS  what a level is measured on.
// ITEMS   the questions. Two kinds:
//   fix  "Este chiste está roto": w = the sentence in pieces, bad = index of the wrong piece (from 0), fix = the right one
//   end  "Acaba el desastre": stem = the start, opts = [text, what the host says, why (English)]; the FIRST option is the right one
// `fix` items are also used in level 3 ("Escríbelo"), where the student types the right piece.
// ALSO lists other answers that are fine there. OJOS are the exceptions, OJO_FOR says which question shows which one.
// REVIEW is the text of the revision windows (a words skill has one per lesson: pal1, pal2, pal3).
// Every item also has: id (never reuse or rename one: progress is saved under it), s = skill, l = lesson (1–3),
// en = what it means in English (shown as the hint). `fix` items also have say (host) and why (English).

// What makes this app this app. key = where progress is saved: never change it.
export const APP = { key: 'laliada-v1', tag: 'Advanced Spanish, Grade 8', badge: '8' };

export const UNITS = [
  { n: 1, name: 'El futuro', lessons: [['Cómo será el mundo', 'será, habrá'], ['Estudios y profesiones', 'me gustaría ser'], ['Buscar trabajo', 'si + presente']] },
  { n: 2, name: 'Historias', ready: true, lessons: [
    ['Libros y series', 'que, donde', ['rel']],
    ['Contar anécdotas', 'abría o abrió, estaba durmiendo', ['past', 'ger']],
    ['Contar leyendas', 'mientras, de repente', ['con']],
  ] },
  { n: 3, name: 'Recuerdos', lessons: [['Mis orígenes', 'he vivido, había vivido'], ['Música y baile', 'lo bueno, lo que me gusta'], ['Otra época', 'la ciudad en la que']] },
  { n: 4, name: 'Salud', lessons: [['Ser feliz', 'come, no comas'], ['En el médico', 'me duele, tómatelo'], ['Vida sana', 'pedir y preguntar']] },
  { n: 5, name: 'Opiniones', lessons: [['Hablar lenguas', 'llevo dos años estudiando'], ['Dar tu opinión', 'no creo que sea'], ['Emigrar', 'para, por']] },
  { n: 6, name: 'La gran liada', lessons: [['El planeta', 'futuro'], ['Anécdotas', 'todos los pasados'], ['Sentimientos', 'subjuntivo']] },
];

export const SKILLS = {
  rel: { u: 2, name: 'que, donde', en: 'Que for people and things, donde for places.', ex: 'Un libro que me hace llorar.' },
  past: { u: 2, name: 'abría o abrió', en: 'Abría sets the scene or was a habit. Abrió happened once and finished.', ex: 'De repente, mi madre abrió la puerta.' },
  ger: { u: 2, name: 'estaba durmiendo', en: 'What was going on at that moment: estaba + -ando or -iendo.', ex: 'Estaba durmiendo en clase.' },
  con: { u: 2, name: 'mientras, de repente', en: 'The words that hold a story together.', ex: 'Mientras comía, sonó el teléfono.' },
  pal: { u: 2, words: true, name: 'Palabras', en: 'Books, reactions and nature.', ex: '¡Qué fuerte! Una serpiente.' },
};

export const ITEMS = [
  // ── que / donde ──────────────────────────────────────────────
  { id: 'r1', k: 'fix', s: 'rel', l: 1, w: ['Tengo', 'un libro', 'donde', 'me hace', 'llorar', 'en el autobús.'], bad: 2, fix: 'que', say: 'Lleva pañuelos.', why: 'A book is a thing, so it takes que. Donde is only for places.', en: 'I have a book that makes me cry on the bus.' },
  { id: 'r2', k: 'fix', s: 'rel', l: 1, w: ['El pueblo', 'que', 'nací', 'tiene', 'tres casas', 'y mil gatos.'], bad: 1, fix: 'donde', say: 'Los gatos mandan.', why: 'You were born IN the village. It’s a place, so use donde.', en: 'The village where I was born has three houses and a thousand cats.' },
  { id: 'r3', k: 'fix', s: 'rel', l: 1, w: ['Es', 'una biblioteca', 'que', 'nadie', 'habla,', 'ni los libros.'], bad: 2, fix: 'donde', say: 'Shhh.', why: 'Nobody talks IN the library. A place where something happens takes donde.', en: 'It’s a library where nobody talks, not even the books.' },
  { id: 'r4', k: 'fix', s: 'rel', l: 1, w: ['Mi hermano', 'es', 'la persona', 'donde', 'se comió', 'mi tarta.'], bad: 3, fix: 'que', say: 'Lo sabía.', why: 'A person takes que. Your brother is not a place.', en: 'My brother is the person who ate my cake.' },
  { id: 'r9', k: 'fix', s: 'rel', l: 1, w: ['Esta es', 'la casa', 'que', 'vive', 'mi profe', 'con sus', 'doce tortugas.'], bad: 2, fix: 'donde', say: 'Ahora entiendo los exámenes.', why: 'The teacher lives IN the house, so use donde.', en: 'This is the house where my teacher lives with her twelve tortoises.' },
  { id: 'r10', k: 'fix', s: 'rel', l: 1, w: ['La serie', 'donde', 'más', 'me gusta', 'tiene', 'cuarenta', 'temporadas.'], bad: 1, fix: 'que', say: 'Nos vemos en 2040.', why: 'You like the series itself. It’s a thing, so use que.', en: 'The series I like most has forty seasons.' },
  { id: 'r5', k: 'end', s: 'rel', l: 1, stem: 'Un vampiro es alguien…', en: 'A vampire is someone who drinks blood and sleeps all day.', opts: [
    ['que bebe sangre y duerme de día.', 'Como mi primo en verano.', 'A person takes que.'],
    ['donde bebe sangre y duerme de día.', '¿Un vampiro es un lugar?', 'Donde is for places. A vampire is a person. More or less.'],
    ['cuando bebe sangre y duerme de día.', '¿Y el resto del tiempo?', 'Cuando means when. You need “who”: que.']] },
  { id: 'r6', k: 'end', s: 'rel', l: 1, stem: 'El chef es un pingüino. Es un restaurante…', en: 'The chef is a penguin. It’s a restaurant where a penguin cooks.', opts: [
    ['donde cocina un pingüino.', 'El pescado, buenísimo.', 'The penguin cooks IN the restaurant, so use donde.'],
    ['que cocina un pingüino.', '¡Pobre pingüino!', 'Careful! That says the restaurant cooks a penguin.'],
    ['quien cocina un pingüino.', 'Llamo a la policía.', 'Quien is for people. A restaurant is a place: donde.']] },
  { id: 'r7', k: 'end', s: 'rel', l: 1, stem: 'Una novela de terror es un libro…', en: 'A horror novel is a book that scares you.', opts: [
    ['que te da miedo.', 'Como el de matemáticas.', 'A book is a thing, so use que.'],
    ['donde te da miedo.', '¿Vives dentro del libro?', 'Donde is for places. The book itself scares you: que.'],
    ['quien te da miedo.', 'El libro no es una persona.', 'Quien is only for people. For things, use que.']] },
  { id: 'r8', k: 'end', s: 'rel', l: 1, stem: 'El instituto es el lugar…', en: 'School is the place where I sleep with my eyes open.', opts: [
    ['donde duermo con los ojos abiertos.', 'Un gran talento.', 'It happens IN a place, so use donde.'],
    ['que duermo con los ojos abiertos.', '¿Duermes el instituto?', 'You sleep IN it, so you need donde.'],
    ['cuando duermo con los ojos abiertos.', 'Es un lugar, no una hora.', 'Cuando is for time. This is a place: donde.']] },
  { id: 'r11', k: 'fix', s: 'rel', l: 1, w: ['No conozco', 'la ciudad', 'que', 'vives,', 'pero', 'huele', 'a queso.'], bad: 2, fix: 'donde', say: 'Buen sitio.', why: 'You live IN the city, so use donde.', en: 'I don’t know the city where you live, but it smells of cheese.' },
  { id: 'r12', k: 'fix', s: 'rel', l: 1, w: ['Tengo', 'una amiga', 'donde', 'habla', 'con', 'los semáforos.'], bad: 2, fix: 'que', say: 'Y le contestan.', why: 'A friend is a person, so use que.', en: 'I have a friend who talks to traffic lights.' },
  { id: 'r13', k: 'fix', s: 'rel', l: 1, w: ['Es', 'el restaurante', 'donde', 'más', 'me gusta,', 'pero', 'hay fantasmas.'], bad: 2, fix: 'que', say: 'El camarero atraviesa paredes.', why: 'You like the restaurant itself. Nothing is happening IN it, so use que.', en: 'It’s the restaurant I like most, but there are ghosts.' },
  { id: 'r14', k: 'fix', s: 'rel', l: 1, w: ['Este', 'es', 'el sofá', 'que', 'mi padre', 've el fútbol', 'dormido.'], bad: 3, fix: 'donde', say: 'No le quites el mando.', why: 'He watches football ON the sofa. It’s the place, so use donde.', en: 'This is the sofa where my dad watches football asleep.' },

  // ── abría / abrió ────────────────────────────────────────────
  { id: 'p1', k: 'fix', s: 'past', l: 2, w: ['De repente,', 'mi madre', 'abría', 'la puerta', 'y yo', 'dejé', 'de bailar.'], bad: 2, fix: 'abrió', say: 'Ella lo vio todo.', why: 'De repente means suddenly. It happened once, in one go: abrió.', en: 'Suddenly my mum opened the door and I stopped dancing.' },
  { id: 'p2', k: 'fix', s: 'past', l: 2, w: ['Ayer', 'mi perro', 'comía', 'mis deberes', 'y', 'sacó', 'un diez.'], bad: 2, fix: 'comió', say: 'El perro es más listo.', why: 'Two finished actions, one after the other: comió and sacó.', en: 'Yesterday my dog ate my homework and got full marks.' },
  { id: 'p3', k: 'fix', s: 'past', l: 2, w: ['De pequeño,', 'todas', 'las noches', 'miré', 'debajo', 'de la cama.'], bad: 3, fix: 'miraba', say: 'Nunca había nada. Qué rollo.', why: 'Every night is a habit in the past: miraba.', en: 'As a kid, I used to look under the bed every night.' },
  { id: 'p4', k: 'fix', s: 'past', l: 2, w: ['Anoche', 'veía', 'un fantasma,', 'grité', 'y', 'me pidió', 'el wifi.'], bad: 1, fix: 'vi', say: 'La contraseña es «buu».', why: 'It happened once last night, then you screamed: vi, grité, me pidió.', en: 'Last night I saw a ghost, I screamed and it asked me for the wifi.' },
  { id: 'p5', k: 'fix', s: 'past', l: 2, w: ['El castillo', 'fue', 'viejo', 'y', 'tenía', 'un dragón', 'muy vago.'], bad: 1, fix: 'era', say: 'Dormía veinte horas al día.', why: 'You’re describing what it was like, just like tenía: era.', en: 'The castle was old and had a very lazy dragon.' },
  { id: 'p6', k: 'fix', s: 'past', l: 2, w: ['Cuando', 'llegué', 'a clase,', 'todos', 'llevaron', 'pijama.'], bad: 4, fix: 'llevaban', say: 'Nadie me avisó.', why: 'That was the scene when you walked in. Scenes take llevaban.', en: 'When I got to class, everyone was wearing pyjamas.' },
  { id: 'p7', k: 'fix', s: 'past', l: 2, w: ['En 2019', 'mi abuela', 'ganaba', 'un concurso', 'de comer', 'croquetas.'], bad: 2, fix: 'ganó', say: 'Ciento doce. Una leyenda.', why: 'She won it once, in one year. Finished: ganó.', en: 'In 2019 my grandma won a croquette-eating contest.' },
  { id: 'p14', k: 'fix', s: 'past', l: 2, w: ['El dentista', 'me dijo', 'que', 'mis dientes', 'estuvieron', 'enfadados', 'conmigo.'], bad: 4, fix: 'estaban', say: 'No me hablan.', why: 'It describes how they were at that moment: estaban.', en: 'The dentist told me my teeth were angry with me.' },
  { id: 'p8', k: 'end', s: 'past', l: 2, stem: 'Iba en el autobús y, de repente,…', en: 'I was on the bus and suddenly a cow got on.', opts: [
    ['una vaca subió.', 'Y pagó con tarjeta.', 'Iba sets the scene. Subió is the sudden thing that happens.'],
    ['una vaca subía.', 'La vaca todavía está subiendo.', 'Subía = was getting on. De repente needs something that happens in one go.'],
    ['una vaca subirá.', 'La vaca viene mañana.', 'Subirá = will get on. This story is in the past.']] },
  { id: 'p9', k: 'end', s: 'past', l: 2, stem: 'Eran las tres de la mañana y…', en: 'It was three in the morning and everyone was asleep except the parrot.', opts: [
    ['todos dormían menos el loro.', 'El loro sabe cosas.', 'It’s the scene, not an event: dormían.'],
    ['todos durmieron menos el loro.', '¿Todos a la vez? ¿Clic?', 'Durmieron treats it as a finished event. You’re painting the scene: dormían.'],
    ['todos dormirán menos el loro.', 'El loro no puede esperar.', 'Dormirán = will sleep. This story is in the past.']] },
  { id: 'p10', k: 'end', s: 'past', l: 2, stem: 'Abrí la nevera, vi el brócoli y…', en: 'I opened the fridge, saw the broccoli and closed it.', opts: [
    ['la cerré.', 'Muy rápido.', 'Three quick actions in a row: abrí, vi, cerré.'],
    ['la cerraba.', '¿Durante cuántas horas?', 'Cerraba = was closing. In a list of actions, each one finishes: cerré.'],
    ['la cerraré.', 'El brócoli te espera.', 'Cerraré = will close. The rest is in the past.']] },
  { id: 'p11', k: 'end', s: 'past', l: 2, stem: 'Antes no había móviles y la gente…', en: 'There used to be no mobile phones and people talked to plants.', opts: [
    ['hablaba con las plantas.', 'Las plantas contestaban.', 'How things used to be: había, hablaba.'],
    ['habló con las plantas.', '¿Todos el mismo martes?', 'Habló = one time. You mean what people used to do: hablaba.'],
    ['hablará con las plantas.', 'Sí, cuando no haya batería.', 'Hablará = will talk. Antes means before.']] },
  { id: 'p12', k: 'end', s: 'past', l: 2, stem: 'El mago dijo «abracadabra» y…', en: 'The magician said “abracadabra” and my sandwich disappeared.', opts: [
    ['desapareció mi sándwich.', 'Era de queso. Fue él.', 'He said it and, puf, it was gone: desapareció.'],
    ['desaparecía mi sándwich.', 'Es un mago muy lento.', 'Desaparecía = was disappearing. Magic happens in one go: desapareció.'],
    ['desaparecerá mi sándwich.', 'Todavía puedes comértelo.', 'Desaparecerá = will disappear. He already said the word.']] },
  { id: 'p13', k: 'end', s: 'past', l: 2, stem: 'Cuando era niño, todos los veranos…', en: 'When I was a boy, we went to the village by donkey every summer.', opts: [
    ['íbamos al pueblo en burro.', 'El burro conducía mejor.', 'Every summer is a habit: íbamos.'],
    ['fuimos al pueblo en burro.', '¿Una vez, en todos los veranos?', 'Fuimos = one trip. Every summer needs íbamos.'],
    ['iremos al pueblo en burro.', 'El burro ya está jubilado.', 'Iremos = we will go. You’re remembering your childhood.']] },
  { id: 'p15', k: 'fix', s: 'past', l: 2, w: ['En', 'la clase', 'habían', 'treinta', 'alumnos', 'y una cabra.'], bad: 2, fix: 'había', say: 'La cabra sacó buenas notas.', why: 'Había means both “there was” and “there were”. It stays the same.', en: 'In the class there were thirty students and a goat.' },
  { id: 'p16', k: 'fix', s: 'past', l: 2, w: ['Ayer', 'conocía', 'a mi vecino', 'nuevo.', 'Es', 'un mago', 'muy malo.'], bad: 1, fix: 'conocí', say: 'Perdió a su conejo.', why: 'You met him once, yesterday: conocí.', en: 'Yesterday I met my new neighbour. He’s a very bad magician.' },

  // ── estaba + gerundio ────────────────────────────────────────
  { id: 'g1', k: 'fix', s: 'ger', l: 2, w: ['Estaba', 'dormir', 'en clase', 'cuando', 'el profe', 'dijo', 'mi nombre.'], bad: 1, fix: 'durmiendo', say: 'Presente. Más o menos.', why: 'After estaba, the verb ends in -ando or -iendo. Dormir also changes o to u.', en: 'I was sleeping in class when the teacher said my name.' },
  { id: 'g2', k: 'fix', s: 'ger', l: 2, w: ['¿Qué', 'estabas', 'hacías', 'a las tres', 'de la mañana?'], bad: 2, fix: 'haciendo', say: 'Yo hago las preguntas.', why: 'Two past verbs don’t go together. After estabas: haciendo.', en: 'What were you doing at three in the morning?' },
  { id: 'g3', k: 'fix', s: 'ger', l: 2, w: ['Los zombis', 'estaban', 'bailar', 'salsa', 'en', 'el parque.'], bad: 2, fix: 'bailando', say: 'Muy despacio, pero con ritmo.', why: 'After estaban, -ar verbs end in -ando: bailando.', en: 'The zombies were dancing salsa in the park.' },
  { id: 'g4', k: 'fix', s: 'ger', l: 2, w: ['Ayer', 'a esta hora', 'estoy', 'comiendo', 'pizza', 'en la bañera.'], bad: 2, fix: 'estaba', say: 'No tengo preguntas.', why: 'Ayer = yesterday, so estoy becomes estaba.', en: 'Yesterday at this time I was eating pizza in the bath.' },
  { id: 'g5', k: 'fix', s: 'ger', l: 2, w: ['Estaba', 'leído', 'un libro', 'de terror', 'y', 'mi gato', 'estornudó.'], bad: 1, fix: 'leyendo', say: 'Todavía estoy en el techo.', why: 'After estaba you need -iendo. With leer it’s spelled leyendo.', en: 'I was reading a horror book and my cat sneezed.' },
  { id: 'g6', k: 'end', s: 'ger', l: 2, stem: 'Cuando llegó la policía,…', en: 'When the police arrived, we were looking for the hamster.', opts: [
    ['estábamos buscando al hámster.', 'El hámster no quiere hablar.', 'Estábamos + buscando: in the middle of doing it.'],
    ['estábamos buscar al hámster.', '¿Buscar o buscando?', 'After estábamos, buscar becomes buscando.'],
    ['estamos buscando al hámster.', '¿Ahora? La policía llegó ayer.', 'Estamos = we are, now. In the past: estábamos.']] },
  { id: 'g7', k: 'end', s: 'ger', l: 2, stem: '¿Qué hacías anoche a las diez?', en: 'What were you doing last night at ten? I was watching a film.', opts: [
    ['Estaba viendo una peli.', 'Vale. Te creo. Por ahora.', 'What was going on at that moment: estaba viendo.'],
    ['Estoy viendo una peli.', '¿Ahora? ¡Pregunto por anoche!', 'Estoy = I am, now. Last night needs estaba.'],
    ['Estaba ver una peli.', '¿Estabas… qué?', 'After estaba, ver becomes viendo.']] },
  { id: 'g8', k: 'end', s: 'ger', l: 2, stem: 'Se fue la luz porque mi hermano…', en: 'The power went out because my brother was charging ten phones.', opts: [
    ['estaba cargando diez móviles.', 'Solo tiene dos manos.', 'Estaba + cargando: it was in progress.'],
    ['estaba cargar diez móviles.', 'El verbo no tiene batería.', 'After estaba, cargar becomes cargando.'],
    ['está cargando diez móviles.', '¿Todavía? ¡Si no hay luz!', 'Está = is, now. The power went out in the past: estaba.']] },
  { id: 'g9', k: 'end', s: 'ger', l: 2, stem: 'El pato no oyó nada:', en: 'The duck didn’t hear anything: it was listening to music.', opts: [
    ['estaba escuchando música.', 'Reguetón, por supuesto.', 'Estaba + escuchando: it was busy doing that.'],
    ['estaba escuchado música.', 'Cuac… casi.', 'Escuchado = listened. After estaba use escuchando.'],
    ['estaba escuchar música.', 'El pato no te entiende.', 'After estaba, escuchar becomes escuchando.']] },
  { id: 'g10', k: 'fix', s: 'ger', l: 2, w: ['Estaba', 'pediendo', 'una pizza', 'cuando', 'llamó', 'mi madre.'], bad: 1, fix: 'pidiendo', say: 'Ella también quería pizza.', why: 'Pedir changes its e to i: pidiendo.', en: 'I was ordering a pizza when my mum called.' },
  { id: 'g11', k: 'fix', s: 'ger', l: 2, w: ['Me gusta', 'bailando', 'en la cocina', 'cuando', 'nadie', 'me mira.'], bad: 1, fix: 'bailar', say: 'La nevera te mira.', why: 'After me gusta, Spanish uses the infinitive: bailar.', en: 'I like dancing in the kitchen when nobody is watching me.' },

  // ── conectores ───────────────────────────────────────────────
  { id: 'c1', k: 'fix', s: 'con', l: 3, w: ['De repente', 'comía,', 'sonó', 'el teléfono:', 'era', 'mi otro', 'teléfono.'], bad: 0, fix: 'Mientras', say: 'No contestes.', why: 'Two things at the same time: mientras = while.', en: 'While I was eating, the phone rang: it was my other phone.' },
  { id: 'c2', k: 'fix', s: 'con', l: 3, w: ['Al', 'llegué', 'a casa,', 'mi perro', 'estaba', 'viendo', 'la tele.'], bad: 1, fix: 'llegar', say: 'Y no quiso cambiar de canal.', why: 'Al is followed by the infinitive: al llegar. (Or cuando llegué.)', en: 'When I got home, my dog was watching TV.' },
  { id: 'c3', k: 'fix', s: 'con', l: 3, w: ['Era', 'domingo,', 'porque', 'me levanté', 'a las dos', 'de la tarde.'], bad: 2, fix: 'así que', say: 'Un poco temprano, ¿no?', why: 'Sunday is the reason, getting up late is the result: así que = so.', en: 'It was Sunday, so I got up at two in the afternoon.' },
  { id: 'c4', k: 'fix', s: 'con', l: 3, w: ['Primero', 'compré', 'un loro;', 'en resumen,', 'le enseñé', 'a decir', '«no».'], bad: 3, fix: 'después,', say: 'No, no y no.', why: 'In a story, the next step is después. En resumen = in short.', en: 'First I bought a parrot; then I taught it to say “no”.' },
  { id: 'c5', k: 'fix', s: 'con', l: 3, w: ['Cuando', 'entrar', 'en la cueva,', 'vi', 'mil', 'mariposas.'], bad: 1, fix: 'entré', say: 'Mil. Las conté.', why: 'Cuando needs a verb with a person: cuando entré. (Or al entrar.)', en: 'When I went into the cave, I saw a thousand butterflies.' },
  { id: 'c6', k: 'end', s: 'con', l: 3, stem: 'Todo estaba tranquilo.', en: 'Everything was calm. Suddenly, it rained frogs.', opts: [
    ['De repente, llovieron ranas.', 'Un lunes normal.', 'De repente brings the surprise.'],
    ['En resumen, llovieron ranas.', '¿Ya se acabó la historia?', 'En resumen = in short. It closes a story. Here you need a surprise.'],
    ['Por ejemplo, llovieron ranas.', '¿Un ejemplo de qué?', 'Por ejemplo = for example. For a surprise, use de repente.']] },
  { id: 'c7', k: 'end', s: 'con', l: 3, stem: 'Como tenía hambre,…', en: 'As I was hungry, I ate the candle on the cake.', opts: [
    ['me comí la vela del pastel.', 'Sabía a cumpleaños.', 'Como already gives the reason, so the result needs nothing extra.'],
    ['así que me comí la vela del pastel.', 'Te sobran palabras.', 'Use como… or …así que, never both.'],
    ['porque me comí la vela del pastel.', '¿La vela te dio hambre?', 'Como already means because. Leave porque out.']] },
  { id: 'c8', k: 'end', s: 'con', l: 3, stem: 'Mientras yo estudiaba,…', en: 'While I was studying, my cat was deleting my notes.', opts: [
    ['mi gato borraba mis apuntes.', 'Es su trabajo.', 'Two things going on at once in the past: estudiaba, borraba.'],
    ['mi gato borrará mis apuntes.', 'Tienes tiempo de salvarlos.', 'Borrará = will delete. Estudiaba is in the past.'],
    ['mi gato borra mis apuntes.', '¿Ahora mismo? ¡Corre!', 'Borra = deletes, now. Match it to estudiaba: borraba.']] },
  { id: 'c9', k: 'end', s: 'con', l: 3, stem: 'Al ver la cascada,…', en: 'When I saw the waterfall, I screamed like a goat.', opts: [
    ['grité como una cabra.', 'Una cabra contestó.', 'Al ver = when I saw. The main verb still needs a person: grité.'],
    ['gritar como una cabra.', '¿Quién? ¿La cabra?', 'Al takes the infinitive, but the main verb doesn’t: grité.'],
    ['gritando como una cabra.', 'Falta un verbo de verdad.', 'Gritando can’t be the main verb on its own: grité.']] },
  { id: 'c10', k: 'end', s: 'con', l: 3, stem: 'Busqué mis gafas todo el día.', en: 'I looked for my glasses all day. In the end, they were on my head.', opts: [
    ['Al final, estaban en mi cabeza.', 'Yo las veía. No dije nada.', 'Al final = in the end. It closes the story.'],
    ['Un día, estaban en mi cabeza.', 'La historia ya empezó.', 'Un día starts a story. To finish it: al final.'],
    ['Para empezar, estaban en mi cabeza.', '¿Empezar? ¡Si es el final!', 'Para empezar = to begin with. To finish: al final.']] },
  { id: 'c11', k: 'fix', s: 'con', l: 3, w: ['Estaba', 'lloviendo,', 'como', 'abrí', 'el paraguas', 'dentro de casa.'], bad: 2, fix: 'así que', say: 'Por si acaso.', why: 'The rain is the reason, the umbrella is the result: así que = so.', en: 'It was raining, so I opened my umbrella inside the house.' },
  { id: 'c12', k: 'fix', s: 'con', l: 3, w: ['Porque', 'no tenía', 'dinero,', 'pagué', 'con', 'una canción.'], bad: 0, fix: 'Como', say: 'Me devolvieron el cambio.', why: 'When the reason comes first, start with como.', en: 'As I had no money, I paid with a song.' },
  { id: 'c13', k: 'fix', s: 'con', l: 3, w: ['Al', 'salí', 'del cine,', 'ya', 'tenía', 'barba.'], bad: 1, fix: 'salir', say: 'Era una película muy larga.', why: 'Al is followed by the infinitive: al salir.', en: 'When I came out of the cinema, I already had a beard.' },
  { id: 'c14', k: 'fix', s: 'con', l: 3, w: ['Mientras', 'mi padre', 'roncó,', 'el perro', 'ponía', 'música.'], bad: 2, fix: 'roncaba', say: 'Para no oírlo.', why: 'Two things going on at the same time: roncaba, ponía.', en: 'While my dad was snoring, the dog was putting music on.' },

  // ── palabras ─────────────────────────────────────────────────
  { id: 'v1', k: 'end', s: 'pal', l: 1, stem: 'Lo leí en una noche. No pude parar. El libro…', en: 'I read it in one night. I couldn’t stop. The book hooked me.', opts: [
    ['me enganchó.', 'Y hoy tienes ojos de panda.', 'Enganchar = to hook. The book is addictive.'],
    ['era un rollo.', '¿Y lo leíste entero?', 'Un rollo = really boring. You couldn’t put this one down.'],
    ['era aburrido.', 'Mentira. Te vi leer.', 'Aburrido = boring. You couldn’t stop reading.']] },
  { id: 'v2', k: 'end', s: 'pal', l: 1, stem: '«¡Es un rollo!» significa que…', en: '“Es un rollo” means it’s very boring.', opts: [
    ['es muy aburrido.', 'Como mis chistes. ¡Eh!', 'Un rollo is a roll, but also something really boring.'],
    ['es muy divertido.', 'Al revés.', 'It’s the opposite: un rollo is boring.'],
    ['es de papel.', 'Eso es otro rollo.', 'A roll of paper is un rollo too, but here it means boring.']] },
  { id: 'v3', k: 'end', s: 'pal', l: 1, stem: 'Un detective busca a un ladrón de calcetines. Es una novela…', en: 'A detective is looking for a sock thief. It’s a detective novel.', opts: [
    ['policíaca.', 'Falta el calcetín izquierdo.', 'Policíaca = detective or crime story.'],
    ['romántica.', '¿Se casa con el calcetín?', 'Romántica is a love story. Detectives are in novelas policíacas.'],
    ['de ciencia ficción.', 'No hay robots. Todavía.', 'Ciencia ficción is robots and planets. This one is policíaca.']] },
  { id: 'v4', k: 'end', s: 'pal', l: 1, stem: 'Un robot se enamora de un planeta. Es una película…', en: 'A robot falls in love with a planet. It’s a science fiction film.', opts: [
    ['de ciencia ficción.', 'El planeta no contesta.', 'Robots and planets: ciencia ficción.'],
    ['histórica.', '¿En qué siglo pasó eso?', 'Histórica is about the past. Robots mean ciencia ficción.'],
    ['policíaca.', 'Nadie robó el planeta.', 'Policíaca is about crimes. Robots mean ciencia ficción.']] },
  { id: 'v5', k: 'end', s: 'pal', l: 1, stem: 'Un libro sobre la vida real de mi abuela es…', en: 'A book about my grandma’s real life is a biography.', opts: [
    ['una biografía.', 'Capítulo uno: las croquetas.', 'Biografía = the true story of someone’s life.'],
    ['un cómic de terror.', 'Depende de la abuela.', 'It’s a true life story: una biografía.'],
    ['un poema.', 'Rima, pero no.', 'A poem is short and in lines. A life story is una biografía.']] },
  { id: 'v16', k: 'end', s: 'pal', l: 1, stem: 'Un texto que dice si un libro es bueno o malo es…', en: 'A text that says whether a book is good or bad is a review.', opts: [
    ['una reseña.', 'Cinco estrellas para mí.', 'Reseña = review.'],
    ['una leyenda.', 'Eso es más antiguo.', 'Leyenda = legend. A review is una reseña.'],
    ['una biografía.', 'Eso es la vida de alguien.', 'Biografía = life story. A review is una reseña.']] },
  { id: 'v6', k: 'end', s: 'pal', l: 2, stem: '«Un mono me robó el bocadillo.»', en: '“A monkey stole my sandwich.” “No way!”', opts: [
    ['«¡Qué fuerte!»', 'El mono no lo siente.', '¡Qué fuerte! = No way! It’s how you react to a shocking story.'],
    ['«¡Que te mejores!»', 'No está enfermo. Tiene hambre.', '¡Que te mejores! = Get well soon.'],
    ['«¡Buen provecho!»', 'Eso díselo al mono.', '¡Buen provecho! = Enjoy your meal. Ouch.']] },
  { id: 'v7', k: 'end', s: 'pal', l: 2, stem: '«Llamé “mamá” a mi profe.»', en: '“I called my teacher ‘mum’.” “How embarrassing!”', opts: [
    ['«¡Qué vergüenza!»', 'Hoy hay cena a las nueve.', '¡Qué vergüenza! = How embarrassing!'],
    ['«¡Qué rico!»', '¿El profe?', '¡Qué rico! = How tasty! Not here.'],
    ['«¡Felicidades!»', 'La profe dice gracias.', '¡Felicidades! = Congratulations! Not the moment.']] },
  { id: 'v8', k: 'end', s: 'pal', l: 2, stem: 'Tienes una historia increíble. Empiezas así:', en: 'You have an incredible story. You start with: “You’re not going to believe it!”', opts: [
    ['«¡No te lo vas a creer!»', 'Ya no lo creo.', 'It means “You’re not going to believe it!”'],
    ['«Total, que me fui.»', '¿Ese no es el final?', 'Total, que… = So anyway… It wraps a story up.'],
    ['«¿Cuál es el sueldo?»', 'Esto no es una entrevista.', 'That asks about the salary. Wrong conversation.']] },
  { id: 'v9', k: 'end', s: 'pal', l: 2, stem: 'La fiesta fue genial:', en: 'The party was great: we had a really good time.', opts: [
    ['lo pasamos muy bien.', 'Yo cuidé los abrigos.', 'Pasarlo bien = to have a good time.'],
    ['pasamos mucho miedo.', '¿Había payasos?', 'Pasar miedo = to be scared. The party was great.'],
    ['lo pasamos fatal.', '¿Genial o fatal?', 'Pasarlo fatal = to have a terrible time.']] },
  { id: 'v10', k: 'end', s: 'pal', l: 3, stem: 'Un río que se cae por una montaña es…', en: 'A river that falls down a mountain is a waterfall.', opts: [
    ['una cascada.', 'El río no se hizo daño.', 'Cascada = waterfall.'],
    ['una laguna.', 'Esa está muy quieta.', 'Laguna = a small lake. Falling water is una cascada.'],
    ['un copo de nieve.', 'Demasiado pequeño.', 'Copo de nieve = snowflake. Falling water is una cascada.']] },
  { id: 'v17', k: 'end', s: 'pal', l: 3, stem: 'Agua quieta, patos felices y una leyenda en el fondo:', en: 'Still water, happy ducks and a legend at the bottom: a small lake.', opts: [
    ['la laguna.', 'Los patos saben el final.', 'Laguna = a small lake.'],
    ['la cascada.', '¡Los patos se caen!', 'Cascada = waterfall. Still water is la laguna.'],
    ['el arcoíris.', 'Los patos no vuelan tan alto.', 'Arcoíris = rainbow. The water is la laguna.']] },
  { id: 'v11', k: 'end', s: 'pal', l: 3, stem: 'Llueve, sale el sol y aparecen siete colores:', en: 'It rains, the sun comes out and seven colors appear: the rainbow.', opts: [
    ['el arcoíris.', 'No hay oro. Ya miré.', 'Arcoíris = rainbow.'],
    ['la mariposa.', 'Bonita, pero no.', 'Mariposa = butterfly. The seven colors are el arcoíris.'],
    ['la laguna.', 'Esa es azul.', 'Laguna = a small lake. The seven colors are el arcoíris.']] },
  { id: 'v12', k: 'end', s: 'pal', l: 3, stem: 'Es larga, no tiene patas y dice «sss»:', en: 'It’s long, has no legs and says “sss”: the snake.', opts: [
    ['la serpiente.', 'Sssí.', 'Serpiente = snake.'],
    ['la mariposa.', 'Esa tiene seis patas.', 'Mariposa = butterfly. The one that hisses is la serpiente.'],
    ['la flor.', 'Una flor muy enfadada.', 'Flor = flower. The one that hisses is la serpiente.']] },
  { id: 'v13', k: 'end', s: 'pal', l: 3, stem: 'Antes era un gusano. Ahora vuela y es famosa:', en: 'It used to be a worm. Now it flies and it’s famous: the butterfly.', opts: [
    ['la mariposa.', 'No firma autógrafos.', 'Mariposa = butterfly.'],
    ['la serpiente.', 'Por suerte, no vuela.', 'Serpiente = snake. The one with wings is la mariposa.'],
    ['la cascada.', 'Cae, no vuela.', 'Cascada = waterfall. The one with wings is la mariposa.']] },
  { id: 'v14', k: 'end', s: 'pal', l: 3, stem: 'Es blanco, frío y cae del cielo sin hacer ruido:', en: 'It’s white, cold and falls silently from the sky: the snowflake.', opts: [
    ['el copo de nieve.', 'Se fue antes de saludar.', 'Copo de nieve = snowflake.'],
    ['el arcoíris.', 'Ese tiene más ropa.', 'Arcoíris = rainbow. The cold white one is el copo de nieve.'],
    ['el río.', '¡Cuidado, cabezas!', 'Río = river. The cold white one is el copo de nieve.']] },
  { id: 'v15', k: 'end', s: 'pal', l: 3, stem: 'Una historia muy antigua, con dioses y magia, es…', en: 'A very old story with gods and magic is a legend.', opts: [
    ['una leyenda.', 'Me la contó un río.', 'Leyenda = legend.'],
    ['una reseña.', 'Los dioses no dan estrellas.', 'Reseña = review. An old magical story is una leyenda.'],
    ['una oferta de trabajo.', 'Se busca dios con experiencia.', 'That’s a job advert. An old magical story is una leyenda.']] },
];

// Level 3: other correct answers when students type.
export const ALSO = {
  r2: ['en el que', 'en que'], r3: ['en la que', 'en que'], r9: ['en la que', 'en que'], r11: ['en la que', 'en que'], r14: ['en el que', 'en que'],
  p2: ['se comió'], c1: ['cuando'], c3: ['por eso', 'entonces'], c4: ['luego', 'entonces'], c5: ['entraba'], c11: ['por eso', 'entonces'], c14: ['estaba roncando'],
};

// ¡Ojo! The exceptions. t = the trap in Spanish, en = what to watch out for, ex = examples.
export const OJOS = {
  rel1: { s: 'rel', t: 'el restaurante que, el restaurante donde', en: 'A place can take que too, if you’re talking about the place itself and not what happens there.', ex: ['El restaurante que me gusta.', 'El restaurante donde como.'] },
  rel2: { s: 'rel', t: 'la serie que me gusta', en: 'English can drop “that”: “the series I like”. Spanish never drops que.', ex: ['La serie que me gusta.', 'El chico que conocí.'] },
  rel3: { s: 'rel', t: 'donde, dónde', en: 'Dónde has an accent only in questions.', ex: ['¿Dónde vives?', 'La casa donde vivo.'] },
  past1: { s: 'past', t: 'vi, dio, fue, hizo', en: 'Most verbs have an accent here (comió, abrió), but these don’t.', ex: ['Vi un fantasma.', 'Me dio miedo.', 'Hizo frío.'] },
  past2: { s: 'past', t: 'era, iba, veía', en: 'Only three verbs are irregular in the imperfecto: ser, ir and ver. That’s all of them!', ex: ['Era pequeño.', 'Iba al colegio.', 'Veía dibujos animados.'] },
  past3: { s: 'past', t: 'fui = fui', en: 'Ser and ir are identical in the indefinido. The rest of the sentence tells you which one it is.', ex: ['Fui al cine. (ir)', 'Fui el primero. (ser)'] },
  past4: { s: 'past', t: 'había un gato, había mil gatos', en: 'Había never becomes habían when it means “there were”.', ex: ['Había una cabra.', 'Había treinta alumnos.'] },
  past5: { s: 'past', t: 'conocía, conocí', en: 'Some verbs change meaning. Conocía = I knew. Conocí = I met. Sabía = I knew. Supe = I found out.', ex: ['Ya conocía a Leo.', 'Ayer conocí a Leo.'] },
  ger1: { s: 'ger', t: 'durmiendo, pidiendo, diciendo', en: 'Some -ir verbs change a vowel: o becomes u, e becomes i.', ex: ['dormir: durmiendo', 'pedir: pidiendo', 'decir: diciendo'] },
  ger2: { s: 'ger', t: 'leyendo, oyendo, yendo', en: 'Between two vowels, the i becomes y. Ir does it too.', ex: ['leer: leyendo', 'oír: oyendo', 'ir: yendo'] },
  ger3: { s: 'ger', t: 'Me gusta bailar', en: 'English “-ing” isn’t always -ando. After me gusta, use the infinitive.', ex: ['Me gusta bailar.', 'Estaba bailando.'] },
  ger4: { s: 'ger', t: 'me estaba duchando, estaba duchándome', en: 'Me, te and se can go before or after. If they go after, add an accent.', ex: ['Me estaba duchando.', 'Estaba duchándome.'] },
  con1: { s: 'con', t: 'al llegar, cuando llegué', en: 'Al takes the infinitive. Cuando takes a verb with a person. They mean the same.', ex: ['Al llegar a casa, comí.', 'Cuando llegué a casa, comí.'] },
  con2: { s: 'con', t: 'mientras + imperfecto', en: 'In a story, mientras is for something in progress, so it usually takes the imperfecto.', ex: ['Mientras comía, sonó el teléfono.'] },
  con3: { s: 'con', t: 'como, porque', en: 'Both give the reason. Como goes first in the sentence, porque goes in the middle.', ex: ['Como llovía, no salí.', 'No salí porque llovía.'] },
  con4: { s: 'con', t: 'como, cómo', en: 'Cómo with an accent means “how”. Como without one means “as” or “like”.', ex: ['¿Cómo estás?', 'Grité como una cabra.'] },
  pal1: { s: 'pal', l: 1, t: 'ser aburrido, estar aburrido', en: 'Es aburrido = he is boring. Está aburrido = he is bored. Don’t mix them up in front of your teacher.', ex: ['El libro es aburrido.', 'Estoy aburrido.'] },
  pal2: { s: 'pal', l: 2, t: 'pasarlo bien', en: 'Don’t forget the lo. “Pasamos bien” is not enough.', ex: ['Lo pasamos muy bien.', '¿Lo pasaste bien?'] },
  pal3: { s: 'pal', l: 3, t: 'el agua fría', en: 'Agua is feminine, but it takes el in the singular because it starts with a stressed a.', ex: ['El agua está fría.', 'Las aguas están frías.'] },
};
export const OJO_FOR = {
  r6: 'rel1', r13: 'rel1', r10: 'rel2', r3: 'rel3',
  p4: 'past1', p7: 'past3', p5: 'past2', p13: 'past2', p15: 'past4', p16: 'past5',
  g1: 'ger1', g10: 'ger1', g5: 'ger2', g11: 'ger3',
  c2: 'con1', c5: 'con1', c9: 'con1', c13: 'con1', c14: 'con2', c1: 'con2', c7: 'con3', c12: 'con3',
  v2: 'pal1', v9: 'pal2', v17: 'pal3',
};

// Revision windows. Pages: t = title, en = the explanation, ex = [Spanish, English] rows. The skill's OJOS are added at the end.
export const REVIEW = {
  rel: [
    { t: 'que', en: 'Use que for people and things. It means “who”, “that” or “which”.', ex: [['un libro que me hace llorar', 'a book that makes me cry'], ['un profe que canta', 'a teacher who sings']] },
    { t: 'donde', en: 'Use donde for places where something happens. Can you say “in it” or “on it”? Then it’s donde.', ex: [['la casa donde vivo', 'the house where I live'], ['un pueblo donde no hay wifi', 'a village where there’s no wifi']] },
  ],
  past: [
    { t: 'abrió', en: 'It happened and it finished. These move the story forward.', ex: [['Mi madre abrió la puerta.', 'My mum opened the door.'], ['ayer, anoche, de repente', 'clue words']] },
    { t: 'abría', en: 'The scene, a description or a habit. The camera is just looking around.', ex: [['Eran las tres y todos dormían.', 'It was three and everyone was asleep.'], ['siempre, todos los días, antes', 'clue words']] },
    { t: 'Los dos juntos', en: 'The scene first, then the event that interrupts it.', ex: [['Iba en el autobús y una vaca subió.', 'I was on the bus and a cow got on.']] },
    { t: 'Las formas', en: 'With yo. First the event, then the scene.', ex: [['hablar', 'hablé, hablaba'], ['comer', 'comí, comía'], ['abrir', 'abrí, abría']] },
  ],
  ger: [
    { t: 'estaba + -ando, -iendo', en: 'What was going on at that exact moment.', ex: [['Estaba bailando.', 'I was dancing.'], ['Estaban comiendo.', 'They were eating.']] },
    { t: '¿Cómo se hace?', en: '-ar verbs end in -ando. -er and -ir verbs end in -iendo.', ex: [['bailar', 'bailando'], ['comer', 'comiendo'], ['escribir', 'escribiendo']] },
  ],
  con: [
    { t: 'Empezar y seguir', en: 'Start the story and keep it moving.', ex: [['un día', 'one day'], ['primero', 'first'], ['después', 'then'], ['mientras', 'while']] },
    { t: 'La sorpresa y el final', en: 'Every good story needs both.', ex: [['de repente', 'suddenly'], ['al final', 'in the end'], ['en resumen', 'in short']] },
    { t: 'Por qué', en: 'Reasons and results.', ex: [['Como tenía hambre, comí.', 'As I was hungry, I ate.'], ['Tenía hambre, así que comí.', 'I was hungry, so I ate.']] },
  ],
  pal1: [{ t: 'Libros y películas', en: 'Words for lesson 1.', ex: [['una reseña', 'a review'], ['una novela policíaca', 'a detective novel'], ['una biografía', 'a biography'], ['Me enganchó.', 'It hooked me.'], ['¡Es un rollo!', 'It’s so boring!']] }],
  pal2: [{ t: 'Reaccionar', en: 'What to say when someone tells you a story.', ex: [['¡No te lo vas a creer!', 'You won’t believe it!'], ['¡Qué fuerte!', 'No way!'], ['¡Qué vergüenza!', 'How embarrassing!'], ['Lo pasamos muy bien.', 'We had a great time.']] }],
  pal3: [{ t: 'Naturaleza y leyendas', en: 'Words for lesson 3.', ex: [['la cascada', 'the waterfall'], ['la laguna', 'the small lake'], ['el arcoíris', 'the rainbow'], ['la mariposa', 'the butterfly'], ['la serpiente', 'the snake'], ['el copo de nieve', 'the snowflake']] }],
};
