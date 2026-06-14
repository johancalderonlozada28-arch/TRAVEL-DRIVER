/* ==========================================================================
   TRAVEL DRIVER ACADEMY - CORE APPLICATION LOGIC
   ========================================================================== */

// --- MOCK DATABASE ---
const DATABASE = {
  courseName: "CAP Mercancías",
  courseDescription: "Certificado de Aptitud Profesional para el Transporte de Mercancías por Carretera",
  
  modules: [
    {
      id: 1,
      number: "MÓDULO 1",
      title: "Normativa y reglamentación del transporte",
      description: "Estudio de las reglas de conducción y descanso, uso del tacógrafo, autorizaciones de transporte y documentos obligatorios a bordo del vehículo.",
      slides: [
        {
          title: "Tiempos de Conducción y Descanso",
          content: "La normativa social europea regula estrictamente los tiempos de conducción y descanso para garantizar la seguridad vial y las condiciones de trabajo de los conductores profesionales.",
          highlight: "Regla de Oro: Conducción diaria máxima de 9 horas (ampliable a 10 horas dos veces por semana).",
          bullets: [
            "<strong>Pausa Obligatoria:</strong> Pausa ininterrumpida de al menos 45 minutos después de 4 horas y media de conducción, a menos que tome un período de descanso.",
            "<strong>Pausa Fraccionada:</strong> La pausa de 45 minutos puede sustituirse por una de al menos 15 minutos seguida de otra de al menos 30 minutos.",
            "<strong>Descanso Diario:</strong> El período de descanso diario normal debe ser de al menos 11 horas consecutivas."
          ]
        },
        {
          title: "El Tacógrafo Inteligente",
          content: "El tacógrafo es un aparato de control obligatorio para registrar la velocidad, la distancia recorrida y las actividades del conductor (conducción, otros trabajos, disponibilidad, descanso).",
          highlight: "Los vehículos matriculados por primera vez a partir de agosto de 2023 deben llevar tacógrafo inteligente de segunda generación.",
          bullets: [
            "<strong>Tarjeta de Conductor:</strong> Personal e intransferible. Almacena los datos de actividad de al menos los últimos 28 días (2024: ampliado a 56 días).",
            "<strong>Ranura Principal:</strong> La tarjeta del conductor en servicio activo debe insertarse siempre en la ranura 1.",
            "<strong>Uso Manual:</strong> Al comenzar la jornada, el conductor debe introducir el símbolo del país donde inicia su período de trabajo."
          ]
        },
        {
          title: "Documentación Obligatoria del Vehículo",
          content: "Un conductor profesional debe verificar que toda la documentación reglamentaria se encuentra a bordo del camión antes de emprender cualquier viaje comercial.",
          highlight: "La carencia de los documentos preceptivos a bordo puede conllevar sanciones graves y la inmovilización del vehículo.",
          bullets: [
            "<strong>Permiso de Circulación:</strong> Acredita la matriculación y los datos técnicos básicos del vehículo o conjunto.",
            "<strong>Tarjeta ITV:</strong> Certificado de inspección técnica periódica en vigor, con su correspondiente pegatina en el parabrisas.",
            "<strong>Seguro Obligatorio:</strong> Justificante de suscripción de la póliza de seguro de responsabilidad civil."
          ]
        },
        {
          title: "Autorizaciones de Transporte (Copias Certificadas)",
          content: "Para realizar transporte de mercancías de servicio público (por cuenta ajena), la empresa debe poseer una autorización de transporte en vigor (tipo MDPE).",
          highlight: "A bordo del camión debe figurar una copia certificada de la autorización a nombre de la empresa titular.",
          bullets: [
            "<strong>Transporte Nacional:</strong> Autorización MDPE que habilita para circular por todo el territorio nacional con cualquier capacidad de carga.",
            "<strong>Transporte Internacional (UE):</strong> Licencia Comunitaria, expedida por el Ministerio de Transportes para transporte internacional intracomunitario.",
            "<strong>Cabotaje:</strong> Operaciones de transporte interior realizadas temporalmente en un Estado miembro de acogida, limitadas a un máximo de 3 viajes en 7 días tras un viaje internacional."
          ]
        },
        {
          title: "El Documento de Control y la Carta de Porte (CMR)",
          content: "La carta de porte es el documento formal que prueba la existencia de un contrato de transporte por carretera y las condiciones en las que se asume el servicio.",
          highlight: "En transporte internacional, la carta de porte se rige por el Convenio CMR.",
          bullets: [
            "<strong>Datos Obligatorios:</strong> Identificación del cargador, transportista, destinatario, naturaleza de la mercancía, peso y lugar de entrega.",
            "<strong>Reservas del Conductor:</strong> El conductor debe anotar reservas en el CMR si no puede verificar la exactitud de las menciones o el estado visible de la carga al recibirla.",
            "<strong>Firmas:</strong> Debe ir firmada por el cargador y el transportista al recibir la mercancía, y por el destinatario al entregarla."
          ]
        }
      ]
    },
    {
      id: 2,
      number: "MÓDULO 2",
      title: "Conducción racional y seguridad vial",
      description: "Optimización del consumo de combustible, curvas de par motor, sistemas de seguridad activa y pasiva del camión (ABS, ESP, EBS) y estiba segura de cargas.",
      slides: [
        {
          title: "Curvas de Par Motor y Zona Verde",
          content: "La conducción eficiente busca mantener el motor operando en la zona de revoluciones óptima, generalmente denominada 'zona verde', donde se obtiene el mayor par motor con el menor consumo específico de combustible.",
          highlight: "Par motor es la fuerza de giro que el motor es capaz de entregar en cada ciclo de trabajo.",
          bullets: [
            "<strong>Zona Verde:</strong> Margen de revoluciones por minuto (RPM) óptimo indicado en el tacómetro. Operar aquí ahorra combustible y reduce emisiones.",
            "<strong>Consumo Específico:</strong> Cantidad de combustible consumido por cada unidad de potencia y hora entregada. Mínimo en el punto de máximo par motor.",
            "<strong>Anticipación:</strong> Utilizar la inercia del vehículo (conducción por impulsos) evita aceleraciones innecesarias."
          ]
        },
        {
          title: "Sistemas de Frenado y Retención Auxiliar",
          content: "Los vehículos pesados cuentan con múltiples sistemas de frenado para disipar la gran energía cinética que acumulan en descensos prolongados o frenadas de emergencia.",
          highlight: "¡El uso excesivo del freno de servicio puede calentar las pastillas/tambores produciendo el efecto Fading (pérdida de frenada)!",
          bullets: [
            "<strong>Freno de Servicio:</strong> Freno neumático de pedal que actúa sobre todas las ruedas del vehículo.",
            "<strong>Frenos Auxiliares (Ralentizadores):</strong> Freno de motor (estrangulador de gases), freno electromagnético (corrientes de Foucault) o retardador hidrodinámico (Intarder/Retarder).",
            "<strong>EBS y ABS:</strong> El EBS gestiona electrónicamente la frenada reduciendo el tiempo de respuesta; el ABS evita el bloqueo de ruedas garantizando la direccionabilidad."
          ]
        },
        {
          title: "Sistemas de Seguridad Activa Avanzados (ADAS)",
          content: "Los camiones modernos incorporan asistentes electrónicos a la conducción para prevenir siniestros viales debidos a distracciones o pérdidas de control.",
          highlight: "La seguridad activa comprende todos aquellos dispositivos mecánicos o electrónicos destinados a evitar accidentes.",
          bullets: [
            "<strong>ESP (Control de Estabilidad):</strong> Corrige la trayectoria frenando ruedas individualmente frente a subvirajes o sobrevirajes, fundamental para prevenir el efecto tijera en vehículos articulados.",
            "<strong>AEBS (Frenado de Emergencia Autónomo):</strong> Detecta obstáculos en la trayectoria frontal y activa los frenos de forma autónoma si el conductor no reacciona.",
            "<strong>LDWS (Alerta de Cambio de Carril):</strong> Avisa acústica o vibratoriamente al conductor si el vehículo pisa las líneas delimitadoras del carril sin activar el intermitente."
          ]
        },
        {
          title: "Estiba e Inmovilización de la Carga",
          content: "Una estiba incorrecta es una causa habitual de vuelcos y accidentes graves. El correcto reparto de pesos y la sujeción de la carga aseguran la estabilidad dinámica del conjunto del vehículo.",
          highlight: "La carga debe colocarse de forma que no pueda desplazarse, volcar o comprometer el centro de gravedad del camión.",
          bullets: [
            "<strong>Fuerza G:</strong> Al frenar, la carga tiende a desplazarse hacia adelante con una fuerza equivalente a hasta el 80% de su peso (0,8g).",
            "<strong>Sistemas de Amarre:</strong> Cinchas de trincaje, cadenas, barras apuntaladoras y esteras antideslizantes para aumentar la fricción.",
            "<strong>Centro de Gravedad:</strong> Debe mantenerse lo más bajo y centrado posible. Las mercancías más pesadas se colocan en el piso del vehículo."
          ]
        },
        {
          title: "Fuerzas Físicas en la Conducción",
          content: "La conducción de vehículos pesados está muy condicionada por la física del movimiento. Comprender la inercia y la fuerza centrífuga es crítico para tomar curvas de manera segura.",
          highlight: "La fuerza centrífuga que empuja al vehículo hacia fuera de la curva aumenta con el cuadrado de la velocidad.",
          bullets: [
            "<strong>Efecto de la Altura:</strong> A mayor altura de la carga, más elevado está el centro de gravedad, aumentando drásticamente la probabilidad de vuelco en curva.",
            "<strong>Transferencia de Carga:</strong> Al frenar, el peso se desplaza al eje delantero; al acelerar, al eje trasero, afectando la adherencia de los neumáticos.",
            "<strong>Frenado en Curva:</strong> Modifica la distribución lateral de fuerzas y puede provocar la pérdida de tracción en las ruedas motrices."
          ]
        }
      ]
    },
    {
      id: 3,
      number: "MÓDULO 3",
      title: "Factores de riesgo y salud del conductor",
      description: "Ergonomía postural, prevención de la fatiga, alimentación equilibrada en ruta, efectos del alcohol y drogas, y actuación básica en emergencias (PAS).",
      slides: [
        {
          title: "Fatiga y Somnolencia al Volante",
          content: "La fatiga disminuye la capacidad de concentración, aumenta la distancia de reacción y favorece la aparición de micro-sueños, siendo uno de los mayores peligros para el transportista.",
          highlight: "El sueño no se combate con café o volumen alto en la radio; el único remedio eficaz es dormir.",
          bullets: [
            "<strong>Síntomas:</strong> Parpadeo constante, picor de ojos, movimientos frecuentes en el asiento, fallos en el cambio de marchas.",
            "<strong>Causas Comunes:</strong> Conducir durante muchas horas seguidas, falta de sueño acumulado, malas posturas o temperaturas elevadas en cabina.",
            "<strong>Micro-sueños:</strong> Breves pérdidas de consciencia de 1 a 5 segundos de duración que ocurren sin que el conductor se dé cuenta."
          ]
        },
        {
          title: "Alimentación e Hidratación del Conductor",
          content: "La vida sedentaria del transportista exige una nutrición balanceada para evitar problemas cardiovasculares y digestivos crónicos, así como bajadas de rendimiento.",
          highlight: "Las comidas copiosas provocan digestiones pesadas que inducen directamente somnolencia extrema al volante.",
          bullets: [
            "<strong>Dieta Recomendada:</strong> Alimentos ligeros, verduras, frutas y proteínas magras. Evitar fritos y grasas saturadas antes de iniciar la marcha.",
            "<strong>Hidratación:</strong> Beber agua con regularidad sin esperar a tener sed. La deshidratación leve reduce un 15% la capacidad de concentración.",
            "<strong>Estimulantes:</strong> El café o las bebidas energéticas provocan un pico de energía temporal seguido de un bajón brusco de atención."
          ]
        },
        {
          title: "Ergonomía y Trastornos Músculo-esqueléticos",
          content: "Pasar jornadas de 8 o 9 horas sentado al volante somete a la columna vertebral y a las articulaciones a vibraciones y tensiones musculares constantes.",
          highlight: "El dolor lumbar es la enfermedad profesional más extendida entre conductores de larga distancia.",
          bullets: [
            "<strong>Ajuste del Asiento:</strong> La espalda debe apoyarse firmemente en el respaldo. Las rodillas deben quedar ligeramente flexionadas al pisar los pedales a fondo.",
            "<strong>Altura del Volante:</strong> Los brazos deben estar semiflexionados (ángulo de 90 a 100 grados en el codo) al sujetar el volante en la posición de las 'diez y diez'.",
            "<strong>Estiramientos:</strong> En las pausas obligatorias de descanso de 45 minutos, es muy aconsejable bajar del camión y realizar ejercicios de estiramiento lumbar, cervical y de piernas."
          ]
        },
        {
          title: "Alcohol, Medicamentos y Drogas",
          content: "El consumo de sustancias psicoactivas altera de forma crítica la percepción visual, la coordinación psicomotriz y la evaluación del riesgo del conductor profesional.",
          highlight: "Para conductores profesionales, la tasa de alcohol permitida en aire espirado en España es de 0,15 mg/l (0,30 g/l en sangre). La tasa ideal es siempre 0,0.",
          bullets: [
            "<strong>Efecto del Alcohol:</strong> Reduce el campo visual (efecto túnel), aumenta el tiempo de reacción y genera una falsa sensación de seguridad.",
            "<strong>Medicamentos:</strong> Muchos fármacos habituales (antihistamínicos, ansiolíticos, antigripales) producen somnolencia severa. Es obligatorio consultar el pictograma de conducción en la caja.",
            "<strong>Drogas de Síntesis / Cocaína:</strong> Producen una euforia inicial que induce a conductas temerarias, seguida de una fase de agotamiento físico y mental."
          ]
        },
        {
          title: "Protocolo de Emergencia: Conducta PAS",
          content: "En caso de presenciar o verse implicado en un accidente de tráfico, la ley obliga a socorrer y a activar los servicios de emergencia de forma ordenada bajo el protocolo internacional PAS.",
          highlight: "PAS: Proteger, Alertar, Socorrer. Es el orden estricto de actuación que salva vidas.",
          bullets: [
            "<strong>Proteger:</strong> Asegurar la zona del accidente. Estacionar el camión en lugar seguro, encender luces de emergencia, colocarse el chaleco reflectante y señalizar con triángulos o luz V-16.",
            "<strong>Alertar:</strong> Llamar al teléfono de emergencias 112 facilitando localización exacta, número de heridos y estado de los mismos, y si hay mercancías peligrosas involucradas.",
            "<strong>Socorrer:</strong> Prestar primeros auxilios básicos sin realizar maniobras bruscas. No mover a los heridos a menos que haya riesgo inminente de incendio."
          ]
        }
      ]
    },
    {
      id: 4,
      number: "MÓDULO 4",
      title: "Logística y entorno empresarial",
      description: "El papel del transporte en la cadena de suministro, costes de explotación del camión, seguro de transporte, convenios internacionales y mercado de fletes.",
      slides: [
        {
          title: "El Transporte en la Cadena de Suministro",
          content: "El transporte por carretera es el eslabón fundamental de la logística moderna, garantizando el flujo de mercancías entre fabricantes, centros de distribución y consumidores finales de manera flexible.",
          highlight: "La logística busca entregar el producto correcto, en la cantidad exacta, en el lugar adecuado y en el tiempo pactado.",
          bullets: [
            "<strong>Just in Time (Justo a Tiempo):</strong> Filosofía de producción donde las materias primas llegan a las fábricas justo cuando se necesitan, eliminando inventarios. Exige una puntualidad extrema del transporte.",
            "<strong>Distribución Capilar (Última Milla):</strong> Reparto final de la mercancía en cascos urbanos, muy condicionado por restricciones de acceso y horarios de carga/descarga.",
            "<strong>Intermodalidad:</strong> Combinación de varios modos de transporte (carretera, ferrocarril, marítimo) bajo un único contrato, utilizando unidades de carga estandarizadas como el contenedor."
          ]
        },
        {
          title: "Estructura de Costes de un Camión",
          content: "Para que una empresa de transporte sea viable, debe calcular minuciosamente el coste por kilómetro recorrido de sus vehículos para fijar precios de flete que garanticen rentabilidad.",
          highlight: "Los costes de explotación se dividen en fijos (se producen esté parado o en marcha el camión) y variables (proporcionales a los kilómetros recorridos).",
          bullets: [
            "<strong>Costes Fijos:</strong> Amortización o leasing del camión, salarios y cotizaciones de los conductores, seguros del vehículo, impuestos y gastos administrativos de oficina.",
            "<strong>Costes Variables:</strong> Combustible (suele representar entre el 30% y el 40% del coste total), neumáticos, mantenimiento mecánico, peajes y dietas de viaje.",
            "<strong>Eficiencia Operativa:</strong> Reducir los trayectos en vacío es el factor clave para optimizar la rentabilidad de las empresas de transporte."
          ]
        },
        {
          title: "El Contrato de Transporte y la LOTT",
          content: "En España, el transporte terrestre de mercancías está regulado por la Ley de Ordenación de los Transportes Terrestres (LOTT) y la Ley de Contrato de Transporte Terrestre.",
          highlight: "El contrato de transporte es consensual y se formaliza ordinariamente en la carta de porte.",
          bullets: [
            "<strong>Responsabilidad del Porteador:</strong> El transportista responde de la pérdida o daños sufridos por las mercancías desde su recepción hasta su entrega, así como del retraso.",
            "<strong>Límite de Indemnización (IPREM):</strong> Salvo declaración de valor del cargador, la responsabilidad del transportista por pérdida o daño nacional está limitada por ley a un coeficiente sobre el indicador IPREM por kilo dañado.",
            "<strong>Juntas Arbitrales de Transporte:</strong> Órganos administrativos creados para resolver reclamaciones comerciales de transporte de forma rápida y gratuita para cuantías moderadas."
          ]
        },
        {
          title: "El Convenio TIR y las Aduanas",
          content: "Para tránsitos internacionales que cruzan fronteras extracomunitarias, se diseñaron convenios aduaneros que agilizan los trámites simplificando el control en las aduanas de paso.",
          highlight: "El Convenio TIR permite que las mercancías viajen bajo precinto aduanero sin inspección en las fronteras intermedias.",
          bullets: [
            "<strong>Cuaderno TIR:</strong> Documento aduanero internacional que ampara el viaje. Debe ir acompañado de las placas 'TIR' instaladas en la parte delantera y trasera del vehículo.",
            "<strong>Vehículos Homologados:</strong> El camión o semirremolque debe reunir requisitos constructivos de seguridad que impidan extraer o introducir mercancías sin romper los precintos aduaneros.",
            "<strong>Garantía Internacional:</strong> Una asociación nacional garante responde del pago de los derechos de importación o exportación que pudieran exigirse en caso de irregularidad."
          ]
        },
        {
          title: "El Mercado de Transportes y Bolsas de Carga",
          content: "La contratación del transporte ha evolucionado hacia la digitalización. Las bolsas de carga conectan en tiempo real la oferta de camiones disponibles con la demanda de mercancías por transportar.",
          highlight: "Las bolsas de carga optimizan el retorno de los camiones, reduciendo los kilómetros circulados sin carga (viajes de retorno).",
          bullets: [
            "<strong>Carga Spot:</strong> Contratación inmediata para viajes únicos a precios de mercado actuales, fluctuantes según la oferta y demanda del día.",
            "<strong>Flota Colaborativa:</strong> Redes de transportistas autónomos y pymes que colaboran digitalmente con grandes operadores logísticos para flexibilizar la capacidad de carga.",
            "<strong>Verificación de Crédito:</strong> Las plataformas modernas incorporan ratings financieros para proteger a los transportistas frente al impago de portes por parte de intermediarios insolventes."
          ]
        }
      ]
    }
  ],

  examQuestions: [
    {
      id: 1,
      question: "¿Cuál es el tiempo máximo de conducción ininterrumpida antes de que un conductor deba realizar una pausa reglamentaria?",
      options: [
        "3 horas",
        "4 horas y media",
        "5 horas",
        "4 horas"
      ],
      correctAnswer: 1,
      explanation: "Según la normativa europea de tiempos de conducción y descanso, un conductor debe tomar una pausa ininterrumpida de al menos 45 minutos después de conducir durante 4 horas y media, a menos que inicie un período de descanso."
    },
    {
      id: 2,
      question: "¿En cuál de las siguientes ranuras del tacógrafo digital debe insertarse la tarjeta del conductor que está al mando de la conducción?",
      options: [
        "En la ranura 2, destinada a conductores secundarios.",
        "Es indiferente, se registra igual en cualquier ranura.",
        "En la ranura principal o ranura 1.",
        "En la ranura que indique el display del tacógrafo al encender el camión."
      ],
      correctAnswer: 2,
      explanation: "La tarjeta de conductor del conductor que maneja activamente el vehículo debe estar obligatoriamente insertada en la ranura 1 (ranura principal) del aparato de control o tacógrafo."
    },
    {
      id: 3,
      question: "La pausa de 45 minutos obligatoria tras 4,5 horas de conducción, ¿puede fraccionarse?",
      options: [
        "No, debe ser siempre un bloque único e ininterrumpido.",
        "Sí, en tres bloques de 15 minutos repartidos a lo largo de las 4,5 horas.",
        "Sí, únicamente en un primer bloque de al menos 15 minutos seguido de un segundo bloque de al menos 30 minutos, en ese orden.",
        "Sí, en un primer bloque de al menos 30 minutos seguido de uno de al menos 15 minutos."
      ],
      correctAnswer: 2,
      explanation: "El fraccionamiento de la pausa de 45 minutos debe ser obligatoriamente: una primera pausa de al menos 15 minutos, seguida de una segunda de al menos 30 minutos, intercaladas durante el período de conducción."
    },
    {
      id: 4,
      question: "Como norma general, ¿cuál es el tiempo de descanso diario normal que debe tomar un conductor en un período de 24 horas?",
      options: [
        "Un mínimo de 9 horas consecutivas.",
        "Un mínimo de 11 horas consecutivas.",
        "Un mínimo de 12 horas consecutivas.",
        "Un mínimo de 8 horas consecutivas."
      ],
      correctAnswer: 1,
      explanation: "El descanso diario normal de un conductor debe ser de al menos 11 horas consecutivas en el intervalo de 24 horas posterior a la finalización de su descanso anterior."
    },
    {
      id: 5,
      question: "Para realizar transporte público de mercancías por carretera en España con un vehículo de más de 3,5 toneladas de MMA, ¿qué documento del transportista habilita la actividad?",
      options: [
        "El carné de conducir de clase C1.",
        "El seguro de responsabilidad civil de la mercancía.",
        "La autorización de transporte (copia certificada de la empresa titular).",
        "La ficha de inspección técnica del vehículo (ITV)."
      ],
      correctAnswer: 2,
      explanation: "Para ejercer legalmente el transporte público nacional de mercancías se requiere una autorización de transporte en vigor (copia certificada a bordo expedida a favor de la empresa transportista titular)."
    },
    {
      id: 6,
      question: "¿A qué tipo de contrato internacional por carretera se aplica el Convenio CMR?",
      options: [
        "A transportes nacionales de mercancías en España.",
        "A contratos de transporte internacional de mercancías por carretera a título lucrativo cuando el lugar de carga y de entrega estén en países distintos, siendo al menos uno de ellos contratante del CMR.",
        "A cualquier transporte aéreo que haga trasbordos terrestres.",
        "Únicamente a transportes internacionales de mudanzas y mercancías postales."
      ],
      correctAnswer: 1,
      explanation: "El Convenio CMR regula de forma uniforme los contratos de transporte internacional por carretera cuando el origen y destino son países diferentes y al menos uno de ellos está adherido al convenio, siempre que sea a título lucrativo."
    },
    {
      id: 7,
      question: "¿Qué representa la zona verde pintada en el tacómetro de un camión?",
      options: [
        "El rango de velocidad en el que los frenos auxiliares actúan con mayor potencia.",
        "La velocidad máxima recomendada para circular en autovías.",
        "El rango de revoluciones por minuto (RPM) donde el motor trabaja de forma más eficiente y económica.",
        "El rango de temperatura segura del líquido refrigerante."
      ],
      correctAnswer: 2,
      explanation: "La zona verde del cuentarrevoluciones indica el rango óptimo de revoluciones del motor (rango de eficiencia máxima) donde se obtiene el mejor equilibrio entre par motor y bajo consumo específico de combustible."
    },
    {
      id: 8,
      question: "¿Cuál es el principal peligro de usar en exceso el freno de pedal (de servicio) en bajadas prolongadas?",
      options: [
        "El desgaste prematuro de los neumáticos directrices.",
        "El sobrecalentamiento de los elementos de fricción (pastillas/tambores) provocando pérdida temporal de frenada (Fading).",
        "El aumento inmediato de la presión del circuito neumático del camión.",
        "La rotura del embrague por sobreesfuerzo."
      ],
      correctAnswer: 1,
      explanation: "El uso excesivo del freno de servicio en descensos prolongados provoca sobrecalentamiento térmico por fricción en las pastillas y discos/tambores de freno, generando el fenómeno de 'Fading' o pérdida crítica de efectividad de frenado."
    },
    {
      id: 9,
      question: "¿Cómo actúa el sistema electrónico de estabilidad (ESP) para corregir desviaciones de la trayectoria?",
      options: [
        "Aumentando de forma autónoma la potencia entregada por el motor.",
        "Frenando de manera selectiva y automática la rueda o ruedas necesarias para contrarrestar subvirajes o sobrevirajes.",
        "Modificando la presión de inflado de los neumáticos sobre la marcha.",
        "Bloqueando la dirección del vehículo para mantenerlo en línea recta."
      ],
      correctAnswer: 1,
      explanation: "El ESP detecta pérdidas de trayectoria (deslizamientos, sobrevirajes o subvirajes) y frena de forma automática y selectiva ruedas individuales del vehículo pesado para redirigirlo hacia la trayectoria deseada por el conductor."
    },
    {
      id: 10,
      question: "En una frenada brusca, ¿qué porcentaje de su propio peso suele proyectarse hacia adelante una carga estibada?",
      options: [
        "Hasta el 50% de su peso.",
        "Hasta el 100% de su peso.",
        "Hasta el 80% de su peso (0,8g).",
        "No se desplaza si la velocidad es inferior a 80 km/h."
      ],
      correctAnswer: 2,
      explanation: "Bajo la normativa técnica de estiba, la sujeción de la carga debe ser capaz de soportar fuerzas de aceleración longitudinal en sentido de marcha equivalentes al 80% de su masa (0,8g), que es la fuerza que se proyecta al frente en frenados intensos."
    },
    {
      id: 11,
      question: "¿Qué efecto tiene sobre la estabilidad dinámica del camión colocar la carga más pesada en los niveles superiores?",
      options: [
        "Aumenta la adherencia de las ruedas directrices en curva.",
        "Eleva el centro de gravedad del vehículo, aumentando notablemente la inestabilidad lateral y el riesgo de vuelco.",
        "Disminuye la distancia total de frenado neumático.",
        "Mejora la tracción del eje motriz al arrancar en pendientes."
      ],
      correctAnswer: 1,
      explanation: "Colocar cargas pesadas arriba eleva la altura del centro de gravedad del conjunto del camión, lo que amplifica las fuerzas laterales (fuerza centrífuga) en las curvas y eleva drásticamente el riesgo de volcar."
    },
    {
      id: 12,
      question: "¿Cuál es el remedio definitivo y más eficaz contra el sueño y la somnolencia durante la conducción?",
      options: [
        "Tomar café cargado o bebidas estimulantes.",
        "Poner música alta y abrir la ventana para recibir aire fresco.",
        "Parar el vehículo en un lugar seguro y dormir o descansar adecuadamente.",
        "Aumentar la velocidad para llegar antes al destino."
      ],
      correctAnswer: 2,
      explanation: "Los estimulantes y la ventilación solo retrasan la aparición del sueño de forma temporal y peligrosa. El único remedio fisiológicamente eficaz contra el sueño es parar a dormir el tiempo necesario."
    },
    {
      id: 13,
      question: "¿Cuál es la tasa máxima de alcohol autorizada en aire espirado para conductores profesionales en España?",
      options: [
        "0,25 mg/l.",
        "0,15 mg/l.",
        "0,30 mg/l.",
        "0,00 mg/l obligatorio sin excepciones."
      ],
      correctAnswer: 1,
      explanation: "La legislación nacional establece para conductores profesionales un límite de alcoholemia máximo de 0,15 miligramos de alcohol por litro de aire espirado (o 0,30 g/l en sangre)."
    },
    {
      id: 14,
      question: "¿Cómo influye una comida copiosa antes de emprender un viaje en la conducción?",
      options: [
        "Aumenta la agudeza visual y la concentración nocturna.",
        "No influye en absoluto si se acompaña de bebidas gaseosas.",
        "Provoca una digestión pesada y favorece la aparición rápida de somnolencia al volante.",
        "Reduce el tiempo de reacción ante imprevistos."
      ],
      correctAnswer: 2,
      explanation: "Las comidas abundantes desvían gran parte del flujo sanguíneo al sistema digestivo, restando oxigenación general y provocando un estado fisiológico de modorra y sueño conocido como somnolencia postprandial."
    },
    {
      id: 15,
      question: "Ante un accidente de tráfico, ¿cuál es el significado del orden de siglas del protocolo PAS?",
      options: [
        "Prevenir, Auxiliar, Señalizar.",
        "Proteger, Alertar, Socorrer.",
        "Parar, Apoyar, Salvar.",
        "Prudencia, Atención, Seguridad."
      ],
      correctAnswer: 1,
      explanation: "El protocolo internacional PAS de primeros auxilios y emergencias establece el orden lógico para minimizar riesgos: primero Proteger la zona, segundo Alertar a emergencias (112) y tercero Socorrer a las víctimas."
    },
    {
      id: 16,
      question: "¿En qué consiste la filosofía de producción y distribución logística denominada 'Just in Time' (Justo a Tiempo)?",
      options: [
        "En almacenar la mayor cantidad de mercancías en stock para evitar roturas.",
        "En organizar entregas donde las materias primas o productos llegan al destino en el momento exacto en que se necesitan, minimizando costes de almacenaje.",
        "En circular siempre a la velocidad máxima de la vía para cumplir horarios.",
        "En realizar repartos únicamente durante la noche para evitar retenciones."
      ],
      correctAnswer: 1,
      explanation: "El sistema 'Just in Time' sincroniza el transporte con el ritmo productivo para suministrar materiales exactamente cuando se requieren en la línea de montaje, reduciendo a cero los costes asociados al inventario inmovilizado."
    },
    {
      id: 17,
      question: "Dentro de los costes de explotación de un vehículo pesado, ¿cuáles se consideran variables?",
      options: [
        "El leasing del camión y los impuestos municipales.",
        "Los salarios base y la cotización a la Seguridad Social del conductor.",
        "El consumo de gasóleo, los neumáticos, el mantenimiento mecánico y los peajes.",
        "El seguro del vehículo y los gastos de administración de la oficina."
      ],
      correctAnswer: 2,
      explanation: "Los costes variables son aquellos que aumentan o disminuyen en proporción directa a los kilómetros recorridos por el camión, destacando el combustible, los neumáticos y los peajes."
    },
    {
      id: 18,
      question: "En el transporte por carretera de mercancías de servicio público, ¿dónde se formaliza ordinariamente el contrato de transporte?",
      options: [
        "En la tarjeta de inspección técnica del camión.",
        "En la carta de porte.",
        "En el disco o ticket del tacógrafo digital.",
        "Únicamente en un contrato notarial previo."
      ],
      correctAnswer: 1,
      explanation: "El contrato de transporte terrestre se instrumenta y prueba formalmente a través del documento de control denominado carta de porte (nacional) o CMR (internacional)."
    },
    {
      id: 19,
      question: "¿Cuál es la función principal del Convenio TIR en el transporte internacional de mercancías?",
      options: [
        "Regular los salarios mínimos de conductores extranjeros.",
        "Facilitar el tránsito aduanero internacional permitiendo el paso de mercancías precintadas a través de fronteras intermedias sin inspecciones físicas.",
        "Obligar al uso de tacógrafos inteligentes en países de fuera de la Unión Europea.",
        "Prohibir el cabotaje nacional en países comunitarios."
      ],
      correctAnswer: 1,
      explanation: "El Convenio TIR agiliza el tránsito internacional al precintar la carga en la aduana de origen, permitiendo circular por aduanas y fronteras de países de paso intermedio sin tener que descargar o inspeccionar físicamente la carga."
    },
    {
      id: 20,
      question: "¿Qué ventaja principal ofrecen las bolsas de carga electrónicas a los transportistas autónomos y pymes?",
      options: [
        "Habilitar la conducción de camiones sin necesidad de carné profesional.",
        "Permitir la anulación del registro del tacógrafo en viajes de retorno.",
        "Conectar la oferta de camiones vacíos con cargadores que necesitan transportar mercancías, reduciendo los costosos viajes de retorno sin carga.",
        "Eximir al transportista de la obligación de suscribir seguros obligatorios."
      ],
      correctAnswer: 2,
      explanation: "Las bolsas de carga digitalizan el mercado conectando la oferta de espacio de carga libre de camiones en ruta de vuelta con demandas activas, permitiendo amortizar el retorno y erradicar kilómetros improductivos en vacío."
    }
  ]
};

// --- STATE MANAGEMENT ---
let appState = {
  users: [
    {
      username: "alumno",
      fullname: "Juan Alumno CAP",
      password: "cap",
      completedModules: {},
      moduleProgress: {},
      examScores: []
    }
  ],             // Registered users database
  currentUser: null,     // Active session
  currentView: "login",  // Active UI screen
  activeModuleId: 1,     // Selected module ID for reader
  activeSlideIndex: 0,   // Active slide in reader
  theme: "light",        // 'light' or 'dark'
  
  // Exam simulator variables
  exam: {
    inProgress: false,
    questions: [],
    answers: [],         // Array matching question index, storing selected option index (or null)
    currentQuestion: 0,  // Question index (0-19)
    timeLeft: 1200,      // 20 minutes in seconds
    timerInterval: null
  }
};

// --- CORE UTILITY FUNCTIONS ---
function loadStateFromStorage() {
  const users = localStorage.getItem("td_users");
  if (users) {
    appState.users = JSON.parse(users);
    // Ensure default user is present
    const defaultUserExists = appState.users.some(u => u.username === "alumno");
    if (!defaultUserExists) {
      appState.users.push({
        username: "alumno",
        fullname: "Juan Alumno CAP",
        password: "cap",
        completedModules: {},
        moduleProgress: {},
        examScores: []
      });
      saveUsersToStorage();
    }
  } else {
    saveUsersToStorage();
  }
  
  const currentSession = localStorage.getItem("td_session");
  if (currentSession) {
    appState.currentUser = JSON.parse(currentSession);
    appState.currentView = "dashboard";
  } else {
    appState.currentView = "login";
  }
  
  const storedTheme = localStorage.getItem("td_theme");
  if (storedTheme) {
    appState.theme = storedTheme;
    if (storedTheme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }
}

function saveUsersToStorage() {
  localStorage.setItem("td_users", JSON.stringify(appState.users));
}

function saveSessionToStorage() {
  if (appState.currentUser) {
    localStorage.setItem("td_session", JSON.stringify(appState.currentUser));
    // Also update this user in the main list
    const index = appState.users.findIndex(u => u.username === appState.currentUser.username);
    if (index !== -1) {
      appState.users[index] = appState.currentUser;
      saveUsersToStorage();
    }
  } else {
    localStorage.removeItem("td_session");
  }
}

// Hash-based routing handler
function handleHashRoute() {
  const hash = window.location.hash;
  
  if (appState.currentUser) {
    if (hash === "#examen" && appState.exam.inProgress) {
      navigateTo("exam-simulator");
    } else if (hash === "#resultados" && appState.latestResult) {
      navigateTo("results-viewer");
    } else if (hash === "#modulo" && appState.activeModuleId) {
      navigateTo("module-viewer");
    } else {
      // Default to dashboard for logged in users
      if (window.location.hash !== "#dashboard") {
        window.location.hash = "#dashboard";
      } else {
        navigateTo("dashboard");
      }
    }
  } else {
    if (hash === "#registro") {
      navigateTo("register");
    } else {
      // Default to login for logged out users
      if (window.location.hash !== "#login") {
        window.location.hash = "#login";
      } else {
        navigateTo("login");
      }
    }
  }
}

// Helper to switch view containers
function navigateTo(viewName) {
  // Clear any running exam timers if navigating away from simulator
  if (appState.exam.inProgress && viewName !== "exam-simulator") {
    clearInterval(appState.exam.timerInterval);
    appState.exam.inProgress = false;
  }
  
  appState.currentView = viewName;
  
  // Hide all main containers
  document.getElementById("view-login").classList.add("d-none");
  document.getElementById("view-register").classList.add("d-none");
  document.getElementById("view-dashboard").classList.add("d-none");
  document.getElementById("view-module-viewer").classList.add("d-none");
  document.getElementById("view-exam-simulator").classList.add("d-none");
  document.getElementById("view-results-viewer").classList.add("d-none");
  
  // Hide main header and footer for auth screens, show for other screens
  const header = document.getElementById("main-app-header");
  const footer = document.getElementById("main-app-footer");
  
  // Always display header and footer to match the official landing page layout
  header.classList.remove("d-none");
  footer.classList.remove("d-none");
  updateHeader();
  
  // Show active view and render its contents
  const activeViewContainer = document.getElementById(`view-${viewName}`);
  if (activeViewContainer) {
    activeViewContainer.classList.remove("d-none");
  }
  
  // Trigger specific renderer
  switch (viewName) {
    case "login":
      renderLogin();
      break;
    case "register":
      renderRegister();
      break;
    case "dashboard":
      renderDashboard();
      break;
    case "module-viewer":
      renderModuleViewer();
      break;
    case "exam-simulator":
      renderExamSimulator();
      break;
    case "results-viewer":
      renderResultsViewer();
      break;
  }
  
  window.scrollTo(0, 0);
}

// Update Header Profile Badge & Context
function updateHeader() {
  const profileBadge = document.getElementById("hdr-user-profile-badge");
  const contextText = document.getElementById("hdr-context-text");
  
  if (!appState.currentUser) {
    profileBadge.classList.add("d-none");
    contextText.innerHTML = `Portal de Formación <span class="header-context-sub">Acceso</span>`;
    return;
  }
  
  profileBadge.classList.remove("d-none");
  
  // Update name and avatar initials
  document.getElementById("hdr-user-name").textContent = appState.currentUser.fullname;
  const initials = appState.currentUser.fullname
    .split(" ")
    .map(word => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
  document.getElementById("hdr-user-avatar").textContent = initials;
  
  // Update Header Context (Middle section) based on view
  
  if (appState.currentView === "dashboard") {
    contextText.innerHTML = `Curso Activo: <span class="header-context-sub">${DATABASE.courseName}</span>`;
  } else if (appState.currentView === "module-viewer") {
    const mod = DATABASE.modules.find(m => m.id === appState.activeModuleId);
    contextText.innerHTML = `Leyendo: <span class="header-context-sub">${mod ? mod.number + ' - ' + mod.title : ''}</span>`;
  } else if (appState.currentView === "exam-simulator") {
    contextText.innerHTML = `Examen en Curso: <span class="header-context-sub">Simulacro Examen CAP</span>`;
  } else if (appState.currentView === "results-viewer") {
    contextText.innerHTML = `Resultados: <span class="header-context-sub">Revisión de Examen</span>`;
  }
}

// --- RENDERERS ---

// 1. Auth: Login Screen
function renderLogin() {
  const form = document.getElementById("login-form");
  const errorMsg = document.getElementById("login-error");
  errorMsg.classList.add("d-none");
  form.reset();
  
  form.onsubmit = function(e) {
    e.preventDefault();
    const userVal = document.getElementById("login-username").value.trim().toLowerCase();
    const passVal = document.getElementById("login-password").value;
    
    const matchedUser = appState.users.find(u => u.username === userVal && u.password === passVal);
    
    if (matchedUser) {
      appState.currentUser = matchedUser;
      saveSessionToStorage();
      window.location.hash = "#dashboard";
    } else {
      errorMsg.textContent = "Usuario o contraseña incorrectos.";
      errorMsg.classList.remove("d-none");
    }
  };
}

// 2. Auth: Register Screen
function renderRegister() {
  const form = document.getElementById("register-form");
  const errorMsg = document.getElementById("register-error");
  errorMsg.classList.add("d-none");
  form.reset();
  
  form.onsubmit = function(e) {
    e.preventDefault();
    const fullnameVal = document.getElementById("register-fullname").value.trim();
    const userVal = document.getElementById("register-username").value.trim().toLowerCase();
    const passVal = document.getElementById("register-password").value;
    
    if (userVal.length < 4) {
      errorMsg.textContent = "El usuario debe tener al menos 4 caracteres.";
      errorMsg.classList.remove("d-none");
      return;
    }
    
    if (passVal.length < 5) {
      errorMsg.textContent = "La contraseña debe tener al menos 5 caracteres.";
      errorMsg.classList.remove("d-none");
      return;
    }
    
    const userExists = appState.users.some(u => u.username === userVal);
    if (userExists) {
      errorMsg.textContent = "Este nombre de usuario ya está registrado.";
      errorMsg.classList.remove("d-none");
      return;
    }
    
    // Create new student layout
    const newUser = {
      username: userVal,
      fullname: fullnameVal,
      password: passVal,
      completedModules: {}, // mapping of { moduleId: true }
      moduleProgress: {},   // mapping of { moduleId: slideIndexSeen }
      examScores: []        // array of { date: string, score: float, correct: int, incorrect: int, blank: int, passed: bool }
    };
    
    appState.users.push(newUser);
    saveUsersToStorage();
    
    // Log user in automatically
    appState.currentUser = newUser;
    saveSessionToStorage();
    window.location.hash = "#dashboard";
  };
}

// 3. Dashboard Screen
function renderDashboard() {
  if (!appState.currentUser) {
    window.location.hash = "#login";
    return;
  }
  
  const user = appState.currentUser;
  
  // Calculate stats
  const totalModules = DATABASE.modules.length;
  const completedModulesCount = Object.keys(user.completedModules).length;
  
  // Calculate average exam score
  let averageScore = "-";
  let totalExams = user.examScores.length;
  if (totalExams > 0) {
    const sum = user.examScores.reduce((acc, curr) => acc + curr.score, 0);
    averageScore = (sum / totalExams).toFixed(1) + " / 20";
  }
  
  // Calculate overall learning progress percent
  // Each module has 5 slides. Total = 20 slides.
  const totalSlides = DATABASE.modules.reduce((sum, m) => sum + m.slides.length, 0);
  let slidesViewed = 0;
  DATABASE.modules.forEach(m => {
    if (user.completedModules[m.id]) {
      slidesViewed += m.slides.length;
    } else {
      slidesViewed += (user.moduleProgress[m.id] || 0);
    }
  });
  const overallPercent = Math.min(100, Math.round((slidesViewed / totalSlides) * 100));
  
  // Render Stats elements
  document.getElementById("stat-modules-progress").textContent = `${completedModulesCount} / ${totalModules}`;
  document.getElementById("stat-average-score").textContent = averageScore;
  document.getElementById("stat-total-exams").textContent = totalExams;
  document.getElementById("stat-overall-progress").textContent = `${overallPercent}%`;
  
  // Render modules cards list
  const listContainer = document.getElementById("dashboard-modules-list");
  listContainer.innerHTML = "";
  
  DATABASE.modules.forEach(mod => {
    const isCompleted = !!user.completedModules[mod.id];
    const progressIndex = user.moduleProgress[mod.id] || 0;
    const progressPercent = isCompleted ? 100 : Math.round((progressIndex / mod.slides.length) * 100);
    
    let statusBadgeHTML = "";
    if (isCompleted) {
      statusBadgeHTML = `<span class="module-status-badge completed">✔ Completado</span>`;
    } else if (progressIndex > 0) {
      statusBadgeHTML = `<span class="module-status-badge progress">⏳ En curso</span>`;
    } else {
      statusBadgeHTML = `<span class="module-status-badge not-started">○ No iniciado</span>`;
    }
    
    const card = document.createElement("div");
    card.className = "module-card";
    card.innerHTML = `
      <div class="module-card-header">
        <span class="module-number">${mod.number}</span>
        ${statusBadgeHTML}
      </div>
      <h3 class="module-title">${mod.title}</h3>
      <p class="module-description">${mod.description}</p>
      <div class="module-card-footer">
        <div class="module-progress-bar-wrapper">
          <div class="module-progress-bg">
            <div class="module-progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
          <span class="module-progress-percent">${progressPercent}%</span>
        </div>
        <button class="btn-start-module" data-id="${mod.id}">
          ${isCompleted ? 'Repasar módulo' : (progressIndex > 0 ? 'Continuar' : 'Empezar')} ➔
        </button>
      </div>
    `;
    
    // Add event listener to start button
    card.querySelector(".btn-start-module").onclick = function() {
      startModuleReading(mod.id);
    };
    
    listContainer.appendChild(card);
  });
}

// Module Reading Navigation Actions
function startModuleReading(moduleId) {
  appState.activeModuleId = moduleId;
  // Resume from last saved slide or start from 0
  appState.activeSlideIndex = appState.currentUser.moduleProgress[moduleId] || 0;
  const mod = DATABASE.modules.find(m => m.id === moduleId);
  if (appState.activeSlideIndex >= mod.slides.length) {
    appState.activeSlideIndex = 0;
  }
  window.location.hash = "#modulo";
}

// 4. Module Reading Screen
function renderModuleViewer() {
  const mod = DATABASE.modules.find(m => m.id === appState.activeModuleId);
  if (!mod) {
    window.location.hash = "#dashboard";
    return;
  }
  
  const slide = mod.slides[appState.activeSlideIndex];
  
  // Set headers and titles
  document.getElementById("reader-mod-number").textContent = mod.number;
  document.getElementById("reader-mod-title").textContent = mod.title;
  document.getElementById("reader-slide-counter").textContent = `Ficha ${String(appState.activeSlideIndex + 1).padStart(2, '0')} / ${String(mod.slides.length).padStart(2, '0')}`;
  document.getElementById("reader-slide-title").textContent = slide.title;
  document.getElementById("reader-slide-text").textContent = slide.content;
  document.getElementById("reader-slide-highlight").textContent = slide.highlight;
  
  // Renders slide bullets list
  const bulletContainer = document.getElementById("reader-slide-bullets");
  bulletContainer.innerHTML = "";
  slide.bullets.forEach(txt => {
    const li = document.createElement("li");
    li.className = "slide-bullet-item";
    li.innerHTML = txt;
    bulletContainer.appendChild(li);
  });
  
  // Slide checkbox completion (is overall module complete?)
  const isModuleComplete = !!appState.currentUser.completedModules[mod.id];
  const checkboxWrapper = document.getElementById("reader-complete-toggle");
  if (isModuleComplete) {
    checkboxWrapper.classList.add("checked");
  } else {
    checkboxWrapper.classList.remove("checked");
  }
  
  checkboxWrapper.onclick = function() {
    if (appState.currentUser.completedModules[mod.id]) {
      // Toggle off
      delete appState.currentUser.completedModules[mod.id];
    } else {
      // Toggle on
      appState.currentUser.completedModules[mod.id] = true;
      checkboxWrapper.classList.add("checked");
    }
    saveSessionToStorage();
    renderDashboard(); // re-evaluates stats
    
    // Rerender state in viewer
    if (appState.currentUser.completedModules[mod.id]) {
      checkboxWrapper.classList.add("checked");
    } else {
      checkboxWrapper.classList.remove("checked");
    }
  };
  
  // Set navigation buttons state
  const prevBtn = document.getElementById("btn-reader-prev");
  const nextBtn = document.getElementById("btn-reader-next");
  
  prevBtn.disabled = appState.activeSlideIndex === 0;
  
  if (appState.activeSlideIndex === mod.slides.length - 1) {
    nextBtn.innerHTML = `Terminar Módulo 🗹`;
    nextBtn.className = "btn-slide-nav primary";
  } else {
    nextBtn.innerHTML = `Siguiente ➔`;
    nextBtn.className = "btn-slide-nav";
  }
  
  // Prev button handler
  prevBtn.onclick = function() {
    if (appState.activeSlideIndex > 0) {
      appState.activeSlideIndex--;
      saveReaderProgress();
      renderModuleViewer();
    }
  };
  
  // Next button handler
  nextBtn.onclick = function() {
    if (appState.activeSlideIndex < mod.slides.length - 1) {
      appState.activeSlideIndex++;
      saveReaderProgress();
      renderModuleViewer();
    } else {
      // Finished all slides, auto mark complete
      appState.currentUser.completedModules[mod.id] = true;
      appState.currentUser.moduleProgress[mod.id] = mod.slides.length;
      saveSessionToStorage();
      window.location.hash = "#dashboard";
    }
  };
}

function saveReaderProgress() {
  const currentSaved = appState.currentUser.moduleProgress[appState.activeModuleId] || 0;
  // Save max reading progress reached
  if (appState.activeSlideIndex > currentSaved) {
    appState.currentUser.moduleProgress[appState.activeModuleId] = appState.activeSlideIndex;
    saveSessionToStorage();
  }
}

// --- EXAM STATE ENGINE ---

function setupNewExam() {
  // Reset exam structure
  appState.exam.inProgress = true;
  appState.exam.timeLeft = 1200; // 20 minutes
  appState.exam.currentQuestion = 0;
  
  // Select 20 questions randomly or take official list
  // Let's shuffle and take 20 questions
  const shuffled = [...DATABASE.examQuestions].sort(() => 0.5 - Math.random());
  appState.exam.questions = shuffled.slice(0, 20);
  appState.exam.answers = new Array(20).fill(null);
  
  // Setup timer tick
  if (appState.exam.timerInterval) clearInterval(appState.exam.timerInterval);
  appState.exam.timerInterval = setInterval(tickExamTimer, 1000);
  
  window.location.hash = "#examen";
}

function tickExamTimer() {
  if (!appState.exam.inProgress) {
    clearInterval(appState.exam.timerInterval);
    return;
  }
  
  appState.exam.timeLeft--;
  
  // Update UI timer values
  const minutes = Math.floor(appState.exam.timeLeft / 60);
  const seconds = appState.exam.timeLeft % 60;
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  const timerContainer = document.getElementById("exam-timer-display");
  if (timerContainer) {
    timerContainer.textContent = timeStr;
    
    // Turn red if below 3 minutes (180s)
    const timerWrapper = document.getElementById("exam-timer-wrapper");
    if (appState.exam.timeLeft < 180) {
      timerWrapper.classList.add("danger-time");
    } else {
      timerWrapper.classList.remove("danger-time");
    }
  }
  
  if (appState.exam.timeLeft <= 0) {
    clearInterval(appState.exam.timerInterval);
    appState.exam.inProgress = false;
    alert("¡Se ha agotado el tiempo de examen!");
    evaluateAndSubmitExam();
  }
}

// 5. Exam Simulator Screen
function renderExamSimulator() {
  if (!appState.exam.inProgress) {
    window.location.hash = "#dashboard";
    return;
  }
  
  const exam = appState.exam;
  const qIndex = exam.currentQuestion;
  const question = exam.questions[qIndex];
  
  // Update progress bar
  const progressPercent = Math.round(((qIndex) / exam.questions.length) * 100);
  document.getElementById("exam-bar-fill").style.width = `${progressPercent}%`;
  document.getElementById("exam-q-counter-text").textContent = `Pregunta ${qIndex + 1} de ${exam.questions.length}`;
  
  // Render question text
  document.getElementById("exam-q-text").textContent = question.question;
  
  // Render option list
  const optionList = document.getElementById("exam-options-container");
  optionList.innerHTML = "";
  
  const letters = ["A", "B", "C", "D"];
  question.options.forEach((optText, optIdx) => {
    const isSelected = exam.answers[qIndex] === optIdx;
    
    const card = document.createElement("div");
    card.className = `option-item ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
      <span class="option-letter">${letters[optIdx]}</span>
      <span class="option-text">${optText}</span>
    `;
    
    card.onclick = function() {
      // Toggle selection or change it
      if (exam.answers[qIndex] === optIdx) {
        exam.answers[qIndex] = null; // deselect
      } else {
        exam.answers[qIndex] = optIdx;
      }
      renderExamSimulator(); // re-evaluates style
    };
    
    optionList.appendChild(card);
  });
  
  // Render bottom navigator sheet cells
  const sheetGrid = document.getElementById("exam-sheet-grid");
  sheetGrid.innerHTML = "";
  
  exam.questions.forEach((_, idx) => {
    const cell = document.createElement("div");
    let cName = "sheet-cell";
    if (exam.answers[idx] !== null) cName += " answered";
    if (exam.currentQuestion === idx) cName += " current";
    
    cell.className = cName;
    cell.textContent = idx + 1;
    cell.onclick = function() {
      exam.currentQuestion = idx;
      renderExamSimulator();
    };
    sheetGrid.appendChild(cell);
  });
  
  // Navigator actions (Prev/Next/Submit)
  const prevBtn = document.getElementById("btn-exam-prev");
  const nextBtn = document.getElementById("btn-exam-next");
  const submitBtn = document.getElementById("btn-exam-submit");
  
  prevBtn.disabled = qIndex === 0;
  
  if (qIndex === exam.questions.length - 1) {
    nextBtn.classList.add("d-none");
    submitBtn.classList.remove("d-none");
  } else {
    nextBtn.classList.remove("d-none");
    submitBtn.classList.add("d-none");
  }
  
  prevBtn.onclick = function() {
    if (exam.currentQuestion > 0) {
      exam.currentQuestion--;
      renderExamSimulator();
    }
  };
  
  nextBtn.onclick = function() {
    if (exam.currentQuestion < exam.questions.length - 1) {
      exam.currentQuestion++;
      renderExamSimulator();
    }
  };
  
  submitBtn.onclick = function() {
    showExamConfirmModal();
  };
}

function showExamConfirmModal() {
  // Count unanswered questions
  const unansweredCount = appState.exam.answers.filter(ans => ans === null).length;
  
  const overlay = document.createElement("div");
  overlay.className = "exam-modal-overlay";
  overlay.id = "exam-confirm-modal";
  
  overlay.innerHTML = `
    <div class="exam-modal-card">
      <div class="modal-icon">⚠️</div>
      <h3 class="modal-title">¿Finalizar el Examen?</h3>
      <p class="modal-desc">
        ${unansweredCount > 0 
          ? `Tienes <strong>${unansweredCount} preguntas en blanco</strong>.` 
          : "Has respondido a todas las preguntas."}
        <br>Una vez enviado, no podrás modificar las respuestas.
      </p>
      <div class="modal-btn-row">
        <button class="btn-modal cancel" id="btn-modal-cancel">Volver al Test</button>
        <button class="btn-modal confirm" id="btn-modal-confirm">Sí, Entregar</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  document.getElementById("btn-modal-cancel").onclick = function() {
    document.body.removeChild(overlay);
  };
  
  document.getElementById("btn-modal-confirm").onclick = function() {
    document.body.removeChild(overlay);
    evaluateAndSubmitExam();
  };
}

function evaluateAndSubmitExam() {
  clearInterval(appState.exam.timerInterval);
  appState.exam.inProgress = false;
  
  let correctCount = 0;
  let incorrectCount = 0;
  let blankCount = 0;
  
  // Detailed review objects for the results page
  const reviewQuestions = [];
  
  appState.exam.questions.forEach((q, idx) => {
    const userAns = appState.exam.answers[idx];
    const isCorrect = userAns === q.correctAnswer;
    
    if (userAns === null) {
      blankCount++;
    } else if (isCorrect) {
      correctCount++;
    } else {
      incorrectCount++;
    }
    
    reviewQuestions.push({
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      userAnswer: userAns,
      isCorrect: isCorrect,
      explanation: q.explanation
    });
  });
  
  // Calculate Official CAP score
  // Correct = +1 point, Incorrect = -0.5 points, Blank = 0 points.
  // Maximum achievable = 20 points.
  // Passing score is 10 points or more (equivalent to 50% grade).
  const rawScore = correctCount * 1.0 - incorrectCount * 0.5;
  const finalScore = Math.max(0, parseFloat(rawScore.toFixed(2))); // limit lower bound to 0
  const isPassed = finalScore >= 10.0;
  
  // Format current date
  const dateOptions = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  const formattedDate = new Date().toLocaleDateString('es-ES', dateOptions);
  
  const examResult = {
    date: formattedDate,
    score: finalScore,
    correct: correctCount,
    incorrect: incorrectCount,
    blank: blankCount,
    passed: isPassed,
    reviews: reviewQuestions // store for immediate review screen loading
  };
  
  // Save to user profile
  appState.currentUser.examScores.unshift(examResult); // add to top of history
  saveSessionToStorage();
  
  // Redirect to results view
  appState.latestResult = examResult;
  window.location.hash = "#resultados";
}

// 6. Results & Review Screen
function renderResultsViewer() {
  const result = appState.latestResult;
  if (!result) {
    window.location.hash = "#dashboard";
    return;
  }
  
  // Setup Summary Card
  const scoreCircle = document.getElementById("results-circle");
  const badge = document.getElementById("results-badge-pass-fail");
  const heading = document.getElementById("results-hdr-text");
  const desc = document.getElementById("results-desc-text");
  
  // Reset styles
  scoreCircle.className = "results-score-circle";
  badge.className = "results-badge";
  
  document.getElementById("results-score-num").textContent = result.score;
  document.getElementById("res-stat-correct").textContent = result.correct;
  document.getElementById("res-stat-incorrect").textContent = result.incorrect;
  document.getElementById("res-stat-blank").textContent = result.blank;
  
  // Show / Hide Certificate button
  const certBtn = document.getElementById("btn-view-certificate");
  
  if (result.passed) {
    scoreCircle.classList.add("passed");
    badge.classList.add("passed");
    badge.textContent = "✔ APROBADO";
    heading.textContent = "¡Enhorabuena, has superado el test!";
    desc.textContent = `Has obtenido una puntuación de ${result.score} sobre 20. Cumples con las exigencias del Certificado de Aptitud Profesional (CAP).`;
    certBtn.classList.remove("d-none");
  } else {
    scoreCircle.classList.add("failed");
    badge.classList.add("failed");
    badge.textContent = "✘ SUSPENSO";
    heading.textContent = "No has superado el simulacro";
    desc.textContent = `Tu puntuación ha sido de ${result.score} sobre 20. Recuerda que los fallos penalizan (-0.5). Necesitas obtener al menos 10 puntos para aprobar.`;
    certBtn.classList.add("d-none");
  }
  
  // Render Detailed Review Section
  const reviewContainer = document.getElementById("results-review-container");
  reviewContainer.innerHTML = "";
  
  const letters = ["A", "B", "C", "D"];
  result.reviews.forEach((rev, idx) => {
    let statusPillHTML = "";
    if (rev.userAnswer === null) {
      statusPillHTML = `<span class="review-status-pill blank">En Blanco</span>`;
    } else if (rev.isCorrect) {
      statusPillHTML = `<span class="review-status-pill correct">Correcta</span>`;
    } else {
      statusPillHTML = `<span class="review-status-pill incorrect">Incorrecta</span>`;
    }
    
    const card = document.createElement("div");
    card.className = "review-question-card";
    
    let optionsHTML = "";
    rev.options.forEach((optText, optIdx) => {
      let extraClass = "";
      if (optIdx === rev.correctAnswer) extraClass = "correct-answer";
      else if (optIdx === rev.userAnswer) extraClass = "user-selected";
      
      optionsHTML += `
        <div class="review-option-item ${extraClass}">
          <strong>${letters[optIdx]}</strong> ${optText}
        </div>
      `;
    });
    
    card.innerHTML = `
      <div class="review-question-status-header">
        <span>Pregunta ${idx + 1}</span>
        ${statusPillHTML}
      </div>
      <div class="review-stem">${rev.question}</div>
      <div class="review-options">
        ${optionsHTML}
      </div>
      <div class="review-explanation">
        <strong>Explicación:</strong> ${rev.explanation}
      </div>
    `;
    
    reviewContainer.appendChild(card);
  });
  
  // Set up button actions
  document.getElementById("btn-results-retry").onclick = function() {
    setupNewExam();
  };
  
  document.getElementById("btn-results-dashboard").onclick = function() {
    window.location.hash = "#dashboard";
  };
  
  certBtn.onclick = function() {
    showCertificateModal(result);
  };
}

// 7. Certificate modal overlay display
function showCertificateModal(result) {
  const overlay = document.createElement("div");
  overlay.className = "certificate-overlay";
  overlay.id = "certificate-modal";
  
  // Format printed date
  const cleanDate = result.date.split(" a las")[0];
  
  overlay.innerHTML = `
    <div class="certificate-wrapper">
      <div class="cert-seal">Travel Seal</div>
      <div class="cert-logo-wrapper">
        <img class="cert-logo" src="./assets/logo.png" alt="Travel Driver Logo" onerror="this.src='https://placehold.co/180x50/0B1B3D/FFFFFF?text=TRAVEL+DRIVER'">
      </div>
      <h2 class="cert-title-primary">Certificado de Aprovechamiento</h2>
      <h4 class="cert-subtitle">Travel Driver Academy</h4>
      <p class="cert-body-p">Por cuanto se certifica que el alumno/a:</p>
      <div class="cert-student-name">${appState.currentUser.fullname}</div>
      <p class="cert-text-detail">
        Ha cursado y superado satisfactoriamente los contenidos teórico-prácticos correspondientes al temario de <strong>${DATABASE.courseName}</strong> y aprobado el simulacro global con una calificación final de <strong>${result.score} / 20 puntos</strong>.
      </p>
      
      <div class="cert-signatures">
        <div class="cert-sign-col">
          <span class="cert-sign-img">Francisco Ruiz</span>
          <span class="cert-sign-title">Director de Formación</span>
        </div>
        <div class="cert-sign-col">
          <span class="cert-sign-img">${cleanDate}</span>
          <span class="cert-sign-title">Fecha de Expedición</span>
        </div>
      </div>
      
      <div class="cert-close-btn-container">
        <button class="btn-cert-action close" id="btn-cert-close">Cerrar</button>
        <button class="btn-cert-action print" id="btn-cert-print">Imprimir Certificado</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  document.getElementById("btn-cert-close").onclick = function() {
    document.body.removeChild(overlay);
  };
  
  document.getElementById("btn-cert-print").onclick = function() {
    window.print();
  };
}

// --- GLOBAL EVENT LISTENERS & STARTUP ---

window.addEventListener("DOMContentLoaded", () => {
  // Load mock data and profile state
  loadStateFromStorage();
  
  // Theme Toggle Button Event
  const themeToggle = document.getElementById("btn-theme-toggle");
  themeToggle.addEventListener("click", () => {
    if (appState.theme === "light") {
      appState.theme = "dark";
      document.body.classList.add("dark");
    } else {
      appState.theme = "light";
      document.body.classList.remove("dark");
    }
    localStorage.setItem("td_theme", appState.theme);
  });
  
  // Navigation back buttons
  document.getElementById("btn-back-dashboard").onclick = () => {
    window.location.hash = "#dashboard";
  };
  document.getElementById("btn-hdr-logout").onclick = () => {
    appState.currentUser = null;
    saveSessionToStorage();
    window.location.hash = "#login";
  };
  
  // Setup exam click from sidebar CTA
  document.getElementById("btn-sidebar-start-exam").onclick = () => {
    setupNewExam();
  };
  
  // Switch auth prompts links
  document.getElementById("link-to-register").onclick = () => {
    window.location.hash = "#registro";
  };
  document.getElementById("link-to-login").onclick = () => {
    window.location.hash = "#login";
  };
  
  // Default routing setup
  window.addEventListener("hashchange", handleHashRoute);
  handleHashRoute();
});
