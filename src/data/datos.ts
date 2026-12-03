// Tipo de montaje y mamparas con objetos de época (datos curiosos) de cada sala.
// Cada mampara tiene su imagen (public/salas/NN/objeto-K.webp) y, si existe,
// su audio corto (public/salas/NN/dato-K.mp3). Si faltan, se muestra solo el
// texto y se usa la voz provisional.

export type Objeto = {
  titulo: string
  epoca: string
  dato: string
  /** Prompt para generar la imagen con Gemini */
  prompt: string
}

// Tipo de montaje (emplatado) según la clasificación usual en gastronomía,
// con una nota que explica cómo se ve en la obra de la sala.
export const montajes: Record<number, { tipo: string; nota: string }> = {
  1: { tipo: 'Montaje rústico o natural', nota: 'El alimento se presenta tal como es, sobre un soporte natural (la losa volcánica), sin geometría impuesta: la costilla traza una diagonal y los tubérculos quedan libres para equilibrar el peso.' },
  2: { tipo: 'Montaje lineal o en paralelo', nota: 'Los elementos se alinean en franjas paralelas que se leen de arriba abajo, como los registros de un friso mesopotámico.' },
  3: { tipo: 'Montaje vertical o en altura', nota: 'El alimento se apila en capas simétricas sobre un eje y se levanta hacia arriba hasta el remate dorado, como una ofrenda de altar.' },
  4: { tipo: 'Montaje circular con espacio negativo', nota: 'Los bocados se reúnen al centro, un anillo los rodea y el borde negro del plato queda vacío a propósito: el espacio libre también compone.' },
  5: { tipo: 'Montaje deconstruido', nota: 'Los elementos del plato del séder se separan en piezas precisas (lámina de matzá, quenelle de jaroset, gel de rábano) sobre una losa casi vacía, sin perder su orden simbólico.' },
  6: { tipo: 'Montaje radial o concéntrico', nota: 'Una cúpula dominante ocupa el centro y un anillo de colores se repite a su alrededor, como el mosaico de un jardín persa.' },
  7: { tipo: 'Montaje en espiral', nota: 'Las piezas de pescado giran hacia el centro y disminuyen de tamaño en proporción, hasta la concavidad con el gel de vino.' },
  8: { tipo: 'Montaje central con trampantojo', nota: 'Una pieza central monumental rodeada de abundancia, donde casi nada es lo que parece: el huevo es espuma de queso y las frutas son paté.' },
  9: { tipo: 'Montaje simétrico o en espejo', nota: 'Volumen frontal construido en espejo sobre un eje, como un escudo o una fortaleza comestible levantada sobre pan.' },
  10: { tipo: 'Montaje geométrico', nota: 'Los elementos se ordenan en un quincunce, cuatro puntos y un centro, que dibuja los cuatro rumbos del cosmos mesoamericano.' },
  11: { tipo: 'Montaje piramidal o de bodegón', nota: 'Las piezas forman una pirámide que guía la mirada desde un solo punto de vista, con luz lateral y fondo oscuro, como un bodegón.' },
  12: { tipo: 'Montaje minimalista y asimétrico', nota: 'Pocos elementos desplazados del centro sobre porcelana blanca, con mucho espacio vacío: el plato funciona como un lienzo.' },
}

// Fuentes de la ficha de cada sala, en formato APA 7.
const REF = {
  wrangham: 'Wrangham, R. (2009). *Catching fire: How cooking made us human*. Basic Books.',
  flandrin: 'Flandrin, J.-L., y Montanari, M. (Dirs.). (2004). *Historia de la alimentación*. Trea.',
  montanari: 'Montanari, M. (2006). *La comida como cultura*. Trea.',
  bottero: 'Bottéro, J. (2004). *The oldest cuisine in the world: Cooking in Mesopotamia* (T. L. Fagan, Trad.). University of Chicago Press.',
  dalby: 'Dalby, A. (2003). *Food in the ancient world from A to Z*. Routledge.',
  wilkins: 'Wilkins, J. M., y Hill, S. (2006). *Food in the ancient world*. Blackwell.',
  chang: 'Chang, K. C. (Ed.). (1977). *Food in Chinese culture: Anthropological and historical perspectives*. Yale University Press.',
  macdonald: 'MacDonald, N. (2008). *What did the ancient Israelites eat? Diet in biblical times*. William B. Eerdmans.',
  strong: 'Strong, R. (2002). *Feast: A history of grand eating*. Jonathan Cape.',
  scully: 'Scully, T. (1995). *The art of cookery in the Middle Ages*. Boydell Press.',
  coe: 'Coe, S. D. (1994). *America\'s first cuisines*. University of Texas Press.',
  coecoe: 'Coe, S. D., y Coe, M. D. (2013). *The true history of chocolate* (3.ª ed.). Thames & Hudson.',
  diaz: 'Díaz del Castillo, B. (2011). *Historia verdadera de la conquista de la Nueva España* (G. Serés, Ed.). Real Academia Española; Galaxia Gutenberg; Círculo de Lectores. (Obra original publicada en 1632)',
  scappi: 'Scappi, B. (2008). *The Opera of Bartolomeo Scappi (1570): L\'arte et prudenza d\'un maestro cuoco* (T. Scully, Trad.). University of Toronto Press. (Obra original publicada en 1570)',
  kelly: 'Kelly, I. (2004). *Cooking for kings: The life of Antonin Carême, the first celebrity chef*. Walker & Company.',
  spence: 'Spence, C., y Piqueras-Fiszman, B. (2014). *The perfect meal: The multisensory science of food and dining*. Wiley-Blackwell.',
}

/** Referencias de cada ficha y, aparte, las obras clásicas citadas en el texto. */
export const fuentes: Record<number, { refs: string[]; clasicas?: string }> = {
  1: { refs: [REF.wrangham, REF.flandrin, REF.montanari] },
  2: { refs: [REF.bottero, REF.dalby, REF.flandrin] },
  3: { refs: [REF.wilkins, REF.dalby, REF.flandrin] },
  4: { refs: [REF.chang, REF.flandrin], clasicas: 'Confucio, *Analectas*, libro X.' },
  5: { refs: [REF.macdonald, REF.flandrin], clasicas: 'La Biblia: Éxodo 12, Levítico 11 y Deuteronomio 8 y 14.' },
  6: { refs: [REF.wilkins, REF.dalby, REF.strong], clasicas: 'Heródoto, *Historias*, libro IX; Ateneo, *Banquete de los eruditos*, libro IV.' },
  7: { refs: [REF.wilkins, REF.dalby, REF.strong] },
  8: { refs: [REF.strong, REF.dalby, REF.wilkins], clasicas: 'Petronio, *Satiricón* (Cena de Trimalción); Apicio, *De re coquinaria*.' },
  9: { refs: [REF.scully, REF.strong, REF.flandrin] },
  10: { refs: [REF.coe, REF.coecoe, REF.diaz], clasicas: '*Popol Vuh*; Bernardino de Sahagún, *Códice Florentino*.' },
  11: { refs: [REF.scappi, REF.strong, REF.flandrin] },
  12: { refs: [REF.kelly, REF.spence, REF.strong, REF.flandrin] },
}

const P = 'Museum product photograph of a single historical object on a plain warm dark background, soft directional light, centered, no text, no people, photorealistic, 4k. Object: '

export const objetos: Record<number, Objeto[]> = {
  1: [
    {
      titulo: 'Lámpara de piedra',
      epoca: 'Paleolítico superior',
      dato: 'Las pinturas de las cuevas se hicieron a la luz de pequeñas lámparas de piedra que quemaban grasa animal con una mecha vegetal. Solo en Lascaux se encontraron más de cien. Sin ese fuego portátil, el arte rupestre no existiría.',
      prompt: P + 'a Paleolithic hollowed sandstone oil lamp with a small burning flame from animal fat, soot marks on the rim, similar to the lamps found in the Lascaux cave.',
    },
    {
      titulo: 'Piedras para hervir',
      epoca: 'Paleolítico y Neolítico',
      dato: 'Antes de la cerámica también se cocía en líquido: se calentaban piedras en la hoguera y se echaban dentro de pieles o recipientes de corteza con agua. El agua hervía sin poner nada al fuego.',
      prompt: P + 'a set of rounded river stones glowing hot next to a rawhide pouch filled with water and steam, prehistoric stone-boiling cooking technique.',
    },
  ],
  2: [
    {
      titulo: 'Tablilla de recetas de Yale',
      epoca: 'c. 1750 a. C.',
      dato: 'Es el recetario más antiguo que se conoce. Tres tablillas de arcilla en escritura cuneiforme reúnen unas veinticinco recetas, casi todas guisos de carne con cebolla, ajo, puerro y comino, los mismos sabores del Registro de Ur.',
      prompt: P + 'an ancient Babylonian clay tablet covered in cuneiform writing, about 1750 BC, slightly broken corner, terracotta color, displayed upright.',
    },
    {
      titulo: 'Pajilla de la reina Puabi',
      epoca: 'Tumbas reales de Ur, c. 2600 a. C.',
      dato: 'La cerveza mesopotámica era espesa y se bebía con cañas desde una vasija compartida para no tragar los restos del grano. En la tumba de la reina Puabi apareció una pajilla de oro y lapislázuli.',
      prompt: P + 'a long ancient drinking straw made of gold and lapis lazuli segments from the royal tombs of Ur, next to a large clay beer jar.',
    },
  ],
  3: [
    {
      titulo: 'Momias de alimentos',
      epoca: 'Tumba de Tutankamón, c. 1323 a. C.',
      dato: 'En la tumba de Tutankamón había más de cuarenta estuches de madera con cortes de carne y aves momificados, preparados para que el rey comiera en la eternidad. La ofrenda no era un símbolo: era comida de verdad.',
      prompt: P + 'an ancient Egyptian wooden case shaped like a trussed duck, painted white, opened to show a linen-wrapped mummified duck, Valley of the Kings style.',
    },
    {
      titulo: 'Moldes de pan cónico',
      epoca: 'Imperio Antiguo',
      dato: 'Los constructores de las pirámides de Guiza cobraban en pan y cerveza. Junto a sus barrios se encontraron panaderías con moldes cónicos de cerámica, donde la masa se cocía en grandes cantidades cada día.',
      prompt: P + 'several ancient Egyptian conical ceramic bread moulds, one with a baked conical loaf of emmer bread beside it, rough terracotta texture.',
    },
  ],
  4: [
    {
      titulo: 'Ding de bronce',
      epoca: 'Dinastía Shang',
      dato: 'El ding era un caldero ritual de tres patas. Su número marcaba el rango: según los textos rituales, el rey usaba nueve, un noble siete y un letrado tres o uno. La cocina servía para ordenar la sociedad.',
      prompt: P + 'an ancient Chinese bronze ding ritual cauldron with three legs and two handles, taotie mask decoration, green patina, Shang dynasty.',
    },
    {
      titulo: 'Palillos de bronce',
      epoca: 'Yinxu, c. 1200 a. C.',
      dato: 'Los palillos más antiguos que se conocen son de bronce y salieron de las ruinas de Yinxu, la capital Shang. Al principio servían para cocinar y alcanzar la comida en el caldero; después pasaron a la mesa.',
      prompt: P + 'a pair of ancient Chinese bronze chopsticks with green patina resting on a small lacquered black stand, Shang dynasty.',
    },
  ],
  5: [
    {
      titulo: 'Vasijas de piedra caliza',
      epoca: 'Jerusalén, siglo I',
      dato: 'En las casas de Jerusalén del siglo primero se usaban tazas y jarras de piedra caliza porque, según la ley ritual, la piedra no contrae impureza. Por eso la obra de esta sala se sirve sobre una losa de piedra.',
      prompt: P + 'ancient Judean limestone vessels from the first century: a carved stone mug with a handle and a lathe-turned stone jar, pale cream color, chisel marks visible.',
    },
    {
      titulo: 'Matzá hecha a mano',
      epoca: 'Tradición de Pésaj',
      dato: 'Para que la masa no fermente, la matzá debe estar amasada y horneada en menos de dieciocho minutos. Es un pan hecho contra el reloj, en memoria de una salida tan rápida que no dio tiempo a que el pan creciera.',
      prompt: P + 'a round handmade shmura matzah with dark baked edges and perforations, resting on a white linen cloth.',
    },
  ],
  6: [
    {
      titulo: 'Ritón de oro',
      epoca: 'Imperio aqueménida',
      dato: 'En la corte persa se bebía en ritones, copas de oro con forma de animal. Según los cronistas griegos, la mesa del rey alimentaba a miles de personas cada día, y el banquete era la prueba visible de su poder.',
      prompt: P + 'an Achaemenid Persian gold rhyton drinking vessel ending in a winged lion, highly detailed goldsmith work.',
    },
    {
      titulo: 'Tablillas de Persépolis',
      epoca: 'c. 500 a. C.',
      dato: 'Miles de tablillas de arcilla de Persépolis registran las raciones de la corte: cuánta cebada, vino, harina o carne recibía cada trabajador y cada noble. Son la contabilidad de un banquete imperial.',
      prompt: P + 'a small Elamite clay administrative tablet from Persepolis with cuneiform script and a cylinder seal impression, beside a golden saffron bundle.',
    },
  ],
  7: [
    {
      titulo: 'Kílix del simposio',
      epoca: 'Atenas, siglo V a. C.',
      dato: 'Con esta copa ancha y plana se jugaba al cótabo: los invitados, recostados, lanzaban las últimas gotas de vino hacia un blanco. El simposio mezclaba bebida, juego, música y conversación.',
      prompt: P + 'an ancient Greek red-figure kylix drinking cup, wide shallow bowl with two handles, symposium scene painted inside, terracotta and black.',
    },
    {
      titulo: 'Plato de pescado',
      epoca: 'Siglo IV a. C.',
      dato: 'Los platos de pescado griegos tenían una pequeña concavidad al centro para guardar la salsa, y se pintaban con peces y mariscos. La obra de esta sala retoma esa forma para su gel de vino.',
      prompt: P + 'an ancient Greek red-figure fish plate with painted fish and shrimp around a small central depression, terracotta and black glaze.',
    },
  ],
  8: [
    {
      titulo: 'Ánfora de garum',
      epoca: 'Pompeya, siglo I',
      dato: 'El garum, salsa de pescado fermentado, daba sabor a todo el imperio. En Pompeya, el comerciante Umbricio Escauro vendía el suyo en ánforas con etiquetas pintadas que anunciaban su calidad.',
      prompt: P + 'a Roman terracotta garum amphora from Pompeii with painted red Latin inscription label on the neck, standing on a simple base.',
    },
    {
      titulo: 'Glirario',
      epoca: 'Roma imperial',
      dato: 'Los romanos engordaban lirones en el glirario, una vasija de barro con rampas y agujeros de aire, para servirlos como manjar con miel y semillas de amapola. Era un plato de lujo en las cenas de impacto.',
      prompt: P + 'a Roman terracotta glirarium jar with air holes and an internal spiral ramp, rustic, archaeological museum piece.',
    },
  ],
  9: [
    {
      titulo: 'Salero monumental (nef)',
      epoca: 'Siglos XIV y XV',
      dato: 'En el banquete medieval, un gran salero en forma de barco marcaba el lugar del señor. Sentarse por encima o por debajo de la sal indicaba el rango de cada invitado.',
      prompt: P + 'a medieval gilded silver nef table ornament shaped like a ship, used as a salt cellar on a lord\'s table, intricate gothic metalwork.',
    },
    {
      titulo: 'Aguamanil',
      epoca: 'Siglos XII al XIV',
      dato: 'Como se comía con los dedos y se compartían las fuentes, lavarse las manos era parte del protocolo. El agua se servía desde aguamaniles de bronce con forma de león, de caballo o de caballero.',
      prompt: P + 'a medieval bronze aquamanile water vessel shaped like a lion, with a spout in the mouth and a handle on the back, dark patina.',
    },
  ],
  10: [
    {
      titulo: 'Vaso de cacao maya',
      epoca: 'Río Azul, siglo V',
      dato: 'Un vaso maya de Río Azul lleva pintado el glifo kakaw, y en su interior se encontraron restos químicos de cacao. Es una de las pruebas de que la bebida de cacao se servía en vasijas propias, con nombre.',
      prompt: P + 'a Maya ceramic lidded vessel for cacao with painted glyphs and a locking screw-top style lid, red and black on orange, Classic period.',
    },
    {
      titulo: 'Metate y metlapil',
      epoca: 'Mesoamérica',
      dato: 'El maíz nixtamalizado se molía cada día en el metate, una piedra con tres patas. Moler la masa para las tortillas podía ocupar varias horas de la jornada: el plato empezaba mucho antes del fuego.',
      prompt: P + 'a Mesoamerican volcanic stone metate with three legs and a metlapil grinding stone on top, with a small pile of blue corn masa.',
    },
  ],
  11: [
    {
      titulo: 'Opera de Bartolomeo Scappi',
      epoca: 'Venecia, 1570',
      dato: 'El cocinero de los papas publicó un tratado con grabados de cocinas, utensilios y uno de los primeros tenedores dibujados. La cocina renacentista se pensó también como un saber que se imprime y se ilustra.',
      prompt: P + 'an open Renaissance printed book from 1570 showing an engraving of a kitchen with utensils and a two-pronged fork, aged paper, leather binding.',
    },
    {
      titulo: 'Plato de mayólica',
      epoca: 'Italia, siglo XVI',
      dato: 'La credenza renacentista exhibía platos de mayólica pintados con escenas mitológicas que no se usaban para comer: eran para ser vistos. La vajilla se volvió pintura, igual que el bodegón.',
      prompt: P + 'an Italian Renaissance istoriato maiolica plate painted with a mythological scene in blue, yellow, ochre and green, 16th century Urbino style.',
    },
  ],
  12: [
    {
      titulo: 'Pieza montada de Carême',
      epoca: 'París, principios del siglo XIX',
      dato: 'Carême copiaba grabados de arquitectura en la Biblioteca Nacional de París y los convertía en templos, ruinas y pabellones de azúcar. Decía que la pastelería era la rama principal de la arquitectura.',
      prompt: P + 'an early 19th century French pièce montée sugar sculpture shaped like a small classical temple with columns, white and gold, by Antonin Carême style.',
    },
    {
      titulo: 'Servicio a la rusa',
      epoca: 'París, 1810',
      dato: 'El príncipe ruso Kurakin sorprendió a París sirviendo los platos uno tras otro, ya emplatados, en lugar de poner todo en la mesa a la vez. Con ese cambio nació el plato individual que hoy llamamos emplatado.',
      prompt: P + 'a single 19th century white porcelain plate with gold rim, with a menu card in French calligraphy beside it, elegant and minimal.',
    },
  ],
}
