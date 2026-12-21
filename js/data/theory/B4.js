/* B.4 Thermodynamics (HL) – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['B.4'] = {
    t: T('Термодинамик', 'Thermodynamics'),
    hl: true,
    intro: T(
      'Термодинамик нь систем ба түүнийг хүрээлэн буй орчны хоорондох энергийн шилжилтийг судална. Термодинамикийн 1-р хууль энергийн хадгалалтыг, 2-р хууль процессын чиглэл ба энтропийг тодорхойлно. Үүний үр дүнд дулааны хөдөлгүүрийн АҮК-д хязгаар (Карногийн цикл) тогтоно.',
      'Thermodynamics studies energy transfers between a system and its surroundings. The first law expresses energy conservation; the second law sets the direction of processes and introduces entropy. Together they limit the efficiency of heat engines (the Carnot cycle).'
    ),
    know: [
      T('изобар, изотерм, изохор (изоволюметр), адиабат процесс', 'isobaric, isothermal, isovolumetric and adiabatic processes'),
      T('термодинамикийн 1 ба 2-р хууль; энтропийн тодорхойлолтууд', 'the first and second laws of thermodynamics; definitions of entropy'),
      T('цикл процесс, дулааны хөдөлгүүр, Карногийн цикл ба АҮК-ийн дээд хязгаар', 'cyclic processes, heat engines, the Carnot cycle and the maximum efficiency')
    ],
    skills: [
      T('Q = ΔU + W, W = PΔV, ΔU = (3/2)Nk_BΔT-ээр бодлого бодох', 'solve problems with Q = ΔU + W, W = PΔV and ΔU = (3/2)Nk_BΔT'),
      T('2-р хуулийг Клаузиус ба Кельвины томьёоллоор тайлбарлах', 'describe the second law in the Clausius and Kelvin forms'),
      T('энтропийн өөрчлөлтийн бодлого бодох', 'solve problems on entropy change'),
      T('нэг атомт идеал хийн адиабат процесст PV^(5/3) = тогтмол хэрэглэх', 'use PV^(5/3) = constant for adiabatic changes of a monatomic ideal gas'),
      T('дулааны АҮК тооцох', 'calculate thermal efficiency')
    ],
    sections: [
      {
        id: 'first',
        t: T('Термодинамикийн 1-р хууль', 'The first law of thermodynamics'),
        blocks: [
          P('P–V диаграм нь хийн даралт ба эзэлхүүн нэг төлвөөс нөгөөд эсвэл битүү циклээр хэрхэн өөрчлөгдөхийг харуулна. Графикийн доорх талбай нь хийн хийсэн (эсвэл хий дээр хийгдсэн) ажилтай тэнцүү.',
            'A P–V diagram shows how a gas\'s pressure and volume change between states or around a closed cycle. The area under the graph equals the work done by (or on) the gas.'),
          E(
            [T('1-р хууль', 'First law'), 'Q = ΔU + W'],
            [T('Тогтмол даралтад хийх ажил', 'Work at constant pressure'), 'W = PΔV'],
            [T('Нэг атомт идеал хийн дотоод энергийн өөрчлөлт', 'ΔU of a monatomic ideal gas'), 'ΔU = (3/2)Nk_BΔT = (3/2)nRΔT']
          ),
          L(
            T('Q > 0: орчноос систем рүү энерги орсон; Q < 0: системээс гарсан.', 'Q > 0: energy enters the system from the surroundings; Q < 0: energy leaves.'),
            T('W > 0: систем (хий) ажил хийсэн (тэлсэн); W < 0: систем дээр ажил хийгдсэн (шахагдсан).', 'W > 0: work is done BY the system (it expands); W < 0: work is done ON the system (it is compressed).'),
            T('ΔU: дотоод энергийн өөрчлөлт; идеал хийд зөвхөн температураас хамаарна.', 'ΔU: change in internal energy; for an ideal gas it depends only on temperature.')
          ),
          TIP('Бусад номонд тэмдгийн өөр дүрэм (жишээ нь ΔU = Q + W) хэрэглэдэг. IB-д Q = ΔU + W бөгөөд W нь хийн ХИЙСЭН ажил.',
            'Other books use a different sign convention (for example ΔU = Q + W). In IB, Q = ΔU + W, where W is the work done BY the gas.')
        ]
      },
      {
        id: 'processes',
        t: T('Хийн төлөв өөрчлөгдөх процессууд', 'Processes in a gas'),
        blocks: [
          TB([T('Процесс', 'Process'), T('Тогтмол', 'Constant'), T('1-р хууль', 'First law')], [
            [T('Изобар', 'Isobaric'), T('даралт P', 'pressure P'), 'Q = ΔU + PΔV'],
            [T('Изотерм', 'Isothermal'), T('температур T', 'temperature T'), T('ΔU = 0 → Q = W', 'ΔU = 0 → Q = W')],
            [T('Изохор', 'Isovolumetric'), T('эзэлхүүн V', 'volume V'), T('W = 0 → Q = ΔU', 'W = 0 → Q = ΔU')],
            [T('Адиабат', 'Adiabatic'), T('дулаан солилцоогүй', 'no heat exchange'), T('Q = 0 → ΔU = −W', 'Q = 0 → ΔU = −W')]
          ]),
          F('pv', T('P–V диаграм дээрх дөрвөн процесс', 'The four processes on a P–V diagram')),
          P('Адиабат тэлэлтэд хий ажил хийх энергиэ дотоод энергиэсээ авдаг тул хөрнө; адиабат шахалтад халдаг. Адиабат процесс хурдан явагдах эсвэл сайн тусгаарлагдсан үед биелнэ.',
            'In an adiabatic expansion the gas does work using its own internal energy, so it cools; in an adiabatic compression it warms up. Adiabatic changes happen when the process is fast or the system is well insulated.'),
          E(
            [T('Адиабат (нэг атомт идеал хий)', 'Adiabatic (monatomic ideal gas)'), T('PV^(5/3) = тогтмол', 'PV^(5/3) = constant')],
            [T('Идеал хий (ямагт)', 'Ideal gas (always)'), T('PV/T = тогтмол', 'PV/T = constant')]
          ),
          P('P–V диаграм дээр адиабат муруй нь ижил цэгийг дайрсан изотермээс эгц байдаг.',
            'On a P–V diagram an adiabatic curve is steeper than the isotherm through the same point.'),
          EX(T('100 kPa, 313 K-тэй нэг атомт идеал хий адиабатаар тэлж эзэлхүүн нь 1.7 дахин ихсэв. Эцсийн даралт ба температурыг ол.',
               'A monatomic ideal gas at 100 kPa and 313 K expands adiabatically to 1.7 times its volume. Find the final pressure and temperature.'), [
            T('P₂ = P₁(V₁/V₂)^(5/3) = 100 × (1/1.7)^(5/3) ≈ 41 kPa', 'P₂ = P₁(V₁/V₂)^(5/3) = 100 × (1/1.7)^(5/3) ≈ 41 kPa'),
            T('T₂ = T₁ × (P₂V₂)/(P₁V₁) = 313 × 0.413 × 1.7 ≈ 220 K', 'T₂ = T₁ × (P₂V₂)/(P₁V₁) = 313 × 0.413 × 1.7 ≈ 220 K'),
            T('Q = 0, W > 0 тул ΔU = −W < 0: хий хөрнө', 'Q = 0 and W > 0, so ΔU = −W < 0: the gas cools')
          ])
        ]
      },
      {
        id: 'engines',
        t: T('Дулааны хөдөлгүүр ба Карногийн цикл', 'Heat engines and the Carnot cycle'),
        blocks: [
          D(T('Дулааны хөдөлгүүр', 'Heat engine'),
            'Ажлын бодис (хий) цикл процесс хийж, халуун эх үүсвэрээс Q_h энерги авч, нэг хэсгийг нь ажил W болгож, үлдсэн Q_c-г хүйтэн эх үүсвэрт өгдөг төхөөрөмж. Нэг бүтэн циклийн дараа хий анхны төлөвтөө буцна (ΔU = 0).',
            'A device in which a working gas goes round a cycle, taking energy Q_h from a hot reservoir, turning part of it into work W and passing the rest Q_c to a cold reservoir. After a full cycle the gas is back in its starting state (ΔU = 0).'),
          E(
            [T('Циклийн ажил', 'Work per cycle'), 'W = Q_h − Q_c'],
            [T('Дулааны АҮК', 'Thermal efficiency'), 'η = W / Q_h = 1 − Q_c / Q_h'],
            [T('Карногийн АҮК (хамгийн их)', 'Carnot efficiency (maximum)'), 'η_Carnot = 1 − T_c / T_h']
          ),
          P('P–V диаграм дээрх битүү циклийн хүрээлсэн талбай нь нэг циклд хийгдсэн цэвэр ажил юм. Цикл цагийн зүүний дагуу явбал хий цэвэр ажил хийнэ (хөдөлгүүр).',
            'The area enclosed by a cycle on a P–V diagram is the net work done per cycle. A clockwise cycle does net work (an engine).'),
          D(T('Карногийн цикл', 'Carnot cycle'),
            'Хоёр изотерм ба хоёр адиабат процессоос бүрдэх, урвуу (reversible) идеал цикл: T_h-д изотерм тэлэлт → адиабат тэлэлт → T_c-д изотерм шахалт → адиабат шахалт. T_h ба T_c-ийн хооронд ажиллах ямар ч хөдөлгүүр Карногийнхоос өндөр АҮК-тэй байж чадахгүй.',
            'An ideal reversible cycle of two isothermal and two adiabatic processes: isothermal expansion at T_h → adiabatic expansion → isothermal compression at T_c → adiabatic compression. No engine working between T_h and T_c can be more efficient.'),
          TIP('Карногийн томьёонд температурыг заавал кельвинээр орлуул. Жишээ нь 500 K ба 300 K хооронд ажиллах хөдөлгүүрийн АҮК хамгийн ихдээ 1 − 300/500 = 40%.',
            'Use kelvin in the Carnot formula. An engine between 500 K and 300 K can be at most 1 − 300/500 = 40% efficient.')
        ]
      },
      {
        id: 'second',
        t: T('Термодинамикийн 2-р хууль ба энтропи', 'The second law and entropy'),
        blocks: [
          L(
            T('Клаузиусын томьёолол: гаднаас ажил хийхгүйгээр дулаан хүйтэн биеэс халуун руу аяндаа шилжихгүй.', 'Clausius statement: thermal energy cannot flow spontaneously from a colder body to a hotter one without work being done.'),
            T('Кельвины (Жоуль–Кельвин) томьёолол: эх үүсвэрээс авсан энергийг бүхэлд нь ажил болгох боломжгүй (100% АҮК-тэй хөдөлгүүр байхгүй).', 'Kelvin (Joule–Kelvin) statement: energy cannot be taken from a reservoir and turned entirely into work (no engine is 100% efficient).'),
            T('Энтропийн томьёолол: аливаа бодит процесст орчлонгийн энтропи буурахгүй.', 'Entropy statement: in any real process the entropy of the universe does not decrease.')
          ),
          D(T('Энтропи S (макро)', 'Entropy S (macroscopic)'),
            'T температурт ΔQ энерги шингээсэн системийн энтропийн өөрчлөлт ΔS = ΔQ/T (изотермээр эсвэл T бараг тогтмол үед). Нэгж J K⁻¹. Энтропийг системийн эмх замбараагүй байдлын хэмжүүр гэж үздэг.',
            'A system absorbing energy ΔQ at temperature T has an entropy change ΔS = ΔQ/T (for an isothermal transfer, or when T is nearly constant). Unit: J K⁻¹. Entropy is often seen as a measure of disorder.'),
          D(T('Энтропи S (микро, Больцман)', 'Entropy S (microscopic, Boltzmann)'),
            'S = k_B ln Ω, энд Ω нь системийн макро төлөвт харгалзах микро төлвийн (бөөмсийн боломжит байрлалын) тоо. Бөөмсийг байрлуулах боломж олон байх тусам энтропи их.',
            'S = k_B ln Ω, where Ω is the number of microstates (possible particle arrangements) that give the same macrostate. More possible arrangements means more entropy.'),
          E(
            [T('Макро тодорхойлолт', 'Macroscopic definition'), 'ΔS = ΔQ / T'],
            [T('Микро тодорхойлолт', 'Microscopic definition'), 'S = k_B ln Ω']
          ),
          P('Хоёр тодорхойлолт тэнцүү: N бөөм вакуум руу тэлж эзэлхүүн V₁-ээс V₂ болбол Ω₂/Ω₁ = (V₂/V₁)^N, тэгэхээр ΔS = Nk_B ln(V₂/V₁) гарна; энэ нь изотерм тэлэлтийн ΔQ/T-тэй таарна.',
            'The two definitions agree: when N particles expand into a vacuum from V₁ to V₂, Ω₂/Ω₁ = (V₂/V₁)^N, so ΔS = Nk_B ln(V₂/V₁) – the same as ΔQ/T for an isothermal expansion.'),
          P('Урвуу (идеал) процесст орчлонгийн нийт энтропи өөрчлөгдөхгүй; урвуу бус (бодит) процесст нэмэгдэнэ. Системийн нэг хэсгийн энтропи буурч болох ч нийт энтропи өснө.',
            'In a reversible (ideal) process the total entropy of the universe stays the same; in an irreversible (real) process it increases. The entropy of part of a system can fall, but the total rises.'),
          EX(T('0 °C-ийн 0.40 кг мөсийг 20 °C-ийн агаартай тусгаарлагдсан өрөөнд тавив. Мөс бүрэн хайлсан. Мөсний ба мөс+агаарын системийн энтропийн өөрчлөлтийг ол (L_f = 330 kJ kg⁻¹).',
               '0.40 kg of ice at 0 °C is left in an isolated room with air at 20 °C and melts completely. Find the entropy change of the ice and of the ice + air system (L_f = 330 kJ kg⁻¹).'), [
            T('Q = 0.40 × 330 = 132 kJ', 'Q = 0.40 × 330 = 132 kJ'),
            T('ΔS_мөс = 132 000 / 273 ≈ +484 J K⁻¹', 'ΔS_ice = 132 000 / 273 ≈ +484 J K⁻¹'),
            T('ΔS_агаар = −132 000 / 293 ≈ −451 J K⁻¹', 'ΔS_air = −132 000 / 293 ≈ −451 J K⁻¹'),
            T('ΔS_нийт ≈ +33 J K⁻¹ > 0: 2-р хуультай нийцэх урвуу бус процесс', 'ΔS_total ≈ +33 J K⁻¹ > 0: an irreversible process, as the second law requires')
          ])
        ]
      }
    ]
  };
})(window.TH);
