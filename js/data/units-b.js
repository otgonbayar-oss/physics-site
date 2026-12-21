/* Unit page (Бүлэг) data for Theme B, B.1–B.5. Same shape as js/data/units.js.
   Lesson titles follow js/data/lessons.js so the unit and lesson pages match.
   Weeks for B.1 and B.3 come from the home page plan; B.2 is placed between
   them; B.4 (HL) and B.5 have no dates yet. */
(function () {
  function T(mn, en) { return { mn: mn, en: en }; }
  function row(t, d, f, w, k) { return { t: t, d: d, f: typeof f === 'string' ? T(f, f) : f, k: k || 'l', w: w, href: 'Lesson.dc.html' }; }
  var TBC = T('Хуваарь удахгүй', 'Dates to follow'), HL = T('HL', 'HL');

  UNITS['B.1'] = {
    t: T('Дулааны энергийн шилжилт', 'Thermal energy transfers'),
    intro: T('Бодисын бөөмийн загвараар температур, дотоод энерги, фазын шилжилтийг тайлбарлаж, дулаан дамжуулалт, конвекц, цацраг ба хар биеийн цацрагийн хуулиудыг судална.',
      'Use the particle model to explain temperature, internal energy and phase changes, then study conduction, convection, radiation and the black-body laws.'),
    chips: [T('7 хоног 11–12', 'Weeks 11–12'), T('5 хичээл × 55 мин', '5 lessons × 55 min'), T('SL ба HL', 'SL and HL'), T('1 туршилт', '1 practical')],
    lessons: [
      row(T('Бөөмсийн загвар ба температур', 'Particle model and temperature'), T('Хатуу, шингэн, хий; Кельвин шкал; дотоод энерги', 'Solids, liquids, gases; the Kelvin scale; internal energy'), 'T = θ + 273', T('7 хоног 11', 'Week 11')),
      row(T('Хувийн дулаан багтаамж ба фазын шилжилт', 'Specific heat capacity and phase change'), T('Q = mcΔT, Q = mL; халаалтын муруй', 'Q = mcΔT, Q = mL; heating curves'), 'Q = mcΔT · Q = mL', T('7 хоног 11', 'Week 11')),
      row(T('Дулаан дамжих гурван арга', 'Three modes of thermal transfer'), T('Дамжуулалт, конвекц, цацраг; дулаан дамжуулалтын коэффициент', 'Conduction, convection, radiation; thermal conductivity'), 'ΔQ/Δt = −kA ΔT/Δx', T('7 хоног 11', 'Week 11')),
      row(T('Хар биеийн цацраг', 'Black-body radiation'), T('Спектр; Виний хууль; Стефан–Больцманы хууль', 'Spectrum; Wien\'s law; the Stefan–Boltzmann law'), 'λ_max T = 2.9 × 10⁻³ m K', T('7 хоног 12', 'Week 12')),
      row(T('Гэрэлтэлт ба харагдах тодрол', 'Luminosity and apparent brightness'), T('L = σAT⁴; b = L / 4πd²', 'L = σAT⁴; b = L / 4πd²'), 'b = L / 4πd²', T('7 хоног 12', 'Week 12'))
    ],
    eq: ['Q = mcΔT', 'Q = mL', 'ΔQ/Δt = −kA ΔT/Δx', 'L = σAT⁴', 'λ_max T = 2.9 × 10⁻³ m K', 'b = L / 4πd²'],
    pr: [
      { t: T('Туршилт: Усны хувийн дулаан багтаамж', 'Practical: Specific heat capacity of water'), d: T('7 хоног 11 · цахилгаан халаагуур, джоульметр · Tool 2', 'Week 11 · electric heater, joulemeter · Tool 2') },
      { t: T('Формативе: B.1 богино шалгалт', 'Formative: B.1 short quiz'), d: T('7 хоног 12 · Paper 1 маяг', 'Week 12 · Paper 1 style') }
    ],
    res: [T('IB Prepared: B.1', 'IB Prepared: B.1'), T('Cambridge AS & A Level Physics: Topic 11–12', 'Cambridge AS & A Level Physics: Topics 11–12'), T('PhET: States of Matter, Blackbody Spectrum', 'PhET: States of Matter, Blackbody Spectrum')],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['B.2'] = {
    t: T('Хүлэмжийн нөлөө', 'Greenhouse effect'),
    intro: T('Дэлхийн энергийн тэнцвэрийг нарны тогтмол, альбедо, цацруулах чадвараар загварчилж, хүлэмжийн нөлөө ба түүний хүчжилтийг молекулын резонансаар тайлбарлана.',
      'Model Earth\'s energy balance with the solar constant, albedo and emissivity, and explain the greenhouse effect and its enhancement through molecular resonance.'),
    chips: [T('7 хоног 13–14', 'Weeks 13–14'), T('5 хичээл × 55 мин', '5 lessons × 55 min'), T('SL ба HL', 'SL and HL'), T('1 формативе үнэлгээ', '1 formative assessment')],
    lessons: [
      row(T('Энергийн тэнцвэр', 'Energy balance'), T('Ирэх ба гарах цацраг; динамик тэнцвэр', 'Incoming and outgoing radiation; dynamic equilibrium'), '(1 − α)S/4 = eσT⁴', T('7 хоног 13', 'Week 13')),
      row(T('Альбедо ба цацруулах чадвар', 'Albedo and emissivity'), T('Саарал бие; α ба e-ийн утга', 'Grey bodies; what α and e mean'), 'L = eσAT⁴', T('7 хоног 13', 'Week 13')),
      row(T('Нарны тогтмол', 'The solar constant'), T('S ≈ 1360 W m⁻²; S/4 хүчин зүйл', 'S ≈ 1360 W m⁻²; the S/4 factor'), 'S/4 ≈ 340 W m⁻²', T('7 хоног 13', 'Week 13')),
      row(T('Хүлэмжийн хий', 'Greenhouse gases'), T('H₂O, CO₂, CH₄, N₂O; хэт улаан туяаны резонансын шингээлт', 'H₂O, CO₂, CH₄, N₂O; resonant infrared absorption'), T('хэт улаан туяа', 'infrared'), T('7 хоног 14', 'Week 14')),
      row(T('Хүчжсэн хүлэмжийн нөлөө', 'The enhanced greenhouse effect'), T('Хүний үйл ажиллагаа; эерэг эргэх холбоо', 'Human activity; positive feedback'), T('e буурах → T өсөх', 'lower e → higher T'), T('7 хоног 14', 'Week 14'))
    ],
    eq: ['(1 − α) · S/4 = eσT⁴', 'L = eσAT⁴', 'α = P_scattered / P_incident', 'I = L / 4πd²'],
    pr: [
      { t: T('Загварчлал: Дэлхийн энергийн тэнцвэр (хүснэгт)', 'Modelling: Earth\'s energy balance (spreadsheet)'), d: T('7 хоног 13 · α ба e-г өөрчилж T-г тооцох · Tool 3', 'Week 13 · vary α and e, calculate T · Tool 3') },
      { t: T('Формативе: хүлэмжийн нөлөөний тайлбар', 'Formative: explaining the greenhouse effect'), d: T('7 хоног 14 · Paper 2 маяг', 'Week 14 · Paper 2 style') }
    ],
    res: [T('IB Prepared: B.2', 'IB Prepared: B.2'), T('PhET: Greenhouse Effect', 'PhET: Greenhouse Effect')],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['B.3'] = {
    t: T('Хийн хуулиуд', 'Gas laws'),
    intro: T('Даралт, эзэлхүүн, температурын хамаарлыг хийн хуулиуд ба идеал хийн тэгшитгэлээр илэрхийлж, кинетик загвараар микро түвшинд тайлбарлана.',
      'Relate pressure, volume and temperature through the gas laws and the ideal gas equation, and explain them at the particle level with the kinetic model.'),
    chips: [T('7 хоног 15–17', 'Weeks 15–17'), T('5 хичээл × 55 мин', '5 lessons × 55 min'), T('SL ба HL', 'SL and HL'), T('1 туршилт', '1 practical')],
    lessons: [
      row(T('Даралт ба бодисын хэмжээ', 'Pressure and amount of substance'), T('P = F/A; моль, Авогадрогийн тогтмол', 'P = F/A; the mole and the Avogadro constant'), 'n = N / N_A', T('7 хоног 15', 'Week 15')),
      row(T('Хийн хуулиуд', 'The gas laws'), T('Бойль, Шарль, даралтын хууль; графикууд', 'Boyle, Charles and the pressure law; graphs'), 'PV/T = const', T('7 хоног 15', 'Week 15')),
      row(T('Кинетик загвар', 'The kinetic model'), T('Таамаглалууд; даралт ба импульсийн өөрчлөлт', 'Assumptions; pressure from momentum change'), 'P = ⅓ρ⟨c²⟩', T('7 хоног 16', 'Week 16')),
      row(T('Идеал хийн дотоод энерги', 'Internal energy of an ideal gas'), T('E_k = (3/2)k_BT; U = (3/2)nRT', 'E_k = (3/2)k_BT; U = (3/2)nRT'), 'E_k = (3/2)k_BT', T('7 хоног 16', 'Week 16')),
      row(T('Бодит хий', 'Real gases'), T('Идеал хийн загварын хязгаар', 'Limits of the ideal gas model'), 'PV = nRT', T('7 хоног 17', 'Week 17'))
    ],
    eq: ['P = F / A', 'PV = nRT = Nk_BT', 'P₁V₁/T₁ = P₂V₂/T₂', 'P = ⅓ρ⟨c²⟩', 'E_k = (3/2)k_BT'],
    pr: [
      { t: T('Туршилт: Бойлийн хууль', 'Practical: Boyle\'s law'), d: T('7 хоног 15 · тариур, даралт мэдрэгч · P–1/V график · Inquiry 2', 'Week 15 · syringe and pressure sensor · P–1/V graph · Inquiry 2') },
      { t: T('Формативе: B.3 нэгтгэсэн quiz', 'Formative: B.3 summary quiz'), d: T('7 хоног 17', 'Week 17') }
    ],
    res: [T('IB Prepared: B.3', 'IB Prepared: B.3'), T('Cambridge AS & A Level Physics: Topic 10', 'Cambridge AS & A Level Physics: Topic 10'), T('PhET: Gas Properties', 'PhET: Gas Properties')],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['B.4'] = {
    t: T('Термодинамик', 'Thermodynamics'),
    intro: T('Термодинамикийн 1-р хуулиар хийн процессуудыг шинжилж, 2-р хууль, энтропи, дулааны хөдөлгүүрийн АҮК-ийн хязгаарыг судална.',
      'Analyse gas processes with the first law of thermodynamics, and study the second law, entropy and the efficiency limit of heat engines.'),
    chips: [TBC, T('5 хичээл', '5 lessons'), T('Зөвхөн HL', 'HL only')],
    lessons: [
      row(T('Термодинамикийн I хууль', 'First law of thermodynamics'), T('Q = ΔU + W; тэмдгийн дүрэм; W = PΔV', 'Q = ΔU + W; sign convention; W = PΔV'), 'Q = ΔU + W', HL),
      row(T('Термодинамик процессууд', 'Thermodynamic processes'), T('Изобар, изотерм, изохор, адиабат; P–V диаграм', 'Isobaric, isothermal, isovolumetric, adiabatic; P–V diagrams'), 'PV^(5/3) = const', HL),
      row(T('Энтропи', 'Entropy'), T('ΔS = ΔQ/T; S = k_B ln Ω', 'ΔS = ΔQ/T; S = k_B ln Ω'), 'ΔS = ΔQ / T', HL),
      row(T('Термодинамикийн II хууль', 'Second law of thermodynamics'), T('Клаузиус, Кельвин; урвуу ба урвуу бус процесс', 'Clausius and Kelvin forms; reversible and irreversible processes'), 'ΔS ≥ 0', HL),
      row(T('Дулааны машин', 'Heat engines'), T('Цикл; Карногийн цикл; АҮК', 'Cycles; the Carnot cycle; efficiency'), 'η = 1 − T_c / T_h', HL)
    ],
    eq: ['Q = ΔU + W', 'W = PΔV', 'ΔU = (3/2)Nk_BΔT', 'PV^(5/3) = constant', 'ΔS = ΔQ / T', 'η_Carnot = 1 − T_c / T_h'],
    pr: [
      { t: T('HL өргөтгөл', 'HL extension'), d: T('Хуваарь удахгүй нэмэгдэнэ', 'Dates to follow') },
      { t: T('Урьдчилсан нөхцөл', 'Prerequisites'), d: T('B.1, B.3', 'B.1, B.3') }
    ],
    res: [T('IB Prepared: B.4', 'IB Prepared: B.4'), T('Cambridge AS & A Level Physics: Topic 12.2', 'Cambridge AS & A Level Physics: Topic 12.2')],
    feat: { n: 0 }, sim: false, done: 0, hl: true
  };

  UNITS['B.5'] = {
    t: T('Гүйдэл ба хэлхээ', 'Current and circuits'),
    intro: T('Цэнэгийн урсгалаар гүйдлийг тодорхойлж, эсэргүүцэл, Омын хууль, цахилгаан чадал, цуваа ба зэрэгцээ хэлхээ, ЦХХ ба дотоод эсэргүүцлийг судална.',
      'Define current as a flow of charge, then study resistance, Ohm\'s law, electrical power, series and parallel circuits, and emf and internal resistance.'),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T('SL ба HL', 'SL and HL'), T('2 туршилт', '2 practicals')],
    lessons: [
      row(T('Гүйдэл ба потенциалын ялгавар', 'Current and potential difference'), T('I = Δq/Δt; V = W/q; I = nAvq', 'I = Δq/Δt; V = W/q; I = nAvq'), 'I = Δq / Δt', TBC),
      row(T('Эсэргүүцэл', 'Resistance'), T('Омын хууль; хувийн эсэргүүцэл; V–I график', 'Ohm\'s law; resistivity; V–I graphs'), 'R = V/I · ρ = RA/L', TBC),
      row(T('Цахилгаан чадал', 'Electrical power'), T('P = IV = I²R = V²/R', 'P = IV = I²R = V²/R'), 'P = IV', TBC),
      row(T('Цуваа ба зэрэгцээ холболт', 'Series and parallel circuits'), T('Резисторын холболт; Кирхгофын хуулиуд; потенциал хуваагч', 'Combining resistors; Kirchhoff\'s laws; potential dividers'), '1/R = Σ 1/Rᵢ', TBC),
      row(T('ЦХХ ба дотоод эсэргүүцэл', 'Emf and internal resistance'), T('ε = I(R + r); V–I графикаас ε ба r', 'ε = I(R + r); finding ε and r from a V–I graph'), 'ε = I(R + r)', TBC)
    ],
    eq: ['I = Δq / Δt', 'V = W / q', 'R = V / I', 'ρ = RA / L', 'P = IV = I²R = V²/R', 'ε = I(R + r)'],
    pr: [
      { t: T('Туршилт: Чийдэнгийн утасны V–I шинж чанар', 'Practical: I–V characteristic of a filament lamp'), d: T('потенциометр, амперметр, вольтметр · Tool 2', 'potentiometer, ammeter, voltmeter · Tool 2') },
      { t: T('Туршилт: Элементийн ЦХХ ба дотоод эсэргүүцэл', 'Practical: Emf and internal resistance of a cell'), d: T('V–I график, налуу = −r · Inquiry 2', 'V–I graph, gradient = −r · Inquiry 2') }
    ],
    res: [T('IB Prepared: B.5', 'IB Prepared: B.5'), T('Cambridge AS & A Level Physics: Topic 19–20', 'Cambridge AS & A Level Physics: Topics 19–20'), T('PhET: Circuit Construction Kit: DC', 'PhET: Circuit Construction Kit: DC')],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };
})();
