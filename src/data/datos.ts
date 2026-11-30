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

export const montajes: Record<number, { tipo: string; nota: string }> = {
  1: { tipo: 'Montaje directo sobre superficie', nota: 'El grado cero: una sola pieza a ras de piedra, sin construcción vertical.' },
  2: { tipo: 'Montaje en registros', nota: 'Franjas paralelas que ordenan el alimento por niveles, como un friso.' },
  3: { tipo: 'Montaje vertical axial', nota: 'Una torre simétrica levantada sobre un eje: el alimento se construye hacia arriba.' },
  4: { tipo: 'Montaje radial con espacio vacío', nota: 'Un centro, un anillo continuo y el borde negro como silencio que compone.' },
  5: { tipo: 'Montaje plano y concéntrico', nota: 'Un plato dentro del plato y una espiral que narra; el valor está en el símbolo.' },
  6: { tipo: 'Montaje radial de deslumbramiento', nota: 'Cúpula dominante y anillo de color repetido como un mosaico sobre metal.' },
  7: { tipo: 'Montaje radial en espiral', nota: 'Piezas decrecientes que giran hacia un centro: proporción y medida.' },
  8: { tipo: 'Montaje de impacto', nota: 'Pieza central monumental y anillo de abundancia pensados para sorprender.' },
  9: { tipo: 'Montaje arquitectónico', nota: 'Volumen frontal y simétrico, como un escudo o una fortaleza comestible.' },
  10: { tipo: 'Montaje ritual y cósmico', nota: 'Quincunce de cuatro rumbos y un centro; el soporte también se come.' },
  11: { tipo: 'Montaje pictórico piramidal', nota: 'Composición de bodegón con un punto de vista y una sola luz lateral.' },
  12: { tipo: 'Montaje minimalista en plato individual', nota: 'Asimetría deliberada y espacio negativo: el plato como lienzo.' },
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

/** Avatar guía: prompts para el personaje que sustituiría el atril en cada sala. */
const A = 'Full body portrait of a friendly museum guide character standing and gesturing toward the viewer as if explaining, facing camera, neutral plain mid-gray studio background, soft even light, photorealistic, consistent character design, no text. Outfit: '
export const avatares: Record<number, string> = {
  1: A + 'Paleolithic hunter-gatherer clothing made of tanned hides and furs, bone necklace, ochre marks on the face.',
  2: A + 'Sumerian kaunakes tufted wool skirt and shawl, Mesopotamian scribe holding a clay tablet.',
  3: A + 'Ancient Egyptian white linen kilt or sheath dress, broad beaded collar necklace, kohl eyeliner, sandals.',
  4: A + 'Han dynasty Chinese hanfu robe with wide sleeves and sash, hair in a topknot, holding a bamboo scroll.',
  5: A + 'Ancient Israelite simple wool tunic and mantle with fringes, sandals, holding a round matzah.',
  6: A + 'Achaemenid Persian courtier robe with pleated sleeves, cylindrical felt hat, gold bracelets.',
  7: A + 'Classical Greek white chiton and himation draped over one shoulder, laurel wreath, holding a kylix cup.',
  8: A + 'Roman toga over a tunic, leather sandals, holding a small wax tablet with the menu of a banquet.',
  9: A + 'Medieval steward of a castle with a heraldic tabard, belt, and a carving knife at the waist.',
  10: A + 'Mexica noble with embroidered cotton tilmatli cloak, feather headdress accents, jade necklace, sandals.',
  11: A + 'Italian Renaissance scalco (banquet master) with velvet doublet, beret and gold chain.',
  12: A + '19th century French chef in white double-breasted jacket and tall toque, Carême era.',
}
