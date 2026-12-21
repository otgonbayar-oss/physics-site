/* B.5 Current and circuits – theory notes.
   Drift speed and Kirchhoff's laws add material from Cambridge International
   AS & A Level Physics (2nd ed.), topics 19–20. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['B.5'] = {
    t: T('Гүйдэл ба хэлхээ', 'Current and circuits'),
    intro: T(
      'Цахилгаан гүйдэл нь цэнэг зөөгчдийн урсгал юм. Энэ бүлэгт гүйдэл, потенциалын ялгавар, эсэргүүцэл ба хувийн эсэргүүцэл, Омын хууль, цахилгаан чадал, резисторыг цуваа ба зэрэгцээ холбох, цахилгаан хөдөлгөгч хүч ба дотоод эсэргүүцэл, потенциал хуваагчийг судална.',
      'Electric current is a flow of charge carriers. This unit covers current, potential difference, resistance and resistivity, Ohm\'s law, electrical power, resistors in series and parallel, emf and internal resistance, and potential dividers.'
    ),
    know: [
      T('цэнэг зөөгчдийн урсгал гүйдэл I-г үүсгэнэ, I = Δq/Δt; тогтмол гүйдэл', 'a flow of charge carriers is an electric current, I = Δq/Δt; direct current'),
      T('потенциалын ялгавар нь нэгж эерэг цэнэгийг зөөхөд хийх ажил, V = W/q', 'potential difference is the work done per unit positive charge, V = W/q'),
      T('Омын хууль, эсэргүүцэл ба хувийн эсэргүүцлийн тодорхойлолт; резисторын халалт', 'Ohm\'s law, resistance and resistivity; heating in resistors'),
      T('химийн ба нарны элемент; ЦХХ ε ба дотоод эсэргүүцэл r', 'chemical and solar cells; emf ε and internal resistance r'),
      T('хувьсах резистор: термистор, гэрэл мэдрэгч резистор (LDR), потенциометр', 'variable resistors: thermistors, LDRs and potentiometers')
    ],
    skills: [
      T('ЦХХ ба потенциалын ялгаврыг ялгах', 'distinguish between emf and potential difference'),
      T('хэлхээний схем зурах, унших (идеал ба идеал бус хэмжүүр)', 'draw and read circuit diagrams (ideal and non-ideal meters)'),
      T('дамжуулагч ба тусгаарлагчийг цэнэг зөөгчөөр тайлбарлах; эсэргүүцлийн микро шалтгаан', 'explain conductors and insulators via charge carriers; the microscopic origin of resistance'),
      T('омын ба омын бус төхөөрөмжийн V–I график', 'ohmic and non-ohmic V–I graphs'),
      T('R = V/I, ρ = RA/L, P = IV = I²R = V²/R, ε = I(R + r) тэгшитгэлээр бодох; цуваа, зэрэгцээ холболт', 'use R = V/I, ρ = RA/L, P = IV = I²R = V²/R and ε = I(R + r); combine resistors in series and parallel')
    ],
    sections: [
      {
        id: 'current',
        t: T('Цахилгаан гүйдэл ба цэнэг', 'Electric current and charge'),
        blocks: [
          P('Цахилгаан гүйдэл хатуу, шингэн, хий, вакуумд ч үүсч болно. Металлд тогтсон эерэг ионуудын дундуур чөлөөт электронууд хөдөлж гүйдэл үүсгэнэ. Электролитод эерэг ба сөрөг ионууд эсрэг тийш хөдөлнө.',
            'Current can exist in solids, liquids, gases and a vacuum. In a metal, free electrons move between fixed positive ions. In an electrolyte, positive and negative ions move in opposite directions.'),
          D(T('Гүйдэл', 'Current'),
            'Нэгж хугацаанд огтлолоор өнгөрөх цэнэг: I = Δq/Δt. Нэгж ампер (A) нь SI-ийн үндсэн нэгж. 1 кулон (C) нь 1 A гүйдлийн үед 1 с-д өнгөрөх цэнэг (1 C = 1 A s).',
            'The charge passing a point per unit time: I = Δq/Δt. The ampere (A) is an SI base unit. One coulomb (C) is the charge passed by 1 A in 1 s (1 C = 1 A s).'),
          P('Уламжлалт гүйдлийн чиглэл нь эерэг цэнэгийн хөдлөх чиглэл буюу эх үүсвэрийн эерэг туйлаас сөрөг рүү. Металлд электронууд эсрэг чиглэлд хөдөлдөг. Тогтмол гүйдэл (dc) нь цэнэг нэг чиглэлд урсах гүйдэл.',
            'Conventional current flows the way positive charge would move, from the positive terminal to the negative. In metals the electrons actually move the other way. Direct current (dc) flows in one direction only.'),
          E(
            [T('Гүйдэл', 'Current'), 'I = Δq / Δt'],
            [T('Шилжилтийн хурд (Cambridge)', 'Drift speed (Cambridge)'), 'I = nAvq']
          ),
          P('Нэмэлт (Cambridge номоос): n – нэгж эзэлхүүн дэх цэнэг зөөгчийн тоо, A – огтлолын талбай, v – цэнэг зөөгчдийн дундаж шилжилтийн (drift) хурд, q – нэг зөөгчийн цэнэг. Металлд n маш их тул шилжилтийн хурд ердөө мм/с-ийн эрэмбэтэй. Хагас дамжуулагчид n бага тул ижил гүйдэлд v их байна.',
            'Extra (from the Cambridge book): n is the number of charge carriers per unit volume, A the cross-sectional area, v the mean drift speed of the carriers and q the charge on each. In metals n is huge, so the drift speed is only about a millimetre per second. Semiconductors have small n, so v is larger for the same current.'),
          D(T('Дамжуулагч ба тусгаарлагч', 'Conductors and insulators'),
            'Дамжуулагчид чөлөөтэй хөдлөх цэнэг зөөгч (металлд электрон) олон байна. Тусгаарлагчид электронууд атомдаа холбоостой тул чөлөөт цэнэг зөөгч бараг байхгүй.',
            'Conductors have many charge carriers that can move freely (electrons in metals). In insulators the electrons are bound to their atoms, so there are almost no free carriers.')
        ]
      },
      {
        id: 'pd',
        t: T('Потенциалын ялгавар ба ЦХХ', 'Potential difference and emf'),
        blocks: [
          D(T('Потенциалын ялгавар V', 'Potential difference V'),
            'Хоёр цэгийн хооронд нэгж эерэг цэнэгийг зөөхөд хийгдэх ажил (цэнэгээс хэлхээний элемент рүү шилжих энерги): V = W/q. 1 V = 1 J C⁻¹.',
            'The work done per unit positive charge in moving it between two points (energy passed from the charge to a component): V = W/q. 1 V = 1 J C⁻¹.'),
          D(T('Цахилгаан хөдөлгөгч хүч ε (ЦХХ)', 'Electromotive force ε (emf)'),
            'Эх үүсвэр нэгж цэнэгт өгөх энерги (химийн, гэрлийн гэх мэт энергийг цахилгаан болгох). Хүч биш, нэгж нь вольт.',
            'The energy the source gives to each unit of charge (turning chemical, light or other energy into electrical). It is not a force; its unit is the volt.'),
          P('Ялгаа: ЦХХ-ийн үед энерги бусад хэлбэрээс цахилгаан руу шилждэг; потенциалын ялгаврын үед цахилгаан энерги бусад хэлбэр (дулаан, гэрэл …) рүү шилждэг.',
            'The difference: with emf, energy is transferred into electrical form; with potential difference, electrical energy is transferred out into other forms (heat, light …).'),
          L(
            T('Идеал вольтметр хязгааргүй эсэргүүцэлтэй (гүйдэл авахгүй), элементтэй зэрэгцээ холбоно.', 'An ideal voltmeter has infinite resistance (draws no current) and is connected in parallel.'),
            T('Идеал амперметр тэг эсэргүүцэлтэй, элементтэй цуваа холбоно.', 'An ideal ammeter has zero resistance and is connected in series.'),
            T('Идеал бус хэмжүүр хэлхээг өөрчилдөг: вольтметр гүйдэл авч, амперметр потенциалын уналт үүсгэнэ.', 'Non-ideal meters disturb the circuit: a voltmeter draws current and an ammeter takes a share of the p.d.')
          )
        ]
      },
      {
        id: 'resistance',
        t: T('Эсэргүүцэл, Омын хууль ба хувийн эсэргүүцэл', 'Resistance, Ohm\'s law and resistivity'),
        blocks: [
          E(
            [T('Эсэргүүцэл', 'Resistance'), 'R = V / I'],
            [T('Хувийн эсэргүүцэл', 'Resistivity'), 'ρ = RA / L'],
            [T('Чадал', 'Power'), 'P = IV = I²R = V² / R']
          ),
          D(T('Омын хууль', 'Ohm\'s law'),
            'Физик нөхцөл (температур г.м.) тогтмол үед дамжуулагч дахь гүйдэл түүний үзүүр дээрх потенциалын ялгавартай шууд пропорциональ: V ∝ I. Үүнийг биелүүлдэг төхөөрөмжийг омын төхөөрөмж гэнэ.',
            'The current in a conductor is directly proportional to the potential difference across it, provided the physical conditions (such as temperature) stay the same: V ∝ I. A component that obeys this is ohmic.'),
          F('iv', T('V–I шинж чанар: омын резистор, чийдэнгийн утас, диод', 'I–V characteristics: ohmic resistor, filament lamp, diode')),
          L(
            T('Тогтмол температуртай металл: шулуун, эх цэгээр дайрна (омын).', 'Metal at constant temperature: a straight line through the origin (ohmic).'),
            T('Чийдэнгийн утас: гүйдэл ихсэхэд халж, эсэргүүцэл нь өсөх тул график муруйна.', 'Filament lamp: it heats up as the current rises, its resistance increases and the graph curves.'),
            T('Диод: нэг чиглэлд, тодорхой хүчдэлээс дээш л гүйдэл нэвтрүүлнэ.', 'Diode: conducts in one direction only, above a threshold voltage.')
          ),
          D(T('Эсэргүүцлийн микро шалтгаан', 'Microscopic origin of resistance'),
            'Хөдөлж буй электронууд металлын хэлбэлзэж буй ионуудтай мөргөлдөж энергиэ алдана; энэ энерги дулаан болно. Температур өсөхөд ионы хэлбэлзэл ихсэж, мөргөлдөөн олширч металлын эсэргүүцэл ихэснэ.',
            'Moving electrons collide with the vibrating metal ions and lose energy, which becomes heat. At higher temperature the ions vibrate more, collisions are more frequent and the metal\'s resistance rises.'),
          P('Ижил огтлолтой дамжуулагчийн эсэргүүцэл уртад шууд, огтлолын талбайд урвуу пропорциональ, мөн материалын хувийн эсэргүүцэл ρ-оос (Ω m) хамаарна. ρ нь хэлбэрээс хамаарахгүй, материалын шинж.',
            'A uniform conductor\'s resistance is proportional to its length, inversely proportional to its cross-sectional area and depends on the resistivity ρ (Ω m) of the material. ρ is a property of the material, not of its shape.'),
          EX(T('Харандааны бал 4.0 × 10⁻⁵ Ω m хувийн эсэргүүцэлтэй, 80 мм урт, 1.4 мм диаметртэй. Эсэргүүцлийг ол.',
               'A pencil lead has resistivity 4.0 × 10⁻⁵ Ω m, length 80 mm and diameter 1.4 mm. Find its resistance.'), [
            T('A = π(0.70 × 10⁻³)² = 1.54 × 10⁻⁶ m²', 'A = π(0.70 × 10⁻³)² = 1.54 × 10⁻⁶ m²'),
            T('R = ρL/A = 4.0 × 10⁻⁵ × 0.080 / 1.54 × 10⁻⁶ ≈ 2.1 Ω', 'R = ρL/A = 4.0 × 10⁻⁵ × 0.080 / 1.54 × 10⁻⁶ ≈ 2.1 Ω')
          ]),
          EX(T('110 V-т 500 W чадалтай халаагуурыг андуурч 220 V-т залгав. Чадал хэд болох вэ (эсэргүүцэл тогтмол)?',
               'A heater rated 500 W at 110 V is plugged into 220 V by mistake. What is its power (constant resistance)?'), [
            T('R = V²/P = 110² / 500 = 24.2 Ω', 'R = V²/P = 110² / 500 = 24.2 Ω'),
            T('P = 220² / 24.2 = 2000 W: хүчдэл 2 дахин → чадал 4 дахин', 'P = 220² / 24.2 = 2000 W: double the voltage → four times the power')
          ])
        ]
      },
      {
        id: 'combine',
        t: T('Резисторын холболт ба Кирхгофын хуулиуд', 'Combining resistors and Kirchhoff\'s laws'),
        blocks: [
          E(
            [T('Цуваа', 'Series'), 'R = R₁ + R₂ + R₃ + …'],
            [T('Зэрэгцээ', 'Parallel'), '1/R = 1/R₁ + 1/R₂ + 1/R₃ + …'],
            [T('Хоёр резистор зэрэгцээ', 'Two in parallel'), 'R = R₁R₂ / (R₁ + R₂)']
          ),
          L(
            T('Цуваа: гүйдэл бүх элементэд ижил, хүчдэл хуваагдана.', 'Series: the same current flows through each component and the p.d. is shared.'),
            T('Зэрэгцээ: хүчдэл бүх салаанд ижил, гүйдэл хуваагдана. Нийт эсэргүүцэл хамгийн бага резистороос ч бага.', 'Parallel: each branch has the same p.d. and the current divides. The total is less than the smallest resistor.'),
            T('Хоёр ижил резистор зэрэгцээ холбоход нийт эсэргүүцэл нэгийнхээ хагас.', 'Two identical resistors in parallel have half the resistance of one.')
          ),
          P('Нийлмэл хэлхээг цэвэр цуваа эсвэл цэвэр зэрэгцээ хэсгүүдэд хувааж, хэсэг бүрийн эсэргүүцлийг олоод аажмаар нэгтгэнэ.',
            'Break a complex network into parts that are purely series or purely parallel, find each part\'s resistance and combine them step by step.'),
          D(T('Кирхгофын 1-р хууль (Cambridge)', 'Kirchhoff\'s first law (Cambridge)'),
            'Зангилаа руу орох гүйдлийн нийлбэр түүнээс гарах гүйдлийн нийлбэртэй тэнцүү. Энэ бол цэнэг хадгалагдах хууль.',
            'The total current into a junction equals the total current out of it. This is conservation of charge.'),
          D(T('Кирхгофын 2-р хууль (Cambridge)', 'Kirchhoff\'s second law (Cambridge)'),
            'Аливаа битүү хүрээнд ЦХХ-ийн нийлбэр потенциалын уналтын (IR) нийлбэртэй тэнцүү. Энэ бол энерги хадгалагдах хууль.',
            'Around any closed loop, the sum of the emfs equals the sum of the potential drops (IR). This is conservation of energy.')
        ]
      },
      {
        id: 'cells',
        t: T('Эх үүсвэр ба дотоод эсэргүүцэл', 'Cells and internal resistance'),
        blocks: [
          P('Химийн элемент (батерей) нь химийн энергийг, нарны элемент нь гэрлийн энергийг цахилгаан болгоно. Бодит эх үүсвэр дотоод эсэргүүцэл r-тэй тул гүйдэл гүйхэд түүний дотор энерги алдагдаж, клеммийн хүчдэл ЦХХ-ээс бага болно.',
            'A chemical cell turns chemical energy into electrical energy; a solar cell turns light energy into electrical energy. A real cell has internal resistance r, so when current flows some energy is lost inside it and the terminal p.d. is less than the emf.'),
          E(
            [T('ЦХХ ба дотоод эсэргүүцэл', 'Emf and internal resistance'), 'ε = I(R + r)'],
            [T('Клеммийн хүчдэл', 'Terminal p.d.'), 'V = ε − Ir']
          ),
          P('V-г I-ийн эсрэг зурахад шулуун гарна: босоо тэнхлэгтэй огтлолцох цэг нь ε, налуу нь −r. Гүйдэл гүйхгүй (задгай хэлхээ) үед клеммийн хүчдэл ЦХХ-тэй тэнцүү.',
            'A graph of V against I is a straight line: the intercept on the V axis is ε and the gradient is −r. With no current (open circuit) the terminal p.d. equals the emf.'),
          TB([T('Эх үүсвэр', 'Source'), T('Давуу тал', 'Advantages'), T('Сул тал', 'Disadvantages')], [
            [T('Химийн элемент', 'Chemical cell'), T('зөөврийн, бэлэн, тогтвортой ЦХХ', 'portable, ready to use, steady emf'), T('цэнэг дуусна, хаягдал нь орчныг бохирдуулна', 'runs out, waste harms the environment')],
            [T('Нарны элемент', 'Solar cell'), T('сэргээгдэх, ажиллагааны зардал бага', 'renewable, cheap to run'), T('гэрлээс хамаарна, АҮК бага, талбай их шаардана', 'depends on light, low efficiency, needs a large area')]
          ]),
          EX(T('ЦХХ 6.0 V, дотоод эсэргүүцэл 0.50 Ω-той батарейд 2.5 Ω резистор залгав. Гүйдэл ба клеммийн хүчдэлийг ол.',
               'A 6.0 V cell with internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. Find the current and the terminal p.d.'), [
            T('I = ε / (R + r) = 6.0 / 3.0 = 2.0 A', 'I = ε / (R + r) = 6.0 / 3.0 = 2.0 A'),
            T('V = ε − Ir = 6.0 − 2.0 × 0.50 = 5.0 V', 'V = ε − Ir = 6.0 − 2.0 × 0.50 = 5.0 V')
          ])
        ]
      },
      {
        id: 'divider',
        t: T('Потенциал хуваагч ба мэдрэгч', 'Potential dividers and sensors'),
        blocks: [
          P('Цуваа холбосон хоёр резистор эх үүсвэрийн хүчдэлийг эсэргүүцлийнхээ харьцаагаар хуваана.',
            'Two resistors in series share the supply voltage in the ratio of their resistances.'),
          E([T('Потенциал хуваагч', 'Potential divider'), T('V₁ = R₁ / (R₁ + R₂) × V_эх', 'V₁ = R₁ / (R₁ + R₂) × V_supply')]),
          L(
            T('Термистор (NTC): температур өсөхөд эсэргүүцэл буурна.', 'Thermistor (NTC): resistance falls as temperature rises.'),
            T('Гэрэл мэдрэгч резистор (LDR): гэрэл ихсэхэд эсэргүүцэл буурна.', 'Light-dependent resistor (LDR): resistance falls as light intensity rises.'),
            T('Потенциометр: гулсагчтай резистор; элементийн хүчдэлийг тэгээс бүтэн хүчдэл хүртэл өөрчилж чадна. Цуваа холбосон хувьсах резистор хүчдэлийг тэг хүртэл бууруулж чаддаггүй.', 'Potentiometer: a resistor with a slider; it can vary a component\'s p.d. from zero to the full supply. A variable resistor in series cannot bring the p.d. down to zero.')
          ),
          P('Термистор эсвэл LDR-ийг потенциал хуваагчийн нэг резистор болговол температур эсвэл гэрлээс хамаарч гаралтын хүчдэл өөрчлөгдөх мэдрэгч хэлхээ болно.',
            'Using a thermistor or LDR as one resistor in a potential divider makes a sensor whose output voltage changes with temperature or light.'),
          TIP('Потенциал хуваагчийн асуултад чанарын ба тоон хоёр хэлбэр гарна. Аль резистор дээр хүчдэлийг хэмжиж байгааг сайн хар: эсэргүүцэл нь ихэссэн резистор хүчдэлийн их хувийг авна.',
            'Potential-divider questions can be qualitative or quantitative. Check which resistor the output is taken across: the resistor whose resistance increases takes a larger share of the voltage.')
        ]
      }
    ]
  };
})(window.TH);
