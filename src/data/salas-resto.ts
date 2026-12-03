// Generado por herramientas/datos_salas.py a partir del dossier. Para corregir textos o
// tomas se puede editar aquí directamente o en el script y volver a generarlo.
import type { Sala } from './salas'

export const salasResto: Sala[] = [
  {
    "numero": 2,
    "slug": "mesopotamia",
    "acto": "Acto I · La superficie",
    "nombre": "Mesopotamia",
    "periodo": "c. 3500 – 539 a. C.",
    "lema": "Arcilla, geometría inicial y sazón ancestral",
    "obra": "Registro de Ur",
    "analisis": "La obra se lee en franjas paralelas, como los registros de un friso. El punto focal es el cordero, en la banda central; arriba y abajo, dátiles y cebada repiten un ritmo regular. El equilibrio es simétrico respecto al eje horizontal. La altura crece en un pequeño escalonamiento final que evoca el zigurat. Las texturas pasan de lo brillante del guiso a lo crujiente del cereal, y la paleta se limita a marrones del barro, dorados y un azul lapislázuli en el borde del soporte.",
    "contexto": "En Mesopotamia el templo y el palacio almacenaban y redistribuían el grano, de modo que comer era participar del orden divino. Los trabajadores recibían raciones de cebada y de cerveza como pago, y los dioses eran alimentados cada día con comidas servidas ante sus estatuas. Las tablillas de Yale, hacia 1750 a. C., registran guisos de carne con cebolla, ajo, puerro y comino: las primeras recetas escritas. El pan plano se cocía pegado a las paredes de hornos de barro, y el banquete era también una herramienta política: una estela de Nimrud cuenta que Asurnasirpal II celebró la inauguración de su palacio con casi setenta mil invitados durante diez días. La arcilla lo era todo, desde la tablilla hasta el cuenco hecho al torno. El Estandarte de Ur muestra el banquete en registros jerárquicos, con el rey arriba y los sirvientes abajo, mientras músicos y portadores de ofrendas completan la escena. Por eso la obra se presenta sobre una placa de arcilla sin esmaltar y organizada en bandas, como un friso que se lee de arriba abajo. La cerveza, que se bebía con cañas desde vasijas compartidas, aparece como gel para recordar ese ritual colectivo. La reinterpretación traduce el orden de los registros en un montaje lineal y el guiso de las tablillas en una reducción concentrada, para que el plato se lea como un documento de su tiempo.",
    "ingredientes": [
      "Guiso reducido de cordero con cebolla, ajo, puerro y comino",
      "Dátiles confitados",
      "Cebada inflada",
      "Pan plano de cebada",
      "Gel de cerveza artesanal"
    ],
    "guion": "Estás en la tierra entre dos ríos, donde la cocina se escribió por primera vez. La obra se llama Registro de Ur, y reinterpreta un guiso de cordero de las tablillas babilónicas, las recetas escritas más antiguas que conocemos. Lo acompañan dátiles confitados, cebada inflada, pan plano y un gel de cerveza, la bebida diaria de Mesopotamia. Mira la placa de arcilla: es el mismo material de aquellas tablillas. Lee la obra de arriba abajo. En el centro, el cordero guisado con cebolla, ajo y comino; arriba y abajo, dátiles y cebada repiten un ritmo regular, casi como una escritura. Ahora levanta la vista hacia los muros. Ese friso de lapislázuli y concha copia el Estandarte de Ur: el banquete del rey contado en franjas, con el soberano arriba y los sirvientes abajo. La obra ordena sus alimentos igual, por registros. Y fíjate en el pedestal escalonado que la sostiene: recuerda al zigurat, el templo en forma de escalera. En esta sala el montaje aprende a ordenar: el alimento se organiza en niveles que expresan jerarquía.",
    "audio": "salas/02/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/02/platillo.webp",
        "pie": "Registro de Ur. Imagen generada con Gemini."
      },
      {
        "src": "salas/02/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Egipto",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/02/sala-fondo.webp",
            "prof": "salas/02/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/02/sala-pedestal.webp",
            "prof": "salas/02/sala-pedestal-prof.png",
            "caja": [
              0.4023,
              0.6517,
              0.5974,
              0.8913
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/02/sala-atril.webp",
            "prof": "salas/02/sala-atril-prof.png",
            "caja": [
              0.6025,
              0.6406,
              0.6875,
              0.8737
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1408,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/02/platillo-fondo.webp",
            "prof": "salas/02/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/02/platillo-plato.webp",
            "prof": "salas/02/platillo-plato-prof.png",
            "caja": [
              0.108,
              0.2096,
              0.8906,
              0.9232
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          434,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          -0.02,
          -0.46
        ],
        "mira": [
          690,
          480,
          0.537
        ],
        "fov": 26,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          704,
          420,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.6,
          0.1,
          -2.49
        ],
        "mira": [
          888,
          550,
          0.489
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Friso",
        "escena": "sala",
        "pos": [
          0.07,
          0,
          -0.21
        ],
        "mira": [
          963.1999999999999,
          330,
          0.435
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El Estandarte de Ur cuenta el banquete en registros: el rey arriba, los sirvientes abajo. La obra ordena sus alimentos igual."
      },
      {
        "id": "detalle2",
        "nombre": "Zigurat",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -0.22
        ],
        "mira": [
          690,
          545.28,
          0.4
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El templo escalonado de Mesopotamia: la obra se apoya en niveles, como la jerarquía del banquete."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -2.1
        ],
        "mira": [
          689,
          292,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 3, Egipto."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          460,
          0.537
        ],
        "etiqueta": "Registro de Ur",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          888,
          590,
          0.489
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          1120,
          330,
          0.435
        ],
        "etiqueta": "Friso del Estandarte de Ur",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          690,
          600,
          0.4
        ],
        "etiqueta": "Pedestal en forma de zigurat",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          689,
          292,
          0.3
        ],
        "etiqueta": "Sala 3 · Egipto",
        "accion": "sala",
        "sala": 3
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.522
      ],
      [
        1080,
        615,
        0.42
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        605,
        525,
        0.537
      ],
      "der": [
        775,
        525,
        0.537
      ]
    },
    "elementos": [
      {
        "en": [
          600,
          330,
          0.831
        ],
        "texto": "Guiso reducido de cordero con comino",
        "lado": "izq",
        "palabra": "cordero"
      },
      {
        "en": [
          712,
          350,
          0.804
        ],
        "texto": "Dátiles confitados",
        "lado": "der",
        "palabra": "dátiles"
      },
      {
        "en": [
          870,
          400,
          0.816
        ],
        "texto": "Cebada inflada",
        "lado": "der",
        "palabra": "cebada"
      },
      {
        "en": [
          455,
          470,
          0.835
        ],
        "texto": "Reducción del guiso",
        "lado": "izq",
        "palabra": "guiso"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El cordero, en la banda central"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Simétrico respecto al eje horizontal"
      },
      {
        "titulo": "Ritmo",
        "texto": "Regular, en franjas como un friso"
      },
      {
        "titulo": "Altura",
        "texto": "Un escalonamiento final que evoca el zigurat"
      },
      {
        "titulo": "Paleta",
        "texto": "Marrón de barro, dorado y azul lapislázuli"
      }
    ],
    "guia": [
      {
        "frase": "Estás en la tierra",
        "vista": "sala"
      },
      {
        "frase": "La obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira la placa",
        "vista": "obra"
      },
      {
        "frase": "Lee la obra",
        "vista": "platillo"
      },
      {
        "frase": "Ahora levanta la vista",
        "vista": "detalle"
      },
      {
        "frase": "Y fíjate en el pedestal",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 3,
    "slug": "egipto",
    "acto": "Acto I · La superficie",
    "nombre": "Egipto",
    "periodo": "c. 3100 – 30 a. C.",
    "lema": "Geometría sagrada, jerarquía y opulencia del Nilo",
    "obra": "Ofrenda para la eternidad",
    "analisis": "La obra es una torre simétrica levantada sobre un eje vertical. El punto focal es el remate dorado, que conduce la mirada de abajo arriba. El equilibrio es axial y perfecto: cada lado repite al otro. El ritmo lo marcan capas alternas de pan, pato e higo, con alturas regulares. Es la obra más alta del primer acto. Las texturas combinan lo crujiente del pan con lo brillante del confitado y lo translúcido del gel. La paleta sigue el código egipcio: azul del Nilo en el soporte, verde de la renovación y oro de lo divino.",
    "contexto": "Para los egipcios, el orden cósmico, llamado maat, se garantizaba también en la mesa. El pan y la cerveza eran la base de la dieta de todos, del campesino al faraón, y la fórmula de ofrenda grabada en las tumbas pedía para el difunto «mil panes, mil jarras de cerveza, mil bueyes y mil aves». Las tumbas recibían ofrendas reales y pintadas para alimentar al difunto en la vida eterna. En pinturas como las de la tumba de Najt, en Tebas, los alimentos se apilan con simetría sobre mesas de ofrenda de piedra y se ordenan en registros. Ese apilamiento es el primer antecedente de la arquitectura de alimentos. Las mismas pinturas muestran banquetes en los que los invitados se sientan según su rango, los sirvientes ofrecen flores de loto y se come con las manos, sin cubiertos individuales. La vajilla de lujo era de alabastro, metal y fayenza. La obra se presenta sobre cerámica azul que imita la fayenza, material vidriado asociado al Nilo y a la regeneración. Su vista frontal responde al protocolo de la época: la ofrenda se disponía para ser contemplada por dioses y difuntos, no sólo para comerse. La reinterpretación conserva esa lógica de altar: levanta el pan, el pato y el higo en capas simétricas y corona la torre con polvo de oro comestible, el color que los egipcios asociaban con la piel de los dioses.",
    "ingredientes": [
      "Pan de espelta",
      "Pato confitado",
      "Higos frescos",
      "Uvas",
      "Gel de flor de loto",
      "Miel de dátil",
      "Polvo de oro comestible"
    ],
    "guion": "Estás frente a un altar. En Egipto, la comida no era sólo para los vivos: alimentaba la eternidad. Esta obra se llama Ofrenda para la eternidad, y reinterpreta las mesas de ofrendas que se dejaban en las tumbas para alimentar al difunto en el más allá. Lleva pan de espelta, pato confitado, higos, uvas, gel de flor de loto, miel de dátil y polvo de oro. Mira la obra de frente, como se miraban aquellas ofrendas. Empieza por la base ancha de pan y sube despacio: cada capa repite la anterior, en simetría perfecta, hasta el remate dorado. El oro era la piel de los dioses. Ahora mira los muros. Esos relieves de jeroglíficos son listas de ofrendas: pan, aves, frutas y cerveza, escritas en piedra para que nunca faltaran. Detrás del altar se abre la puerta falsa, el paso por donde, según los egipcios, el espíritu del difunto salía a recibir su alimento. En esta sala el montaje se levanta por primera vez: el alimento se construye hacia arriba, con un orden que es sagrado.",
    "audio": "salas/03/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/03/platillo.webp",
        "pie": "Ofrenda para la eternidad. Imagen generada con Gemini."
      },
      {
        "src": "salas/03/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "China antigua",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/03/sala-fondo.webp",
            "prof": "salas/03/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/03/sala-pedestal.webp",
            "prof": "salas/03/sala-pedestal-prof.png",
            "caja": [
              0.4139,
              0.4284,
              0.5865,
              0.8001
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/03/sala-atril.webp",
            "prof": "salas/03/sala-atril-prof.png",
            "caja": [
              0.6715,
              0.5521,
              0.7515,
              0.8086
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/03/platillo-fondo.webp",
            "prof": "salas/03/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/03/platillo-plato.webp",
            "prof": "salas/03/platillo-plato-prof.png",
            "caja": [
              0.0683,
              0.2201,
              0.936,
              0.8958
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          362,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.05,
          -0.67
        ],
        "mira": [
          690,
          355,
          0.352
        ],
        "fov": 26,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          385,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          1.23,
          0.1,
          -3.47
        ],
        "mira": [
          979,
          492,
          0.336
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Relieves",
        "escena": "sala",
        "pos": [
          0.03,
          0,
          -0.1
        ],
        "mira": [
          963.1999999999999,
          300,
          0.992
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Listas de pan, aves, frutas y cerveza talladas en piedra para que al difunto nunca le faltara alimento."
      },
      {
        "id": "detalle2",
        "nombre": "Puerta falsa",
        "escena": "sala",
        "pos": [
          0.05,
          0,
          -0.14
        ],
        "mira": [
          963.1999999999999,
          230,
          0.663
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Por esta puerta, según los egipcios, el espíritu del difunto salía a recibir sus ofrendas."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -2.1
        ],
        "mira": [
          688,
          220,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 4, China antigua."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          335,
          0.352
        ],
        "etiqueta": "Ofrenda para la eternidad",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          979,
          532,
          0.336
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          1180,
          300,
          0.992
        ],
        "etiqueta": "Relieves de ofrendas",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          1030,
          230,
          0.663
        ],
        "etiqueta": "Puerta falsa",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          688,
          220,
          0.3
        ],
        "etiqueta": "Sala 4 · China antigua",
        "accion": "sala",
        "sala": 4
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.969
      ],
      [
        1080,
        615,
        0.773
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        621,
        400,
        0.352
      ],
      "der": [
        760,
        400,
        0.352
      ]
    },
    "elementos": [
      {
        "en": [
          712,
          215,
          0.769
        ],
        "texto": "Higos frescos",
        "lado": "der",
        "palabra": "higos"
      },
      {
        "en": [
          600,
          300,
          0.788
        ],
        "texto": "Pan de espelta",
        "lado": "izq",
        "palabra": "pan de espelta|base ancha de pan"
      },
      {
        "en": [
          655,
          360,
          0.847
        ],
        "texto": "Pato confitado",
        "lado": "izq",
        "palabra": "pato confitado"
      },
      {
        "en": [
          625,
          465,
          0.855
        ],
        "texto": "Miel de dátil",
        "lado": "izq",
        "palabra": "miel de dátil"
      },
      {
        "en": [
          895,
          480,
          0.824
        ],
        "texto": "Gel de flor de loto",
        "lado": "der",
        "palabra": "flor de loto"
      },
      {
        "en": [
          800,
          525,
          0.878
        ],
        "texto": "Polvo de oro comestible",
        "lado": "der",
        "palabra": "polvo de oro|remate dorado"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El remate dorado, en lo alto de la torre"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Axial y perfecto: cada lado repite al otro"
      },
      {
        "titulo": "Ritmo",
        "texto": "Capas alternas de pan, pato e higo"
      },
      {
        "titulo": "Altura",
        "texto": "La obra más alta del primer acto"
      },
      {
        "titulo": "Paleta",
        "texto": "Azul del Nilo, verde de renovación y oro"
      }
    ],
    "guia": [
      {
        "frase": "Estás frente a un altar",
        "vista": "sala"
      },
      {
        "frase": "Esta obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira la obra de frente",
        "vista": "obra"
      },
      {
        "frase": "Empieza por la base",
        "vista": "platillo"
      },
      {
        "frase": "Ahora mira los muros",
        "vista": "detalle"
      },
      {
        "frase": "Detrás del altar",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 4,
    "slug": "china",
    "acto": "Acto I · La superficie",
    "nombre": "China antigua",
    "periodo": "Dinastías Shang, Zhou y Han",
    "lema": "Equilibrio, fluidez, jade y vapor",
    "obra": "Cinco sabores bajo la niebla",
    "analisis": "El punto focal son los dumplings, agrupados al centro del plato de laca negra. Alrededor, un anillo de perlas de cinco colores y hojas de jade marca un ritmo circular y continuo. El equilibrio es radial y estable, y el borde negro del plato funciona como espacio vacío que enmarca la composición. La altura es baja y uniforme. Las texturas oponen lo translúcido de la masa al brillo de las perlas y la superficie mate de las hojas. La paleta equilibra verde jade, blanco, rojo y negro de laca.",
    "contexto": "En la China de las dinastías Shang, Zhou y Han, comer era una práctica de armonía. El yin y el yang y los cinco elementos se traducían en cinco sabores que debían equilibrarse, y la comida se dividía en dos mitades: el cereal, base de todo, y los platos que lo acompañaban. Las Analectas cuentan que Confucio no comía lo que no estaba bien cortado ni lo que no tenía su salsa adecuada: el bocado preciso expresaba orden moral. Los textos rituales de los Zhou fijaban incluso cuántos calderos ding correspondían a cada rango, de modo que la mesa hacía visible la jerarquía. El uso de palillos obligaba a cortar en la cocina y no en la mesa, y la cocción al vapor, conocida desde el Neolítico en vasijas de barro superpuestas, conservaba la forma y el color de los alimentos. Los bronces rituales, las vaporeras y las lacas de la era Han eran los soportes de prestigio. En la tumba de Mawangdui aparecieron bandejas y copas de laca con inscripciones que desean al señor buen provecho, junto con un inventario de decenas de platillos. Por eso la obra se sirve en un plato de laca negra, en un pabellón donde el vapor flota en el ambiente como parte de la escena. La reinterpretación lleva esa armonía al presente con perlas de esferificación que representan los cinco sabores y con un vacío generoso en el plato, que funciona como silencio.",
    "ingredientes": [
      "Dumplings translúcidos de camarón y cebollín",
      "Caldo clarificado de jengibre",
      "Perlas de esferificación en cinco sabores",
      "Láminas de pepino en forma de hoja de jade",
      "Té matcha"
    ],
    "guion": "Respira. Imagina el aroma del vapor que flota en este pabellón. Lo que tienes delante se llama Cinco sabores bajo la niebla, una reinterpretación de los bocados al vapor de la China antigua y de su idea de armonía: los cinco sabores en equilibrio. Son dumplings translúcidos de camarón, un caldo claro de jengibre, un anillo de perlas de sabor y hojas verdes de pepino. Mira cómo los dumplings se reúnen al centro del plato de laca negra, y cómo el borde oscuro los enmarca como un vacío que también compone. Sigue el anillo de perlas: cada color es un sabor, dulce, ácido, amargo, picante y salado. Entre ellas, las hojas verdes evocan el jade. Gira hacia los biombos. En la pintura de paisaje china, buena parte del papel se deja en blanco: la niebla y el vacío son parte del cuadro, igual que el borde negro del plato. Al fondo, la puerta de luna enmarca el paso con un círculo perfecto, símbolo de plenitud. En esta sala el montaje aprende el equilibrio de los opuestos y el valor del espacio vacío.",
    "audio": "salas/04/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/04/platillo.webp",
        "pie": "Cinco sabores bajo la niebla. Imagen generada con Gemini."
      },
      {
        "src": "salas/04/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Los hebreos",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/04/sala-fondo.webp",
            "prof": "salas/04/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/04/sala-pedestal.webp",
            "prof": "salas/04/sala-pedestal-prof.png",
            "caja": [
              0.3259,
              0.3984,
              0.6751,
              0.9206
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/04/sala-atril.webp",
            "prof": "salas/04/sala-atril-prof.png",
            "caja": [
              0.6751,
              0.4635,
              0.8038,
              0.9128
            ],
            "malla": [
              40,
              80
            ]
          }
        ],
        "humo": [
          690,
          425,
          0.869
        ]
      },
      "platillo": {
        "ancho": 1408,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/04/platillo-fondo.webp",
            "prof": "salas/04/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/04/platillo-plato.webp",
            "prof": "salas/04/platillo-plato-prof.png",
            "caja": [
              0.0398,
              0.263,
              0.9858,
              0.9609
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          329,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.04,
          -0.29
        ],
        "mira": [
          690,
          400,
          0.869
        ],
        "fov": 35,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          704,
          420,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.61,
          0.1,
          -1.52
        ],
        "mira": [
          1018,
          505,
          0.835
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Biombos",
        "escena": "sala",
        "pos": [
          -0.08,
          0,
          -0.25
        ],
        "mira": [
          412.8,
          430,
          0.353
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "La pintura de paisaje deja grandes zonas sin pintar: el vacío también compone, igual que el borde negro del plato."
      },
      {
        "id": "detalle2",
        "nombre": "Puerta de luna",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -0.61
        ],
        "mira": [
          690,
          330,
          0.114
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El círculo perfecto del paso simboliza plenitud y armonía."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.01,
          0,
          -2.1
        ],
        "mira": [
          690,
          195,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 5, Los hebreos."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          380,
          0.869
        ],
        "etiqueta": "Cinco sabores bajo la niebla",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          1018,
          545,
          0.835
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          300,
          430,
          0.353
        ],
        "etiqueta": "Biombos de tinta",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          690,
          330,
          0.114
        ],
        "etiqueta": "Puerta de luna",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          690,
          195,
          0.3
        ],
        "etiqueta": "Sala 5 · Los hebreos",
        "accion": "sala",
        "sala": 5
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.698
      ],
      [
        1080,
        615,
        0.698
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        500,
        445,
        0.869
      ],
      "der": [
        882,
        445,
        0.869
      ]
    },
    "elementos": [
      {
        "en": [
          690,
          385,
          0.859
        ],
        "texto": "Dumplings de camarón y cebollín",
        "lado": "izq",
        "palabra": "dumplings"
      },
      {
        "en": [
          422,
          425,
          0.808
        ],
        "texto": "Perlas de cinco sabores",
        "lado": "izq",
        "palabra": "perlas"
      },
      {
        "en": [
          1050,
          415,
          0.812
        ],
        "texto": "Hojas de jade de pepino",
        "lado": "der",
        "palabra": "hojas verdes"
      },
      {
        "en": [
          930,
          565,
          0.851
        ],
        "texto": "Caldo clarificado de jengibre",
        "lado": "der",
        "palabra": "caldo claro"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "Los dumplings, reunidos al centro"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Radial y estable, enmarcado por el vacío"
      },
      {
        "titulo": "Ritmo",
        "texto": "Circular: perlas y hojas de jade"
      },
      {
        "titulo": "Altura",
        "texto": "Baja y uniforme"
      },
      {
        "titulo": "Paleta",
        "texto": "Verde jade, blanco, rojo y laca negra"
      }
    ],
    "guia": [
      {
        "frase": "Respira",
        "vista": "sala"
      },
      {
        "frase": "Lo que tienes delante",
        "vista": "platillo"
      },
      {
        "frase": "Gira hacia los biombos",
        "vista": "detalle"
      },
      {
        "frase": "Al fondo, la puerta de luna",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 5,
    "slug": "hebreos",
    "acto": "Acto II · El símbolo",
    "nombre": "Los hebreos",
    "periodo": "c. 1200 a. C. – 70 d. C.",
    "lema": "Sobriedad, pan sin levadura y simbolismo",
    "obra": "Mesa de la memoria",
    "analisis": "La obra es plana y concéntrica. La matzá circular ocupa el centro de una amplia losa de piedra y funciona como plato dentro del plato. Sobre ella, la reducción de cordero traza una espiral que conduce la mirada hacia el punto focal: la quenelle de jaroset junto a la esfera verde de rábano picante. El equilibrio es sereno y centrado. El ritmo lo marcan los anillos de la espiral. La altura es mínima: su valor está en el significado. Las texturas van de lo quebradizo a lo untuoso, y la paleta se limita a blancos de piedra, marrones y verde.",
    "contexto": "La mesa hebrea estaba regulada por la ley divina. Las normas de kashrut, en Levítico 11 y Deuteronomio 14, separaban lo puro de lo impuro, y comer era un acto de obediencia y memoria. La dieta cotidiana se apoyaba en las siete especies que el Deuteronomio atribuye a la tierra prometida: trigo, cebada, vid, higo, granada, olivo y miel, que muchos estudiosos entienden como miel de dátil. Se comía alrededor de una fuente común, mojando el pan, y cada comida empezaba con una bendición. La Pascua, descrita en Éxodo 12, fijó una comida narrativa: el pan sin levadura recuerda la salida apresurada de Egipto, y las hierbas amargas, la esclavitud. Siglos después, la tradición rabínica codificó el plato del séder con lugares fijos para cada alimento, y tras la destrucción del Templo la mesa familiar pasó a entenderse como un pequeño altar. La obra se sirve sobre piedra caliza porque, en el periodo del Segundo Templo, las vasijas de piedra se consideraban inmunes a la impureza ritual: un soporte elegido por su valor simbólico. Por eso el montaje es sobrio, plano y sin metales: el valor no está en el lujo sino en el significado de cada elemento. La reinterpretación deconstruye el séder en piezas precisas, como la lámina crujiente de matzá, el jaroset en quenelle y el rábano picante en gel, y conserva el orden que convierte la comida en relato.",
    "ingredientes": [
      "Lámina crujiente de matzá",
      "Rabanito picante en gel",
      "Jaroset de manzana, dátil y nuez en quenelle",
      "Cordero en reducción de vino tinto",
      "Hierbas amargas"
    ],
    "guion": "En esta sala, la belleza no está en el adorno. Está en el significado. La obra se llama Mesa de la memoria, y reinterpreta el plato de la cena de Pascua judía, donde cada alimento recuerda la salida de Egipto. Tiene matzá, cordero en reducción de vino, jaroset de manzana y dátil, rábano picante y hierbas amargas. Mira la gran losa de piedra caliza: casi toda vacía. Se elegía la piedra porque no transmitía impureza ritual. En el centro está la matzá, pan sin levadura, porque la huida no dio tiempo a que la masa creciera. Sobre ella, la reducción de cordero dibuja una espiral. Ahí está el jaroset, que recuerda el barro de los ladrillos, y a su lado el rábano, que evoca las hierbas amargas de la esclavitud. Observa los nichos de los muros: están vacíos a propósito. En esta tradición no se pintaban imágenes; la memoria se guardaba en la palabra y en la mesa. Y mira la luz: cae desde arriba sobre la losa, como en una casa de piedra con una sola ventana. Nada sobra. Aquí el montaje se vuelve narración.",
    "audio": "salas/05/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/05/platillo.webp",
        "pie": "Mesa de la memoria. Imagen generada con Gemini."
      },
      {
        "src": "salas/05/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Persia",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/05/sala-fondo.webp",
            "prof": "salas/05/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/05/sala-pedestal.webp",
            "prof": "salas/05/sala-pedestal-prof.png",
            "caja": [
              0.3659,
              0.5931,
              0.6344,
              0.8789
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/05/sala-atril.webp",
            "prof": "salas/05/sala-atril-prof.png",
            "caja": [
              0.6265,
              0.5326,
              0.7035,
              0.724
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/05/platillo-fondo.webp",
            "prof": "salas/05/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          410,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          -0.0,
          -0.46
        ],
        "mira": [
          690,
          455,
          0.537
        ],
        "fov": 26,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          395,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          1.01,
          0.1,
          -3.67
        ],
        "mira": [
          915,
          449,
          0.314
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Nichos",
        "escena": "sala",
        "pos": [
          -0.09,
          0,
          -0.26
        ],
        "mira": [
          412.8,
          330,
          0.341
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Muros sin imágenes: la memoria se guarda en la palabra y en la mesa."
      },
      {
        "id": "detalle2",
        "nombre": "Luz",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -0.28
        ],
        "mira": [
          690,
          222.71999999999997,
          0.306
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Una sola fuente de luz cae sobre la losa, como en una casa de piedra con una ventana."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          -0.55,
          0,
          -2.1
        ],
        "mira": [
          473,
          345,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 6, Persia."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          435,
          0.537
        ],
        "etiqueta": "Mesa de la memoria",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          915,
          489,
          0.314
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          250,
          330,
          0.341
        ],
        "etiqueta": "Nichos vacíos",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          690,
          120,
          0.306
        ],
        "etiqueta": "Luz cenital",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          473,
          345,
          0.3
        ],
        "etiqueta": "Sala 6 · Persia",
        "accion": "sala",
        "sala": 6
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.435
      ],
      [
        1080,
        615,
        0.435
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        555,
        500,
        0.537
      ],
      "der": [
        826,
        500,
        0.537
      ]
    },
    "elementos": [
      {
        "en": [
          560,
          525,
          0.78
        ],
        "texto": "Lámina crujiente de matzá",
        "lado": "izq",
        "palabra": "matzá"
      },
      {
        "en": [
          645,
          330,
          0.824
        ],
        "texto": "Jaroset de manzana, dátil y nuez",
        "lado": "izq",
        "palabra": "jaroset"
      },
      {
        "en": [
          752,
          378,
          0.827
        ],
        "texto": "Rabanito picante en gel",
        "lado": "der",
        "palabra": "rábano"
      },
      {
        "en": [
          820,
          292,
          0.78
        ],
        "texto": "Cordero en reducción de vino tinto",
        "lado": "der",
        "palabra": "cordero"
      },
      {
        "en": [
          535,
          235,
          0.776
        ],
        "texto": "Hierbas amargas",
        "lado": "izq",
        "palabra": "hierbas amargas"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El jaroset junto a la esfera de rábano"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Sereno, concéntrico y centrado"
      },
      {
        "titulo": "Ritmo",
        "texto": "Los anillos de la espiral de cordero"
      },
      {
        "titulo": "Altura",
        "texto": "Mínima: su valor es el significado"
      },
      {
        "titulo": "Paleta",
        "texto": "Blanco de piedra, marrones y verde"
      }
    ],
    "guia": [
      {
        "frase": "En esta sala, la belleza",
        "vista": "sala"
      },
      {
        "frase": "La obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira la gran losa",
        "vista": "obra"
      },
      {
        "frase": "En el centro está",
        "vista": "platillo"
      },
      {
        "frase": "Observa los nichos",
        "vista": "detalle"
      },
      {
        "frase": "Y mira la luz",
        "vista": "detalle2"
      },
      {
        "frase": "Nada sobra",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 6,
    "slug": "persia",
    "acto": "Acto II · El símbolo",
    "nombre": "Persia",
    "periodo": "Imperios aqueménida y sasánida",
    "lema": "Lujo imperial, color vibrante y metales",
    "obra": "Jardín del rey de reyes",
    "analisis": "El punto focal es la cúpula de arroz al azafrán, alta y dorada, al centro de la bandeja de plata y coronada con pétalos de rosa. A su alrededor, cordero especiado, granada, pistacho y espuma de agua de rosas se repiten en un anillo continuo, unidos por jarabe de azafrán. El equilibrio es radial y simétrico. El ritmo es repetido, como un mosaico que gira alrededor del centro. La altura de la cúpula domina la base plana. Las texturas contrastan el grano suelto con la espuma y la carne. La paleta es saturada y preciosa, potenciada por el reflejo del metal.",
    "contexto": "En los imperios aqueménida y sasánida, el banquete era una manifestación del poder del rey de reyes. Autores griegos como Heródoto y Ateneo describieron con asombro la magnitud de esas mesas: según Ateneo, que cita a historiadores anteriores, la cena del rey alimentaba cada día a unas quince mil personas. El soberano solía comer apartado, detrás de una cortina que le permitía ver sin ser visto, y solo unos pocos invitados compartían después la bebida con él. Las tablillas de Persépolis registran con detalle las raciones de cebada, vino y carne que el palacio entregaba a trabajadores y funcionarios. La palabra persa pairidaeza, jardín cercado, dio origen a «paraíso», y el jardín chahar bagh dividía el espacio en cuatro partes con agua al centro. La vajilla de oro y plata, con ritones en forma de animal y platos repujados con escenas de caza, era emblema de prestigio, y los griegos que tomaron el campamento persa tras la batalla de Platea se asombraron de su riqueza. Por eso la obra se presenta sobre una bandeja de plata. Algunos ingredientes, como el arroz al azafrán, se documentan mejor en la cocina persa posterior, que heredó esta tradición. La reinterpretación convierte el jardín en un anillo de color alrededor de una cúpula dorada, para que el comensal sienta el mismo deslumbramiento que buscaba la corte.",
    "ingredientes": [
      "Arroz al azafrán moldeado en cúpula",
      "Perlas de granada",
      "Polvo de pistacho",
      "Espuma de agua de rosas",
      "Cordero especiado",
      "Pétalos de rosa cristalizados"
    ],
    "guion": "Bienvenido al paraíso. La palabra viene del persa y significa jardín cercado. Esta obra se llama Jardín del rey de reyes, y reinterpreta los banquetes de la corte persa, donde el arroz con azafrán, la granada y el agua de rosas eran signos de riqueza. Lleva una cúpula de arroz al azafrán, granada, pistacho, espuma de agua de rosas, cordero especiado y pétalos cristalizados. Mira la bandeja de plata: refleja la luz y multiplica cada color. En el centro se levanta la cúpula de arroz, dorada como el poder del rey, coronada con pétalos de rosa. A su alrededor, un anillo de colores se repite: rojo de granada, verde de pistacho, blanco de agua de rosas y el marrón del cordero especiado. Ahora baja la mirada. La obra flota sobre un jardín dividido en cuatro por canales de agua, con una fuente en el centro: el modelo del paraíso persa. Y levanta la vista: los azulejos repiten un motivo alrededor de un centro, el mismo ritmo que sigue el anillo de la obra. En esta sala el montaje descubre el lujo como lenguaje: el color se elige para deslumbrar.",
    "audio": "salas/06/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/06/platillo.webp",
        "pie": "Jardín del rey de reyes. Imagen generada con Gemini."
      },
      {
        "src": "salas/06/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Grecia clásica",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/06/sala-fondo.webp",
            "prof": "salas/06/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/06/sala-pedestal.webp",
            "prof": "salas/06/sala-pedestal-prof.png",
            "caja": [
              0.3238,
              0.6009,
              0.6751,
              0.9076
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/06/sala-atril.webp",
            "prof": "salas/06/sala-atril-prof.png",
            "caja": [
              0.6715,
              0.5846,
              0.7565,
              0.7995
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1408,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/06/platillo-fondo.webp",
            "prof": "salas/06/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/06/platillo-plato.webp",
            "prof": "salas/06/platillo-plato-prof.png",
            "caja": [
              0.0,
              0.0508,
              1.0,
              1.0
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          439,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.01,
          -0.3
        ],
        "mira": [
          700,
          480,
          0.851
        ],
        "fov": 34,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          704,
          385,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.73,
          0.1,
          -2.04
        ],
        "mira": [
          982,
          499,
          0.607
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Jardín",
        "escena": "sala",
        "pos": [
          -0.01,
          0,
          -0.11
        ],
        "mira": [
          650,
          545.28,
          0.839
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El jardín persa se divide en cuatro por canales de agua, con una fuente al centro: el modelo del paraíso."
      },
      {
        "id": "detalle2",
        "nombre": "Azulejos",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -0.16
        ],
        "mira": [
          690,
          222.71999999999997,
          0.596
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El motivo se repite alrededor de un centro, el mismo ritmo que sigue el anillo de color de la obra."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.02,
          0,
          -2.1
        ],
        "mira": [
          695,
          282,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 7, Grecia clásica."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          700,
          460,
          0.851
        ],
        "etiqueta": "Jardín del rey de reyes",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          982,
          539,
          0.607
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          650,
          690,
          0.839
        ],
        "etiqueta": "Jardín y fuente",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          690,
          110,
          0.596
        ],
        "etiqueta": "Azulejos y mocárabes",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          695,
          282,
          0.3
        ],
        "etiqueta": "Sala 7 · Grecia clásica",
        "accion": "sala",
        "sala": 7
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.647
      ],
      [
        1080,
        615,
        0.643
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        506,
        525,
        0.851
      ],
      "der": [
        878,
        525,
        0.851
      ]
    },
    "elementos": [
      {
        "en": [
          705,
          330,
          0.878
        ],
        "texto": "Arroz al azafrán en cúpula",
        "lado": "der",
        "palabra": "cúpula"
      },
      {
        "en": [
          705,
          200,
          0.796
        ],
        "texto": "Pétalos de rosa cristalizados",
        "lado": "der",
        "palabra": "pétalos"
      },
      {
        "en": [
          600,
          590,
          0.867
        ],
        "texto": "Perlas de granada",
        "lado": "izq",
        "palabra": "granada"
      },
      {
        "en": [
          728,
          665,
          0.898
        ],
        "texto": "Polvo de pistacho",
        "lado": "der",
        "palabra": "pistacho"
      },
      {
        "en": [
          410,
          560,
          0.878
        ],
        "texto": "Espuma de agua de rosas",
        "lado": "izq",
        "palabra": "agua de rosas"
      },
      {
        "en": [
          980,
          505,
          0.855
        ],
        "texto": "Cordero especiado",
        "lado": "der",
        "palabra": "cordero especiado"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "La cúpula de arroz al azafrán"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Radial y simétrico"
      },
      {
        "titulo": "Ritmo",
        "texto": "Repetido, como un mosaico que gira"
      },
      {
        "titulo": "Altura",
        "texto": "La cúpula domina la base plana"
      },
      {
        "titulo": "Paleta",
        "texto": "Saturada, multiplicada por la plata"
      }
    ],
    "guia": [
      {
        "frase": "Bienvenido al paraíso",
        "vista": "sala"
      },
      {
        "frase": "Esta obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira la bandeja",
        "vista": "obra"
      },
      {
        "frase": "En el centro se levanta",
        "vista": "platillo"
      },
      {
        "frase": "Ahora baja la mirada",
        "vista": "detalle"
      },
      {
        "frase": "Y levanta la vista",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 7,
    "slug": "grecia",
    "acto": "Acto II · El símbolo",
    "nombre": "Grecia clásica",
    "periodo": "Siglos V y IV a. C.",
    "lema": "Proporción, frescura y la estética del simposio",
    "obra": "Simposio del mar",
    "analisis": "El punto focal es el gel de vino, en la concavidad central del plato. A su alrededor, las láminas de pescado giran en espiral con tamaño decreciente hacia el centro, una lectura contemporánea de la proporción áurea. El equilibrio es radial, sin dominancia de un lado. El ritmo es fluido y continuo. La altura es moderada, sin excesos. Las texturas alternan lo sedoso del pescado con lo crujiente de la aceituna. La paleta mediterránea combina blanco, verde oliva, morado y el terracota y negro del soporte.",
    "contexto": "En Grecia, el ideal de la medida y la máxima «nada en exceso» guiaban también la mesa. El banquete tenía dos partes: el deipnon, la comida, y el symposion, la bebida compartida con conversación y poesía. Los comensales, casi siempre varones, se reclinaban en klinai frente a mesas individuales bajas, y al terminar de comer las mesas se retiraban para dar paso al vino. Ese vino no se bebía puro: se mezclaba con agua en una gran crátera, y el simposiarca decidía la proporción y el ritmo de las copas. Se bebía en el kílix, una copa ancha y plana cuyo fondo pintado aparecía al vaciarla. La dieta cotidiana era sencilla, hecha de pan o tortas de cebada, aceite de oliva, legumbres, queso, higos y pescado, mientras la carne se reservaba a menudo para los sacrificios. Arquéstrato de Gela defendió el producto fresco y la preparación sencilla, sin salsas que ocultaran el sabor del pescado. La obra se sirve en un plato inspirado en los platos de pescado del sur de Italia del siglo IV a. C., con una concavidad central para la salsa y peces pintados alrededor. La espiral áurea se usa como clave interpretativa moderna, no como dato histórico comprobado. La reinterpretación respeta esa contención: pocos elementos, pescado curado en aceite de oliva, gel de vino como homenaje al symposion y una composición que gira hacia el centro con piezas que disminuyen en proporción.",
    "ingredientes": [
      "Pescado curado en aceite de oliva",
      "Gel de vino tinto",
      "Miel de tomillo",
      "Espuma de queso feta",
      "Aceitunas deshidratadas e higos frescos"
    ],
    "guion": "Aquí la mesa se vuelve conversación. En Grecia, el ideal era la medida: nada en exceso. La obra se llama Simposio del mar, y reinterpreta el pescado de los banquetes griegos, servido en platos pintados especialmente para él. Es pescado curado en aceite de oliva, con gel de vino tinto, miel de tomillo, espuma de queso feta, aceitunas e higos. Mira el plato de cerámica terracota y negra. En el centro, una pequeña concavidad guarda el gel de vino, el punto donde todo converge. Sigue la espiral del pescado, pieza por pieza, cada una un poco más pequeña, hasta llegar al centro. Ahora mira a los lados. Esos lechos son klinai: en el simposio los griegos comían recostados, apoyados en un codo, con una mesa baja al alcance de la mano. Por eso el plato se piensa para verse de cerca, desde un solo comensal. Y observa las columnas: su proporción, calculada con medidas exactas, es la misma idea de orden que guía la espiral. En esta sala el montaje se vuelve íntimo y proporcionado.",
    "audio": "salas/07/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/07/platillo.webp",
        "pie": "Simposio del mar. Imagen generada con Gemini."
      },
      {
        "src": "salas/07/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Roma imperial",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/07/sala-fondo.webp",
            "prof": "salas/07/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/07/sala-pedestal.webp",
            "prof": "salas/07/sala-pedestal-prof.png",
            "caja": [
              0.3354,
              0.5866,
              0.6664,
              1.0
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/07/sala-atril.webp",
            "prof": "salas/07/sala-atril-prof.png",
            "caja": [
              0.6148,
              0.4844,
              0.6911,
              0.7214
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/07/platillo-fondo.webp",
            "prof": "salas/07/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/07/platillo-plato.webp",
            "prof": "salas/07/platillo-plato-prof.png",
            "caja": [
              0.0233,
              0.181,
              0.9797,
              0.9779
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          438,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          -0.0,
          -0.32
        ],
        "mira": [
          690,
          495,
          0.778
        ],
        "fov": 32,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          415,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.89,
          0.1,
          -3.49
        ],
        "mira": [
          898,
          432,
          0.333
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Klinai",
        "escena": "sala",
        "pos": [
          -0.08,
          0,
          -0.24
        ],
        "mira": [
          412.8,
          545.28,
          0.376
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Los griegos comían recostados en estos lechos, con una mesa baja al alcance de la mano."
      },
      {
        "id": "detalle2",
        "nombre": "Columnas",
        "escena": "sala",
        "pos": [
          0.05,
          0,
          -0.14
        ],
        "mira": [
          963.1999999999999,
          260,
          0.647
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Proporciones calculadas con medidas exactas: la misma idea de orden que guía la espiral del plato."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -2.1
        ],
        "mira": [
          688,
          320,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 8, Roma imperial."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          475,
          0.778
        ],
        "etiqueta": "Simposio del mar",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          898,
          472,
          0.333
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          300,
          560,
          0.376
        ],
        "etiqueta": "Klinai, lechos del simposio",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          1300,
          260,
          0.647
        ],
        "etiqueta": "Columnas jónicas",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          688,
          320,
          0.3
        ],
        "etiqueta": "Sala 8 · Roma imperial",
        "accion": "sala",
        "sala": 8
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.486
      ],
      [
        1080,
        615,
        0.482
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        513,
        540,
        0.778
      ],
      "der": [
        868,
        540,
        0.778
      ]
    },
    "elementos": [
      {
        "en": [
          690,
          420,
          0.878
        ],
        "texto": "Pescado curado en aceite de oliva",
        "lado": "der",
        "palabra": "pescado"
      },
      {
        "en": [
          363,
          410,
          0.788
        ],
        "texto": "Gel de vino tinto",
        "lado": "izq",
        "palabra": "gel de vino"
      },
      {
        "en": [
          415,
          322,
          0.788
        ],
        "texto": "Espuma de queso feta",
        "lado": "izq",
        "palabra": "queso"
      },
      {
        "en": [
          240,
          405,
          0.788
        ],
        "texto": "Aceitunas deshidratadas",
        "lado": "der",
        "palabra": "aceituna"
      },
      {
        "en": [
          1078,
          450,
          0.808
        ],
        "texto": "Miel de tomillo",
        "lado": "der",
        "palabra": "miel de tomillo"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El gel de vino, en la concavidad central"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Radial, sin dominancia de un lado"
      },
      {
        "titulo": "Ritmo",
        "texto": "Espiral de pescado de tamaño decreciente"
      },
      {
        "titulo": "Altura",
        "texto": "Moderada, nada en exceso"
      },
      {
        "titulo": "Paleta",
        "texto": "Blanco, oliva, morado, terracota y negro"
      }
    ],
    "guia": [
      {
        "frase": "Aquí la mesa",
        "vista": "sala"
      },
      {
        "frase": "La obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira el plato",
        "vista": "obra"
      },
      {
        "frase": "Sigue la espiral",
        "vista": "platillo"
      },
      {
        "frase": "Ahora mira a los lados",
        "vista": "detalle"
      },
      {
        "frase": "Y observa las columnas",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 8,
    "slug": "roma",
    "acto": "Acto II · El símbolo",
    "nombre": "Roma imperial",
    "periodo": "27 a. C. – 476 d. C.",
    "lema": "Teatralidad, abundancia y montaje de impacto",
    "obra": "Cena de Trimalción",
    "analisis": "El punto focal es el falso huevo de espuma de queso, alto y blanco, al centro de la bandeja, con la yema de garum escurriendo por un costado. A su alrededor, rodajas de ave rellena, falsas frutas y hongos forman un anillo abundante de elementos satélite. El equilibrio es radial y monumental. El ritmo se repite en el anillo y culmina al centro. La altura es la mayor del segundo acto. Las texturas engañan al ojo: el huevo es queso y la fruta puede ser paté. La paleta combina blancos, marrones asados, rojos pompeyanos y el brillo de la plata.",
    "contexto": "En Roma la mesa era escaparate de estatus. La Cena de Trimalción, del Satiricón de Petronio, satiriza al nuevo rico que convierte cada plato en un golpe de efecto, como una liebre con alas o un jabalí del que salen tordos vivos. La comida seguía tres tiempos: gustatio, mensae primae y mensae secundae. Los comensales se reclinaban en el triclinium, con tres lechos en U alrededor de la mesa, y cada puesto tenía un rango: el lugar de honor se reservaba al invitado más importante. Se comía con los dedos y con pequeñas cucharas, mientras un esclavo trinchador cortaba la carne con gestos casi coreográficos, y los invitados podían llevarse en su servilleta parte de lo servido. El recetario atribuido a Apicio muestra una cocina de sabores mezclados en la que el garum, la salsa de pescado fermentado, aparecía en casi todo, junto con la miel, la pimienta y el vino reducido. La plata repujada, como la del tesoro de Boscoreale, y la terra sigillata roja eran los soportes de prestigio. Por eso la obra se sirve en una gran bandeja de plata labrada, al centro de un triclinio, como en una puesta en escena. La reinterpretación recupera el gusto romano por el engaño: un huevo que en realidad es espuma de queso con yema de garum y frutas hechas de paté de hígado, pensadas para sorprender antes de ser probadas.",
    "ingredientes": [
      "Huevo de espuma de queso con yema de garum",
      "Ave rellena en capas",
      "«Fruta» de paté de hígado",
      "Salsa de miel y pimienta",
      "Uvas glaseadas"
    ],
    "guion": "Prepárate para la sorpresa. En Roma, la cena era teatro. Esta obra se llama Cena de Trimalción, y reinterpreta el banquete más famoso de la literatura romana, donde nada era lo que parecía. Tiene un huevo de espuma de queso con yema de garum, ave rellena en capas, frutas que en realidad son paté, salsa de miel y pimienta y uvas glaseadas. Mira el centro de la bandeja de plata: parece un huevo gigante, con la yema escurriendo por un costado. No lo es. La yema lleva garum, la salsa de pescado fermentado que daba sabor a todo el imperio. Alrededor hay rodajas de ave rellena y frutas en abundancia; acércate y duda, porque lo que parece fruta es paté. Ahora mira los muros. Son frescos como los de Pompeya: rojo intenso y escenas pintadas que convertían el comedor en un escenario. Y frente a la obra están los lechos del triclinio, donde los invitados comían recostados mientras los platos desfilaban ante ellos como actores. En esta sala el montaje aprende a impactar: el comensal se vuelve espectador.",
    "audio": "salas/08/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/08/platillo.webp",
        "pie": "Cena de Trimalción. Imagen generada con Gemini."
      },
      {
        "src": "salas/08/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Edad Media",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/08/sala-fondo.webp",
            "prof": "salas/08/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/08/sala-pedestal.webp",
            "prof": "salas/08/sala-pedestal-prof.png",
            "caja": [
              0.319,
              0.5736,
              0.6806,
              0.8164
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/08/sala-atril.webp",
            "prof": "salas/08/sala-atril-prof.png",
            "caja": [
              0.7551,
              0.5039,
              0.851,
              0.9427
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/08/platillo-fondo.webp",
            "prof": "salas/08/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/08/platillo-plato.webp",
            "prof": "salas/08/platillo-plato-prof.png",
            "caja": [
              0.0247,
              0.3112,
              0.9782,
              1.0
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          352,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.03,
          -0.34
        ],
        "mira": [
          688,
          405,
          0.732
        ],
        "fov": 31,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          400,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.7,
          0.1,
          -1.39
        ],
        "mira": [
          1105,
          532,
          0.917
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Frescos",
        "escena": "sala",
        "pos": [
          -0.07,
          0,
          -0.2
        ],
        "mira": [
          412.8,
          250,
          0.443
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Rojo pompeyano y escenas pintadas: el comedor romano era un escenario."
      },
      {
        "id": "detalle2",
        "nombre": "Triclinio",
        "escena": "sala",
        "pos": [
          -0.06,
          0,
          -0.18
        ],
        "mira": [
          412.8,
          520,
          0.502
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Los invitados comían recostados mientras los platos desfilaban ante ellos como actores."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.59,
          0,
          -2.1
        ],
        "mira": [
          918,
          209,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 9, Edad Media."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          688,
          385,
          0.732
        ],
        "etiqueta": "Cena de Trimalción",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          1105,
          572,
          0.917
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          150,
          250,
          0.443
        ],
        "etiqueta": "Frescos pompeyanos",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          290,
          520,
          0.502
        ],
        "etiqueta": "Lechos del triclinio",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          918,
          209,
          0.3
        ],
        "etiqueta": "Sala 9 · Edad Media",
        "accion": "sala",
        "sala": 9
      }
    ],
    "vitrinas": [
      [
        150,
        640,
        0.761
      ],
      [
        1150,
        650,
        0.784
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        511,
        450,
        0.732
      ],
      "der": [
        865,
        450,
        0.732
      ]
    },
    "elementos": [
      {
        "en": [
          685,
          305,
          0.804
        ],
        "texto": "Huevo de espuma de queso",
        "lado": "izq",
        "palabra": "huevo"
      },
      {
        "en": [
          680,
          378,
          0.824
        ],
        "texto": "Yema de garum",
        "lado": "izq",
        "palabra": "yema|garum"
      },
      {
        "en": [
          600,
          540,
          0.835
        ],
        "texto": "Ave rellena en capas",
        "lado": "izq",
        "palabra": "ave rellena"
      },
      {
        "en": [
          885,
          430,
          0.784
        ],
        "texto": "«Fruta» de paté de hígado",
        "lado": "der",
        "palabra": "paté"
      },
      {
        "en": [
          680,
          615,
          0.855
        ],
        "texto": "Salsa de miel y pimienta",
        "lado": "izq",
        "palabra": "miel y pimienta"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El falso huevo de espuma de queso"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Radial y monumental"
      },
      {
        "titulo": "Ritmo",
        "texto": "Un anillo de satélites que culmina al centro"
      },
      {
        "titulo": "Altura",
        "texto": "La mayor del segundo acto"
      },
      {
        "titulo": "Paleta",
        "texto": "Blancos, asados, rojo pompeyano y plata"
      }
    ],
    "guia": [
      {
        "frase": "Prepárate",
        "vista": "sala"
      },
      {
        "frase": "Esta obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Ahora mira los muros",
        "vista": "detalle"
      },
      {
        "frase": "Y frente a la obra",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 9,
    "slug": "edad-media",
    "acto": "Acto III · La construcción",
    "nombre": "Edad Media",
    "periodo": "Siglos V al XV",
    "lema": "Estructuras heráldicas, volumen y banquetes de caza",
    "obra": "Fortaleza del señor",
    "analisis": "El punto focal es la torre de hojaldre, que se eleva sobre el venado como el torreón de un castillo. El equilibrio es simétrico y frontal, como un escudo. El ritmo lo marcan las almenas repetidas y las plumas de tuile, que abren la silueta en abanico. La altura es la mayor del recorrido hasta este punto. Las texturas oponen la costra crujiente a la carne jugosa y al puré sedoso. La paleta es heráldica: amarillo azafrán, verde de hierbas, rojo vino y acentos de oro.",
    "contexto": "En la Edad Media, la mesa reflejaba la sociedad estamental: el lugar asignado indicaba el rango, y sentarse cerca o lejos del salero monumental marcaba la jerarquía. El señor presidía desde una mesa alta, sobre una tarima, y el resto de la sala se ordenaba a partir de él. La caza era privilegio nobiliario y ocupaba el centro del banquete. Los entremets llevaban a la mesa pavos reales y cisnes asados y vestidos de nuevo con sus plumas. Recetarios como Le Viandier y The Forme of Cury documentan el gusto por el color y el dorado: el azafrán teñía las salsas y las especias importadas eran signo de riqueza. Antes de comer se lavaban las manos con agua vertida desde aguamaniles, porque se comía con los dedos, el cuchillo y la cuchara, y era común compartir escudilla y copa entre dos comensales. Trinchar la carne frente a los invitados era un oficio de prestigio. El calendario de la Iglesia imponía además muchos días de abstinencia, en los que la carne se sustituía por pescado. El soporte era el tranchoir, una rebanada gruesa de pan duro que servía de plato y luego se repartía a los pobres. Por eso la obra se levanta sobre pan tostado, un soporte comestible. La reinterpretación construye una torre de hojaldre con forma de almena y plumas de cacao, y traduce la heráldica y el espectáculo del entremets a técnicas de pastelería contemporánea.",
    "ingredientes": [
      "Venado en costra de hierbas",
      "Puré de chirivía al azafrán",
      "Torre de hojaldre en forma de almena",
      "Salsa de vino especiado",
      "Plumas de tuile de cacao",
      "Pan tostado como base"
    ],
    "guion": "Entras al gran salón del señor. Aquí el banquete se construye como una fortaleza. La obra se llama Fortaleza del señor, y reinterpreta los banquetes de los castillos medievales, donde la caza y las torres de masa mostraban el poder del anfitrión. Lleva venado en costra de hierbas, puré de chirivía al azafrán, una torre de hojaldre, salsa de vino especiado y plumas de cacao, todo sobre pan tostado. Mira la base: en la Edad Media, una rebanada de pan duro servía de plato y, al terminar, se daba a los pobres. Sobre ella descansa el venado, porque la caza era privilegio de la nobleza. Sube por la torre de hojaldre hasta las almenas, y mira las plumas de cacao: recuerdan a los pavos reales que se servían vestidos con su plumaje. Ahora levanta la vista hacia los estandartes. Amarillo, verde, rojo y oro: son los colores de los escudos de armas, y también los de la obra. Y fíjate en la mesa larga: el lugar de cada invitado dependía de su rango, y el señor presidía desde la cabecera. En esta sala el montaje se vuelve arquitectura del poder.",
    "audio": "salas/09/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/09/platillo.webp",
        "pie": "Fortaleza del señor. Imagen generada con Gemini."
      },
      {
        "src": "salas/09/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Mesoamérica",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/09/sala-fondo.webp",
            "prof": "salas/09/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/09/sala-pedestal.webp",
            "prof": "salas/09/sala-pedestal-prof.png",
            "caja": [
              0.3477,
              0.5495,
              0.6519,
              0.7904
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/09/sala-atril.webp",
            "prof": "salas/09/sala-atril-prof.png",
            "caja": [
              0.7224,
              0.5586,
              0.8169,
              0.9062
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1408,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/09/platillo-fondo.webp",
            "prof": "salas/09/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/09/platillo-plato.webp",
            "prof": "salas/09/platillo-plato-prof.png",
            "caja": [
              0.0526,
              0.1745,
              0.9524,
              0.9583
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          408,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          -0.0,
          -0.4
        ],
        "mira": [
          688,
          465,
          0.624
        ],
        "fov": 29,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          704,
          410,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.71,
          0.1,
          -1.57
        ],
        "mira": [
          1059,
          535,
          0.803
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Estandartes",
        "escena": "sala",
        "pos": [
          0.04,
          0,
          -0.13
        ],
        "mira": [
          963.1999999999999,
          222.71999999999997,
          0.741
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Amarillo, verde, rojo y oro: los colores de los escudos de armas son los mismos de la obra."
      },
      {
        "id": "detalle2",
        "nombre": "Mesa larga",
        "escena": "sala",
        "pos": [
          0.0,
          0,
          -0.12
        ],
        "mira": [
          690,
          545.28,
          0.808
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El lugar de cada invitado dependía de su rango; el señor presidía desde la cabecera."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          -0.02,
          0,
          -2.1
        ],
        "mira": [
          680,
          240,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 10, Mesoamérica."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          688,
          445,
          0.624
        ],
        "etiqueta": "Fortaleza del señor",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          1059,
          575,
          0.803
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          1270,
          200,
          0.741
        ],
        "etiqueta": "Estandartes heráldicos",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          690,
          690,
          0.808
        ],
        "etiqueta": "La mesa del señor",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          680,
          240,
          0.3
        ],
        "etiqueta": "Sala 10 · Mesoamérica",
        "accion": "sala",
        "sala": 10
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.647
      ],
      [
        1080,
        615,
        0.643
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        530,
        510,
        0.624
      ],
      "der": [
        850,
        510,
        0.624
      ]
    },
    "elementos": [
      {
        "en": [
          545,
          320,
          0.824
        ],
        "texto": "Torre de hojaldre",
        "lado": "izq",
        "palabra": "torre de hojaldre"
      },
      {
        "en": [
          700,
          470,
          0.894
        ],
        "texto": "Venado en costra de hierbas",
        "lado": "izq",
        "palabra": "venado"
      },
      {
        "en": [
          800,
          230,
          0.761
        ],
        "texto": "Plumas de tuile de cacao",
        "lado": "der",
        "palabra": "plumas de cacao"
      },
      {
        "en": [
          362,
          570,
          0.898
        ],
        "texto": "Puré de chirivía al azafrán",
        "lado": "izq",
        "palabra": "chirivía"
      },
      {
        "en": [
          600,
          585,
          0.886
        ],
        "texto": "Salsa de vino especiado",
        "lado": "izq",
        "palabra": "vino especiado"
      },
      {
        "en": [
          1150,
          600,
          0.882
        ],
        "texto": "Pan tostado como base",
        "lado": "izq",
        "palabra": "pan tostado|pan duro"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "La torre de hojaldre, como un torreón"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Simétrico y frontal, como un escudo"
      },
      {
        "titulo": "Ritmo",
        "texto": "Almenas y plumas que se abren en abanico"
      },
      {
        "titulo": "Altura",
        "texto": "La mayor del recorrido hasta aquí"
      },
      {
        "titulo": "Paleta",
        "texto": "Heráldica: azafrán, verde, rojo vino y oro"
      }
    ],
    "guia": [
      {
        "frase": "Entras al gran salón",
        "vista": "sala"
      },
      {
        "frase": "La obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Ahora levanta la vista",
        "vista": "detalle"
      },
      {
        "frase": "Y fíjate en la mesa larga",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 10,
    "slug": "mesoamerica",
    "acto": "Acto III · La construcción",
    "nombre": "Mesoamérica",
    "periodo": "c. 1500 a. C. – 1521 d. C.",
    "lema": "Simbolismo ritual, barro negro, mole y colores de la tierra",
    "obra": "Quincunce del maíz",
    "analisis": "La obra es radial. El punto focal es el disco de tortilla de maíz azul al centro, cruzado por un trazo de mole negro. Dos montículos de espuma de cacao lo acompañan, y ocho flores de calabaza lo rodean en anillo, como rumbos del cosmos. El equilibrio es simétrico. El ritmo lo dan las flores, repetidas a intervalos iguales. La altura es baja. Las texturas pasan de lo terso del mole a lo aireado de la espuma y lo crujiente del chapulín. La paleta reúne el negro del barro, el azul del maíz, el marrón del cacao y el amarillo de la flor.",
    "contexto": "Según el Popol Vuh, los seres humanos fueron hechos de masa de maíz, y comerlo era reafirmar ese origen. La comida era ofrenda y reciprocidad con los dioses, y el cosmos se pensaba en cuatro rumbos y un centro. La milpa reunía maíz, frijol, calabaza y chile, y la nixtamalización, que cuece el maíz con cal, lo volvía más nutritivo y permitía hacer la masa de tortillas y tamales. El cacao era bebida de élite y también moneda, y en el Códice Florentino Bernardino de Sahagún describe la variedad de alimentos que se vendían en el mercado de Tlatelolco. Bernal Díaz del Castillo relata que a Moctezuma se le servían más de trescientos platillos, que comía detrás de un biombo y que el chocolate le llegaba en copas de oro. El chocolate se vertía desde lo alto para lograr espuma. Comal, metate, jícaras y cajetes de barro eran los soportes, y la tortilla funcionaba como plato y cuchara. En las fiestas del calendario ritual, ciertos alimentos se preparaban para los dioses y se compartían después con la comunidad. La obra se sirve sobre barro negro de Oaxaca, tradición alfarera cuyo brillo característico se consolidó en el siglo XX, y el mole se usa como símbolo de continuidad. La reinterpretación ordena la tortilla, el mole, la espuma de cacao y las flores de calabaza en un quincunce, para que el plato mismo dibuje el mapa del cosmos.",
    "ingredientes": [
      "Tortilla fina de maíz azul nixtamalizado",
      "Mole negro",
      "Espuma de cacao",
      "Flor de calabaza",
      "Polvo de chapulín",
      "Salsa de achiote"
    ],
    "guion": "Estás frente a un cosmos. Esta obra se llama Quincunce del maíz, y reinterpreta las ofrendas de Mesoamérica, donde el maíz, el cacao y el mole eran alimento y también rito. Lleva tortilla de maíz azul, mole negro, espuma de cacao, flores de calabaza, chapulín y achiote. Mira el centro: un disco de tortilla de maíz azul. Según el Popol Vuh, los primeros seres humanos fueron hechos de masa de maíz. Sobre ella corre un trazo de mole negro, y alrededor, el anillo de flores de calabaza irradia como los rumbos del mundo. La espuma de cacao era lo más valioso de la bebida. Ahora mira los muros tallados. En Mesoamérica el mundo tenía cuatro rumbos y un centro, y así se ordenaban los altares; la obra sigue ese mismo orden. Y bajo el altar, el petate de palma: sobre él se sentaba, se comía y se ofrendaba. Observa el barro negro que sostiene la obra y el humo de copal. En esta sala aparece una idea única: el soporte también se come.",
    "audio": "salas/10/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/10/platillo.webp",
        "pie": "Quincunce del maíz. Imagen generada con Gemini."
      },
      {
        "src": "salas/10/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Renacimiento",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/10/sala-fondo.webp",
            "prof": "salas/10/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/10/sala-pedestal.webp",
            "prof": "salas/10/sala-pedestal-prof.png",
            "caja": [
              0.2555,
              0.4896,
              0.7355,
              0.8789
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/10/sala-atril.webp",
            "prof": "salas/10/sala-atril-prof.png",
            "caja": [
              0.7115,
              0.5911,
              0.8023,
              0.8477
            ],
            "malla": [
              40,
              80
            ]
          }
        ],
        "humo": [
          650,
          330,
          0.674
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/10/platillo-fondo.webp",
            "prof": "salas/10/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/10/platillo-plato.webp",
            "prof": "salas/10/platillo-plato-prof.png",
            "caja": [
              0.1156,
              0.3242,
              0.9019,
              0.9453
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          368,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.05,
          -0.37
        ],
        "mira": [
          690,
          370,
          0.674
        ],
        "fov": 31,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          425,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          0.88,
          0.1,
          -2.06
        ],
        "mira": [
          1042,
          522,
          0.602
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Relieves",
        "escena": "sala",
        "pos": [
          -0.07,
          0,
          -0.21
        ],
        "mira": [
          412.8,
          300,
          0.424
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Cuatro rumbos y un centro: el orden de los altares y glifos que sigue el quincunce."
      },
      {
        "id": "detalle2",
        "nombre": "Petate",
        "escena": "sala",
        "pos": [
          -0.05,
          0,
          -0.15
        ],
        "mira": [
          412.8,
          545.28,
          0.612
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Sobre el petate se sentaba, se comía y se ofrendaba."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.78,
          0,
          -2.1
        ],
        "mira": [
          992,
          302,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 11, Renacimiento."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          350,
          0.674
        ],
        "etiqueta": "Quincunce del maíz",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          1042,
          562,
          0.602
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          150,
          300,
          0.424
        ],
        "etiqueta": "Muros tallados",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          330,
          640,
          0.612
        ],
        "etiqueta": "Petate de palma",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          992,
          302,
          0.3
        ],
        "etiqueta": "Sala 11 · Renacimiento",
        "accion": "sala",
        "sala": 11
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.553
      ],
      [
        1080,
        615,
        0.553
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        513,
        415,
        0.674
      ],
      "der": [
        867,
        415,
        0.674
      ]
    },
    "elementos": [
      {
        "en": [
          520,
          500,
          0.843
        ],
        "texto": "Tortilla de maíz azul",
        "lado": "izq",
        "palabra": "tortilla de maíz azul"
      },
      {
        "en": [
          690,
          410,
          0.843
        ],
        "texto": "Mole negro",
        "lado": "der",
        "palabra": "mole negro"
      },
      {
        "en": [
          820,
          470,
          0.859
        ],
        "texto": "Espuma de cacao",
        "lado": "der",
        "palabra": "espuma de cacao"
      },
      {
        "en": [
          692,
          585,
          0.882
        ],
        "texto": "Flor de calabaza",
        "lado": "der",
        "palabra": "flores de calabaza"
      },
      {
        "en": [
          960,
          470,
          0.808
        ],
        "texto": "Polvo de chapulín",
        "lado": "der",
        "palabra": "chapulín"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "El disco de maíz azul cruzado por el mole"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Simétrico, con cuatro rumbos y un centro"
      },
      {
        "titulo": "Ritmo",
        "texto": "Flores de calabaza a intervalos iguales"
      },
      {
        "titulo": "Altura",
        "texto": "Baja"
      },
      {
        "titulo": "Paleta",
        "texto": "Barro negro, maíz azul, cacao y amarillo"
      }
    ],
    "guia": [
      {
        "frase": "Estás frente a un cosmos",
        "vista": "sala"
      },
      {
        "frase": "Esta obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Ahora mira los muros",
        "vista": "detalle"
      },
      {
        "frase": "Y bajo el altar",
        "vista": "detalle2"
      },
      {
        "frase": "Observa el barro negro",
        "vista": "obra"
      },
      {
        "frase": "En esta sala aparece",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 11,
    "slug": "renacimiento",
    "acto": "Acto III · La construcción",
    "nombre": "Renacimiento",
    "periodo": "Siglos XV y XVI",
    "lema": "Bodegón, claroscuro, simetría y perspectiva",
    "obra": "Bodegón comestible",
    "analisis": "La obra se compone como un cuadro. El punto focal es la torre de cardo braseado, coronada por un gajo de higo y uno de durazno, iluminada por una luz lateral única que deja el fondo en penumbra. El equilibrio es piramidal: la pieza alta al centro, el pan a un lado y los cubos de membrillo al otro. El ritmo lo marcan los cubos, ordenados como bloques. La altura sigue la pirámide clásica. Las texturas contrastan el brillo lacado de la fruta con la corteza del pan y las fibras del cardo. La paleta es cálida y profunda: ocres, naranjas, rojo membrillo y fondo negro.",
    "contexto": "El humanismo renacentista hizo del ser humano la medida de todo, y la corte convirtió el banquete en una obra total, con música, teatro y arquitectura efímera. Bartolomeo Platina defendió un placer moderado y saludable en De honesta voluptate, y Bartolomeo Scappi, cocinero del papa Pío V, publicó su Opera en 1570, con ilustraciones de cocinas y utensilios. Los grandes banquetes alternaban servicios de credenza, con platos fríos, ensaladas y frutas, y servicios de cocina, con asados y guisos calientes. Los dirigía el scalco, un mayordomo que diseñaba el menú y el orden de la mesa, mientras el trinchante cortaba la carne en el aire con una destreza que se consideraba un arte. En la mesa se exhibían esculturas de azúcar llamadas trionfi y servilletas plegadas en formas de animales y edificios, y la credenza mostraba la vajilla de mayólica, plata y vidrio de Murano. El tenedor individual se difundió en Italia antes que en el resto de Europa. Hacia 1600, el bodegón de Caravaggio y de Juan Sánchez Cotán fijó un canon visual del alimento: pocas piezas, luz lateral y fondo oscuro. Por eso la obra se presenta sobre mayólica, con fondo oscuro y claroscuro. La reinterpretación compone el cardo, el membrillo, el higo y el durazno como un bodegón comestible, con un solo punto de vista y una pirámide que guía la mirada como en la pintura.",
    "ingredientes": [
      "Cardo braseado",
      "Cubos de membrillo",
      "Gajos de higo y durazno lacados",
      "Pan de masa madre",
      "Hoja de salvia"
    ],
    "guion": "Detente un momento a la distancia, como frente a un cuadro. En el Renacimiento, la mesa se pensaba igual que una pintura. Esta obra se llama Bodegón comestible, y reinterpreta los bodegones de la época y los banquetes de los grandes cocineros italianos, donde la comida se componía para ser admirada. Lleva cardo braseado, cubos de membrillo, higo y durazno lacados, pan de masa madre y salvia. Mira de dónde viene la luz: entra por un solo lado y deja el fondo en sombra, como el claroscuro de los bodegones. Ahora busca el centro. La torre de cardo, coronada por higo y durazno, es el punto más alto; desde ella la composición desciende, con el pan de masa madre a un lado y los cubos de membrillo al otro. Baja la mirada al piso. El damero dibuja líneas que corren hacia un punto de fuga: es la perspectiva, el gran descubrimiento de los pintores de este siglo. Y al fondo, el pórtico con frontón recupera la arquitectura de Grecia y Roma. En esta sala el montaje se vuelve pictórico: el alimento se dispone para ser contemplado.",
    "audio": "salas/11/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/11/platillo.webp",
        "pie": "Bodegón comestible. Imagen generada con Gemini."
      },
      {
        "src": "salas/11/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Edad Moderna",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/11/sala-fondo.webp",
            "prof": "salas/11/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/11/sala-pedestal.webp",
            "prof": "salas/11/sala-pedestal-prof.png",
            "caja": [
              0.3136,
              0.377,
              0.681,
              0.8789
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/11/sala-atril.webp",
            "prof": "salas/11/sala-atril-prof.png",
            "caja": [
              0.6933,
              0.5234,
              0.7878,
              0.8828
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/11/platillo-fondo.webp",
            "prof": "salas/11/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/11/platillo-plato.webp",
            "prof": "salas/11/platillo-plato-prof.png",
            "caja": [
              0.061,
              0.0807,
              0.9346,
              0.9479
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          348,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          0.0,
          0.05,
          -0.48
        ],
        "mira": [
          690,
          365,
          0.504
        ],
        "fov": 26,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          385,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          1.01,
          0.1,
          -2.51
        ],
        "mira": [
          1019,
          513,
          0.484
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Perspectiva",
        "escena": "sala",
        "pos": [
          -0.06,
          0,
          -0.18
        ],
        "mira": [
          412.8,
          545.28,
          0.522
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "El damero corre hacia un punto de fuga: la perspectiva, el gran descubrimiento de los pintores renacentistas."
      },
      {
        "id": "detalle2",
        "nombre": "Pórtico",
        "escena": "sala",
        "pos": [
          0.1,
          0,
          -0.3
        ],
        "mira": [
          963.1999999999999,
          222.71999999999997,
          0.286
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "La arquitectura de Grecia y Roma, recuperada por el Renacimiento."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          0.71,
          0,
          -2.1
        ],
        "mira": [
          968,
          313,
          0.3
        ],
        "fov": 40,
        "nota": "Cruza para pasar a la Sala 12, Edad Moderna."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          690,
          345,
          0.504
        ],
        "etiqueta": "Bodegón comestible",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          1019,
          553,
          0.484
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          300,
          690,
          0.522
        ],
        "etiqueta": "Piso en perspectiva",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          1100,
          150,
          0.286
        ],
        "etiqueta": "Pórtico con frontón",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          968,
          313,
          0.3
        ],
        "etiqueta": "Sala 12 · Edad Moderna",
        "accion": "sala",
        "sala": 12
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.412
      ],
      [
        1080,
        615,
        0.412
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        556,
        410,
        0.504
      ],
      "der": [
        824,
        410,
        0.504
      ]
    },
    "elementos": [
      {
        "en": [
          660,
          330,
          0.871
        ],
        "texto": "Cardo braseado",
        "lado": "izq",
        "palabra": "cardo"
      },
      {
        "en": [
          682,
          150,
          0.765
        ],
        "texto": "Gajo de higo",
        "lado": "izq",
        "palabra": "higo"
      },
      {
        "en": [
          672,
          228,
          0.824
        ],
        "texto": "Durazno lacado",
        "lado": "izq",
        "palabra": "durazno"
      },
      {
        "en": [
          960,
          450,
          0.839
        ],
        "texto": "Pan de masa madre",
        "lado": "der",
        "palabra": "pan de masa madre"
      },
      {
        "en": [
          470,
          520,
          0.855
        ],
        "texto": "Cubos de membrillo",
        "lado": "izq",
        "palabra": "membrillo"
      },
      {
        "en": [
          290,
          550,
          0.867
        ],
        "texto": "Hoja de salvia",
        "lado": "der",
        "palabra": "salvia"
      }
    ],
    "claves": [
      {
        "titulo": "Punto focal",
        "texto": "La torre de cardo, bajo una luz lateral"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Piramidal, como un cuadro clásico"
      },
      {
        "titulo": "Ritmo",
        "texto": "Los cubos de membrillo, como bloques"
      },
      {
        "titulo": "Altura",
        "texto": "Sigue la pirámide de la composición"
      },
      {
        "titulo": "Paleta",
        "texto": "Ocres, naranjas, rojo membrillo y negro"
      }
    ],
    "guia": [
      {
        "frase": "Detente un momento",
        "vista": "sala"
      },
      {
        "frase": "Esta obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Mira de dónde viene",
        "vista": "obra"
      },
      {
        "frase": "Ahora busca el centro",
        "vista": "platillo"
      },
      {
        "frase": "Baja la mirada al piso",
        "vista": "detalle"
      },
      {
        "frase": "Y al fondo, el pórtico",
        "vista": "detalle2"
      },
      {
        "frase": "En esta sala el montaje",
        "vista": "sala"
      }
    ]
  },
  {
    "numero": 12,
    "slug": "edad-moderna",
    "acto": "Acto III · La construcción",
    "nombre": "Edad Moderna",
    "periodo": "Siglos XVII al XIX",
    "lema": "De la haute cuisine a la nouvelle cuisine",
    "obra": "Del templo al lienzo",
    "analisis": "La obra tiene dos puntos focales que dialogan: a la izquierda, la columna vertical de tuile; a la derecha, el pescado sobre un plato blanco casi vacío. El equilibrio es asimétrico y deliberado. El ritmo lo dan las tres verduras torneadas, idénticas y alineadas. La altura alcanza su máximo en la columna y desciende al mínimo en el pescado. Las texturas oponen lo crujiente del tuile a lo sedoso de la salsa. La paleta es blanca, dorada y verde, con amplio espacio negativo.",
    "contexto": "La Edad Moderna codificó la cocina francesa. La Varenne, en Le Cuisinier françois (1651), sustituyó el exceso de especias por fondos y sabores propios. En Versalles, Luis XIV convirtió la comida en ceremonia pública: en el grand couvert el rey cenaba ante cortesanos que lo miraban comer. Tras la Revolución de 1789, muchos cocineros que habían servido a la aristocracia abrieron restaurantes, y la alta cocina salió del palacio a la ciudad. Carême, que trabajó para Talleyrand, concibió la pastelería como rama de la arquitectura y levantó pièces montées con templos y columnas de azúcar. El service à la française colocaba todos los platos a la vez; el service à la russe, difundido en el siglo XIX, los sirvió en secuencia y llevó el foco al plato. Escoffier racionalizó la cocina en Le Guide culinaire (1903) y organizó la brigada, el sistema de partidas que aún usan los restaurantes. Como epílogo, la nouvelle cuisine de los años setenta, bautizada así por los críticos Henri Gault y Christian Millau, emplató en cocina sobre porcelana blanca, con porciones pequeñas, salsas ligeras y espacio vacío. Por eso la obra enfrenta una columna de tuile, homenaje a Carême, con un pescado sobre un plato casi vacío. La reinterpretación resume en un solo montaje el paso del exceso al lienzo blanco, el mismo camino que recorre el museo desde la primera sala.",
    "ingredientes": [
      "Columna miniatura de tuile y crema montada inspirada en Carême",
      "Pescado blanco con beurre blanc",
      "Tres verduras torneadas",
      "Aceite de hierbas"
    ],
    "guion": "Llegas al final del recorrido. Aquí la historia del montaje se resume en un solo plato. La obra se llama Del templo al lienzo, y reinterpreta dos momentos de la cocina francesa: las grandes piezas montadas del siglo diecinueve y el plato individual de la alta cocina moderna. Mira primero la columna. Es un homenaje a Carême, el cocinero que decía que la pastelería era una rama de la arquitectura. A su lado, un pescado con beurre blanc y tres verduras torneadas, casi solos sobre la porcelana. Ese vacío es intencional. Ahora mira a la izquierda: la boiserie dorada y los candelabros recuerdan los salones donde se servían aquellas mesas desbordantes. Y a la derecha, la sala se vuelve blanca y desnuda, como el plato moderno: con el servicio a la rusa, la atención pasó de la mesa entera al plato individual, y la nouvelle cuisine llevó esa idea al extremo. Recuerda la losa de piedra de la primera sala. Del alimento colocado sobre una superficie llegamos al alimento construido dentro de un espacio. Ese es el arte del montaje.",
    "audio": "salas/12/audioguia.mp3",
    "imagenes": [
      {
        "src": "salas/12/platillo.webp",
        "pie": "Del templo al lienzo. Imagen generada con Gemini."
      },
      {
        "src": "salas/12/espacio.webp",
        "pie": "Concepto espacial de la sala. Imagen generada con Gemini."
      }
    ],
    "siguiente": "Prehistoria",
    "escenas": {
      "sala": {
        "ancho": 1376,
        "alto": 768,
        "fov": 50,
        "escala": 3.2,
        "capas": [
          {
            "src": "salas/12/sala-fondo.webp",
            "prof": "salas/12/sala-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              300,
              180
            ]
          },
          {
            "src": "salas/12/sala-pedestal.webp",
            "prof": "salas/12/sala-pedestal-prof.png",
            "caja": [
              0.3645,
              0.526,
              0.6359,
              0.9271
            ],
            "malla": [
              140,
              110
            ]
          },
          {
            "src": "salas/12/sala-atril.webp",
            "prof": "salas/12/sala-atril-prof.png",
            "caja": [
              0.6388,
              0.4909,
              0.7202,
              0.7174
            ],
            "malla": [
              40,
              80
            ]
          }
        ]
      },
      "platillo": {
        "ancho": 1376,
        "alto": 768,
        "fov": 46,
        "escala": 1.0,
        "capas": [
          {
            "src": "salas/12/platillo-fondo.webp",
            "prof": "salas/12/platillo-fondo-prof.png",
            "caja": [
              -0.1,
              -0.1,
              1.1,
              1.1
            ],
            "malla": [
              200,
              120
            ]
          },
          {
            "src": "salas/12/platillo-plato.webp",
            "prof": "salas/12/platillo-plato-prof.png",
            "caja": [
              0.0,
              0.0703,
              1.0,
              0.987
            ],
            "malla": [
              220,
              130
            ]
          }
        ]
      }
    },
    "vistas": [
      {
        "id": "sala",
        "nombre": "La sala",
        "escena": "sala",
        "pos": [
          0,
          0,
          0
        ],
        "mira": [
          688.0,
          382,
          0.3
        ],
        "fov": 42
      },
      {
        "id": "obra",
        "nombre": "La obra",
        "escena": "sala",
        "pos": [
          -0.0,
          0.02,
          -0.41
        ],
        "mira": [
          680,
          420,
          0.602
        ],
        "fov": 28,
        "libertad": 0.35
      },
      {
        "id": "platillo",
        "nombre": "El platillo",
        "escena": "platillo",
        "pos": [
          0,
          0.2,
          -0.1
        ],
        "mira": [
          688,
          375,
          0.84
        ],
        "fov": 46,
        "libertad": 0.5
      },
      {
        "id": "atril",
        "nombre": "Atril",
        "escena": "sala",
        "pos": [
          1.08,
          0.1,
          -3.62
        ],
        "mira": [
          935,
          432,
          0.32
        ],
        "fov": 40
      },
      {
        "id": "detalle",
        "nombre": "Boiserie",
        "escena": "sala",
        "pos": [
          -0.05,
          0,
          -0.16
        ],
        "mira": [
          412.8,
          260,
          0.596
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Los salones dorados donde se servían las mesas desbordantes de piezas montadas."
      },
      {
        "id": "detalle2",
        "nombre": "Sala blanca",
        "escena": "sala",
        "pos": [
          0.06,
          0,
          -0.19
        ],
        "mira": [
          963.1999999999999,
          330,
          0.478
        ],
        "fov": 26,
        "libertad": 0.25,
        "nota": "Muros desnudos, como el plato moderno: del exceso al vacío."
      },
      {
        "id": "arco",
        "nombre": "Siguiente sala",
        "escena": "sala",
        "pos": [
          -0.01,
          0,
          -2.1
        ],
        "mira": [
          685,
          195,
          0.3
        ],
        "fov": 40,
        "nota": "Fin del recorrido. Cruza para volver a la Sala 1."
      }
    ],
    "puntos": [
      {
        "id": "obra",
        "escena": "sala",
        "en": [
          680,
          400,
          0.602
        ],
        "etiqueta": "Del templo al lienzo",
        "accion": "vista",
        "vista": "obra"
      },
      {
        "id": "atril",
        "escena": "sala",
        "en": [
          935,
          472,
          0.32
        ],
        "etiqueta": "Audioguía",
        "accion": "audio"
      },
      {
        "id": "detalle",
        "escena": "sala",
        "en": [
          150,
          260,
          0.596
        ],
        "etiqueta": "Boiserie dorada",
        "accion": "vista",
        "vista": "detalle"
      },
      {
        "id": "detalle2",
        "escena": "sala",
        "en": [
          1150,
          330,
          0.478
        ],
        "etiqueta": "La sala blanca",
        "accion": "vista",
        "vista": "detalle2"
      },
      {
        "id": "arco",
        "escena": "sala",
        "en": [
          685,
          195,
          0.3
        ],
        "etiqueta": "Volver a la Sala 1",
        "accion": "sala",
        "sala": 1
      }
    ],
    "vitrinas": [
      [
        200,
        615,
        0.525
      ],
      [
        1080,
        615,
        0.463
      ]
    ],
    "paneles": {
      "vista": "obra",
      "izq": [
        553,
        465,
        0.602
      ],
      "der": [
        828,
        465,
        0.602
      ]
    },
    "elementos": [
      {
        "en": [
          650,
          165,
          0.796
        ],
        "texto": "Columna de tuile y crema",
        "lado": "izq",
        "palabra": "columna"
      },
      {
        "en": [
          930,
          450,
          0.847
        ],
        "texto": "Pescado blanco con beurre blanc",
        "lado": "der",
        "palabra": "beurre blanc|pescado"
      },
      {
        "en": [
          752,
          555,
          0.886
        ],
        "texto": "Verduras torneadas",
        "lado": "der",
        "palabra": "verduras torneadas"
      }
    ],
    "claves": [
      {
        "titulo": "Puntos focales",
        "texto": "La columna de tuile y el pescado, en diálogo"
      },
      {
        "titulo": "Equilibrio",
        "texto": "Asimétrico y deliberado"
      },
      {
        "titulo": "Ritmo",
        "texto": "Tres verduras torneadas, idénticas"
      },
      {
        "titulo": "Altura",
        "texto": "Del máximo en la columna al mínimo"
      },
      {
        "titulo": "Paleta",
        "texto": "Blanco, dorado y verde, con espacio negativo"
      }
    ],
    "guia": [
      {
        "frase": "Llegas al final",
        "vista": "sala"
      },
      {
        "frase": "La obra se llama",
        "vista": "platillo"
      },
      {
        "frase": "Ahora mira a la izquierda",
        "vista": "detalle"
      },
      {
        "frase": "Y a la derecha",
        "vista": "detalle2"
      },
      {
        "frase": "Recuerda la losa",
        "vista": "sala"
      }
    ]
  }
]
