/* Unit page (Бүлэг) data for Themes C, D and E. Same shape as js/data/units.js.
   Lesson titles, descriptions and formulas follow js/data/lessons.js so the unit and
   lesson pages match. No dates are set yet; practicals are suggestions to edit. */
(function () {
  function T(mn, en) { return { mn: mn, en: en }; }
  function row(t, d, f, w, k) { return { t: t, d: d, f: typeof f === 'string' ? T(f, f) : f, k: k || 'l', w: w, href: 'Lesson.dc.html' }; }
  var TBC = T('Хуваарь удахгүй', 'Dates to follow');

  UNITS['C.1'] = {
    t: T("Гармоник хэлбэлзэл", "Simple harmonic motion"),
    intro: T("Гармоник хэлбэлзлийн нөхцөл, үе ба давтамж, пүршин ба математик дүүжин, энергийн хувирлыг судална. HL түвшинд хэлбэлзлийн тэгшитгэлүүдийг хэрэглэнэ.", "Study the conditions for simple harmonic motion, period and frequency, the mass–spring system and the pendulum, and energy changes. HL adds the equations of SHM."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('2 туршилт', '2 practicals')],
    lessons: [
      row(T("Гармоник хэлбэлзлийн нөхцөл", "Condition for simple harmonic motion"), T("Хурдац нь тэнцвэрийн байрлалаас хазайсан шилжилттэй пропорциональ бөгөөд үргэлж тэнцвэрийн байрлал руу чиглэнэ.", "The acceleration is proportional to the displacement from equilibrium and always directed towards the equilibrium position."), "a = −ω²x", TBC),
      row(T("Үе, давтамж, өнцөг давтамж", "Period, frequency and angular frequency"), T("Үе нь нэг бүтэн хэлбэлзлийн хугацаа, давтамж нь нэгж хугацаан дахь хэлбэлзлийн тоо. Үе далайцаас хамаарахгүй.", "The period is the time for one complete oscillation; the frequency is the number of oscillations per unit time. The period does not depend on the amplitude."), "T = 1 / f = 2π / ω", TBC),
      row(T("Пүршин ба математик дүүжин", "Mass–spring system and simple pendulum"), T("Пүршин дүүжингийн үе масс ба хатуулгаас, математик дүүжингийн үе урт ба g-ээс хамаарна.", "The period of a mass–spring system depends on mass and spring constant; that of a simple pendulum on length and g."), "T = 2π√(m / k)", TBC),
      row(T("Энергийн хувирал", "Energy changes"), T("Хэлбэлзлийн явцад кинетик ба потенциал энерги харилцан шилжиж, унтралтгүй үед нийт энерги тогтмол байна.", "Kinetic and potential energy interchange during an oscillation; without damping the total energy is constant."), "E_T = ½mω²x₀²  (HL)", TBC),
      row(T("Хэлбэлзлийн тэгшитгэл (HL)", "Equations of SHM (HL)"), T("Шилжилт хугацаанаас синусоидоор хамаарна; фазын өнцөг анхны нөхцөлийг тодорхойлно.", "Displacement varies sinusoidally with time; the phase angle fixes the initial conditions."), "x = x₀ sin(ωt + φ)", TBC)
    ],
    eq: ["a = −ω²x","T = 1 / f = 2π / ω","T = 2π√(m / k)","T = 2π√(L / g)","x = x₀ sin(ωt + φ)","E_T = ½mω²x₀²"],
    pr: [
      { t: T("Туршилт: Математик дүүжингээр g-г тодорхойлох", "Practical: Finding g with a simple pendulum"), d: T("T²–L график, налуу = 4π² / g · Tool 3", "T²–L graph, gradient = 4π² / g · Tool 3") },
      { t: T("Туршилт: Пүршин дүүжингийн үе", "Practical: Period of a mass–spring system"), d: T("T²–m график, пүршний хатуулаг · Inquiry 2", "T²–m graph, spring constant · Inquiry 2") }
    ],
    res: [T('IB Prepared: C.1', 'IB Prepared: C.1'), T("PhET: Pendulum Lab, Masses and Springs", "PhET: Pendulum Lab, Masses and Springs")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['C.2'] = {
    t: T("Долгионы загвар", "Wave model"),
    intro: T("Тархах долгион, хөндлөн ба тууш долгион, долгионы тэгшитгэл, дуу ба цахилгаан соронзон долгионы шинжийг судална.", "Study travelling waves, transverse and longitudinal waves, the wave equation, and the nature of sound and electromagnetic waves."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Тархах долгион", "Travelling waves"), T("Долгион орчны бодисыг зөөхгүйгээр энерги дамжуулна. Долгионы хурд, давтамж, долгионы уртыг долгионы тэгшитгэл холбоно.", "A wave transfers energy without transferring the matter of the medium. Wave speed, frequency and wavelength are linked by the wave equation."), "v = fλ = λ / T", TBC),
      row(T("Хөндлөн ба тууш долгион", "Transverse and longitudinal waves"), T("Хөндлөн долгионд бөөмс тархах чиглэлд перпендикуляр, тууш долгионд параллель хэлбэлзэнэ.", "In a transverse wave the particles oscillate perpendicular to the direction of travel; in a longitudinal wave, parallel to it."), "", TBC),
      row(T("Дууны долгион", "Sound waves"), T("Дуу нь тууш механик долгион бөгөөд тархахдаа орчин шаардана. Нягтрал ба сийрэгжилтийн дараалал хэлбэрээр тарна.", "Sound is a longitudinal mechanical wave and needs a medium. It travels as a series of compressions and rarefactions."), "", TBC),
      row(T("Цахилгаан соронзон долгион", "Electromagnetic waves"), T("Хөндлөн долгион; вакуумд бүгд ижил c хурдтай тарна. Спектр нь радио долгионоос гамма цацраг хүртэл үргэлжилнэ.", "Transverse waves that all travel at the same speed c in a vacuum. The spectrum runs from radio waves to gamma rays."), "c = 3.00 × 10⁸ m s⁻¹", TBC),
      row(T("Механик ба цахилгаан соронзон долгионы ялгаа", "Mechanical versus electromagnetic waves"), T("Механик долгион орчин шаардана; цахилгаан соронзон долгион вакуумд ч тарна.", "Mechanical waves need a medium; electromagnetic waves can also travel through a vacuum."), "", TBC)
    ],
    eq: ["v = fλ = λ / T","c = 3.00 × 10⁸ m s⁻¹"],
    pr: [
      { t: T("Туршилт: Дууны хурдыг хэмжих", "Practical: Measuring the speed of sound"), d: T("хоёр микрофон эсвэл резонансын хоолой · Tool 2", "two microphones or a resonance tube · Tool 2") }
    ],
    res: [T('IB Prepared: C.2', 'IB Prepared: C.2'), T("PhET: Wave on a String, Waves Intro", "PhET: Wave on a String, Waves Intro")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['C.3'] = {
    t: T("Долгионы үзэгдлүүд", "Wave phenomena"),
    intro: T("Ойлт, хугарал, Снеллийн хууль, дифракц, суперпозиц, Юнгийн хоёр ангархайн интерференцийг судална. HL түвшинд нэг ангархай ба дифракцын торыг нэмнэ.", "Study reflection, refraction and Snell's law, diffraction, superposition and Young's double-slit interference. HL adds the single slit and diffraction gratings."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('2 туршилт', '2 practicals')],
    lessons: [
      row(T("Ойлт ба хугарал", "Reflection and refraction"), T("Долгион хоёр орчны зааг дээр ойж, хугарна. Снеллийн хууль тусгалын ба хугарлын өнцгийг холбоно. Нягт орчноос сийрэг орчин руу критик өнцгөөс их өнцгөөр тусвал бүрэн дотоод ойлт болно.", "Waves reflect and refract at a boundary between two media. Snell's law links the angles of incidence and refraction. Going from a denser to a less dense medium beyond the critical angle gives total internal reflection."), "n₁ / n₂ = sin θ₂ / sin θ₁ = v₂ / v₁", TBC),
      row(T("Дифракц", "Diffraction"), T("Долгион ангархай эсвэл саадын ирмэгээр өнгөрөхдөө тойрч тарна. Ангархайн өргөн долгионы урттай ойролцоо үед хамгийн тод ажиглагдана.", "Waves spread out when they pass through an aperture or round an obstacle. The effect is greatest when the aperture width is close to the wavelength."), "", TBC),
      row(T("Суперпозиц ба интерференц", "Superposition and interference"), T("Хоёр долгион давхцахад шилжилтүүд нь нэмэгдэнэ. Когерент үүсгүүрийн зам хоорондын ялгаа nλ бол хүчжих, (n + ½)λ бол сулрах интерференц болно.", "When two waves meet their displacements add. For coherent sources a path difference of nλ gives constructive, and (n + ½)λ destructive, interference."), "", TBC),
      row(T("Юнгийн хоёр ангархайн туршилт", "Young's double-slit experiment"), T("Хоёр ангархайгаар өнгөрсөн гэрэл дэлгэц дээр тэнцүү зайтай зурвас үүсгэнэ; гэрлийн долгионлог шинжийн нотолгоо.", "Light through two slits produces equally spaced fringes on a screen — evidence for the wave nature of light."), "s = λD / d", TBC),
      row(T("Нэг ангархай ба дифракцын тор (HL)", "Single slit and diffraction grating (HL)"), T("Нэг ангархайн дифракцын зураг хоёр ангархайн интерференцийн зургийг хэлбэржүүлнэ. Дифракцын тор хурц, тод максимум өгнө.", "The single-slit diffraction pattern modulates the double-slit interference pattern. A diffraction grating gives sharp, bright maxima."), "θ = λ / b", TBC)
    ],
    eq: ["n₁ / n₂ = sin θ₂ / sin θ₁ = v₂ / v₁","s = λD / d","θ = λ / b","nλ = d sin θ"],
    pr: [
      { t: T("Туршилт: Шилний хугарлын илтгэгч", "Practical: Refractive index of glass"), d: T("sin θ₁–sin θ₂ график · Tool 3", "sin θ₁–sin θ₂ graph · Tool 3") },
      { t: T("Туршилт: Юнгийн хоёр ангархай", "Practical: Young's double slit"), d: T("лазер, зурвасын зайгаар λ-г олох · Inquiry 2", "laser, finding λ from the fringe spacing · Inquiry 2") }
    ],
    res: [T('IB Prepared: C.3', 'IB Prepared: C.3'), T("PhET: Bending Light, Wave Interference", "PhET: Bending Light, Wave Interference")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['C.4'] = {
    t: T("Тогтонги долгион ба резонанс", "Standing waves and resonance"),
    intro: T("Тогтонги долгион үүсэх нөхцөл, утас ба хоолой дахь гармоникууд, резонанс ба унтралтыг судална.", "Study how standing waves form, harmonics on strings and in pipes, and resonance and damping."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Тогтонги долгион", "Standing waves"), T("Эсрэг чиглэлд тарах ижил давтамж, далайцтай хоёр долгионы суперпозицоор үүснэ. Зангилаанд шилжилт үргэлж тэг, гүдгэрт далайц хамгийн их.", "Formed by the superposition of two identical waves travelling in opposite directions. At nodes the displacement is always zero; at antinodes the amplitude is greatest."), "", TBC),
      row(T("Утас дээрх гармоникууд", "Harmonics on a string"), T("Хоёр үзүүр нь бэхлэгдсэн утсанд бүхэл тооны хагас долгион багтана.", "A string fixed at both ends holds a whole number of half-wavelengths."), "λ_n = 2L / n", TBC),
      row(T("Хоолой дахь тогтонги долгион", "Standing waves in pipes"), T("Нээлттэй үзүүрт гүдгэр, хаалттай үзүүрт зангилаа үүснэ. Нэг үзүүр хаалттай хоолойд зөвхөн сондгой гармоник байна.", "An open end is an antinode and a closed end a node. A pipe closed at one end supports only odd harmonics."), "", TBC),
      row(T("Резонанс", "Resonance"), T("Албадан хэлбэлзүүлэх давтамж системийн хувийн давтамжтай тэнцэхэд далайц огцом өснө.", "When the driving frequency matches the natural frequency of a system the amplitude rises sharply."), "", TBC),
      row(T("Унтралт", "Damping"), T("Унтралт энергийг сарниулж далайцыг бууруулна: бага, критик, хэт унтралт. Унтралт ихсэхэд резонансын оргил намсаж өргөснө.", "Damping dissipates energy and reduces the amplitude: light, critical and heavy damping. More damping makes the resonance peak lower and broader."), "", TBC)
    ],
    eq: ["λ = 2L / n","λ = 4L / n  (n = 1, 3, 5…)","f = v / λ"],
    pr: [
      { t: T("Туршилт: Утас дээрх тогтонги долгион", "Practical: Standing waves on a string"), d: T("чичиргээ үүсгэгч, гармоник бүрийн давтамж · Tool 2", "vibration generator, frequency of each harmonic · Tool 2") }
    ],
    res: [T('IB Prepared: C.4', 'IB Prepared: C.4'), T("PhET: Wave on a String, Resonance", "PhET: Wave on a String, Resonance")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['C.5'] = {
    t: T("Доплерын эффект", "Doppler effect"),
    intro: T("Доплерын эффектийг долгионы фронтын зургаар тайлбарлаж, гэрлийн улаан ба цэнхэр шилжилтээс хурдыг тооцно. HL түвшинд дууны Доплерын тэгшитгэлийг хэрэглэнэ.", "Explain the Doppler effect with wavefront diagrams and calculate speeds from redshift and blueshift. HL adds the Doppler equations for sound."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL")],
    lessons: [
      row(T("Доплерын эффект", "The Doppler effect"), T("Үүсгүүр ба ажиглагч харьцангуй хөдлөхөд ажиглагдах давтамж өөрчлөгдөнө: ойртоход өсөж, холдоход буурна.", "When a source and an observer move relative to each other the observed frequency changes: higher when approaching, lower when receding."), "", TBC),
      row(T("Долгионы фронтын зураг", "Wavefront diagrams"), T("Хөдөлж буй үүсгүүрийн өмнө долгионы фронтууд шахагдаж, ард нь сийрэгжинэ.", "Wavefronts bunch up ahead of a moving source and spread out behind it."), "", TBC),
      row(T("Гэрлийн Доплерын эффект", "Doppler effect for light"), T("Үүсгүүрийн хурд гэрлийн хурдаас хамаагүй бага үед давтамжийн харьцангуй өөрчлөлт v / c-тэй ойролцоо. Холдож буй үүсгүүр улаан, ойртож буй нь хөх шилжилттэй.", "When the source speed is much less than c the fractional change in frequency is about v / c. A receding source is redshifted, an approaching one blueshifted."), "Δf / f = Δλ / λ ≈ v / c", TBC),
      row(T("Хэрэглээ", "Applications"), T("Одод, галактикийн хөдөлгөөн ба эргэлтийг хэмжих, цусны урсгалын хурдыг хэмжих, радар.", "Measuring the motion and rotation of stars and galaxies, measuring blood-flow speed, radar."), "", TBC),
      row(T("Дууны Доплерын тэгшитгэл (HL)", "Doppler equations for sound (HL)"), T("Хөдөлгөөнт үүсгүүр ба хөдөлгөөнт ажиглагчийн тохиолдлыг тус тусад нь тооцно.", "The moving-source and moving-observer cases are treated separately."), "f′ = f v / (v ± uₛ)", TBC)
    ],
    eq: ["Δf / f = Δλ / λ ≈ v / c","f′ = f · v / (v ± u_s)","f′ = f · (v ± u_o) / v"],
    pr: [
      { t: T("Формативе: C сэдвийн богино шалгалт", "Formative: Theme C short quiz"), d: T("Paper 1 маяг", "Paper 1 style") }
    ],
    res: [T('IB Prepared: C.5', 'IB Prepared: C.5'), T("PhET: Sound Waves", "PhET: Sound Waves")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['D.1'] = {
    t: T("Гравитацын орон", "Gravitational fields"),
    intro: T("Кеплерийн хуулиуд, Ньютоны таталцлын хууль, гравитацын орны хүчлэг, тойрог замын хөдөлгөөнийг судална. HL түвшинд потенциал, зугтах хурд, тойрог замын энергийг нэмнэ.", "Study Kepler's laws, Newton's law of gravitation, gravitational field strength and orbital motion. HL adds potential, escape speed and orbital energy."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Кеплерийн хуулиуд", "Kepler's laws"), T("Гарагууд эллипс тойрог замаар хөдөлнө; радиус-вектор тэнцүү хугацаанд тэнцүү талбай зурна; үеийн квадрат тойрог замын радиусын кубт пропорциональ.", "Planets move in elliptical orbits; the line to the Sun sweeps equal areas in equal times; the square of the period is proportional to the cube of the orbital radius."), "T² ∝ r³", TBC),
      row(T("Бүх ертөнцийн таталцлын хууль", "Newton's law of gravitation"), T("Хоёр цэгэн массын таталцлын хүч массуудын үржвэрт шууд, зайн квадратад урвуу пропорциональ.", "The force between two point masses is proportional to the product of the masses and inversely proportional to the square of their separation."), "F = Gm₁m₂ / r²", TBC),
      row(T("Гравитацын орны хүчлэг", "Gravitational field strength"), T("Орны хүчлэг нь нэгж массад үйлчлэх хүч. Орны шугам орны чиглэл ба хүчлэгийг дүрсэлнэ.", "Field strength is the force per unit mass. Field lines show the direction and strength of the field."), "g = F / m = GM / r²", TBC),
      row(T("Тойрог замын хөдөлгөөн", "Orbital motion"), T("Таталцлын хүч төвд тэмүүлэх хүчний үүрэг гүйцэтгэнэ. Тойрог замын хурд зөвхөн төв биеийн масс ба радиусаас хамаарна.", "Gravity provides the centripetal force. The orbital speed depends only on the central mass and the radius."), "v_orbital = √(GM / r)", TBC),
      row(T("Потенциал ба энерги (HL)", "Potential and energy (HL)"), T("Гравитацын потенциал нь нэгж массыг хязгааргүйгээс тухайн цэгт авчрахад гүйцэтгэх ажил. Эквипотенциал гадаргуу орны шугамд перпендикуляр.", "Gravitational potential is the work done per unit mass in bringing a mass from infinity to the point. Equipotential surfaces are perpendicular to field lines."), "V_g = −GM / r", TBC)
    ],
    eq: ["F = G m₁m₂ / r²","g = GM / r²","T² = 4π²r³ / GM","V_g = −GM / r","v_esc = √(2GM / r)","v_orbital = √(GM / r)"],
    pr: [
      { t: T("Өгөгдлийн шинжилгээ: Кеплерийн 3-р хууль", "Data analysis: Kepler's third law"), d: T("гаригуудын T ба r-ийн log–log график · Tool 3", "log–log graph of T against r for the planets · Tool 3") }
    ],
    res: [T('IB Prepared: D.1', 'IB Prepared: D.1'), T("PhET: Gravity and Orbits, Gravity Force Lab", "PhET: Gravity and Orbits, Gravity Force Lab")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['D.2'] = {
    t: T("Цахилгаан ба соронзон орон", "Electric and magnetic fields"),
    intro: T("Цэнэг, Кулоны хууль, цахилгаан орны хүчлэг, Милликаны туршилт, соронзон орны шугамыг судална. HL түвшинд цахилгаан потенциалыг нэмнэ.", "Study charge, Coulomb's law, electric field strength, Millikan's experiment and magnetic field patterns. HL adds electric potential."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Цэнэг ба Кулоны хууль", "Charge and Coulomb's law"), T("Цэнэг хадгалагдана. Биеийг үрэлт, хүрэлцэх, индукцээр цэнэглэнэ. Хоёр цэгэн цэнэгийн харилцан үйлчлэлийн хүч зайн квадратад урвуу пропорциональ.", "Charge is conserved. Objects are charged by friction, contact or induction. The force between two point charges is inversely proportional to the square of their separation."), "F = kq₁q₂ / r²", TBC),
      row(T("Цахилгаан орон", "Electric field"), T("Орны хүчлэг нь нэгж эерэг цэнэгт үйлчлэх хүч. Зэрэгцээ ялтсын хооронд орон жигд байна.", "Field strength is the force per unit positive charge. Between parallel plates the field is uniform."), "E = F / q", TBC),
      row(T("Милликаны туршилт", "Millikan's experiment"), T("Тосны дуслын туршилт цахилгаан цэнэг квантлагдсан, өөрөөр хэлбэл элементар цэнэгийн бүхэл үржвэр болохыг харуулсан.", "The oil-drop experiment showed that electric charge is quantised — a whole-number multiple of the elementary charge."), "", TBC),
      row(T("Соронзон орон", "Magnetic field"), T("Соронзон орны шугам хойд туйлаас гарч өмнөд туйлд орно. Гүйдэлтэй шулуун дамжуулагч ба соленоидын орны чиглэлийг баруун гарын дүрмээр тодорхойлно.", "Magnetic field lines leave a north pole and enter a south pole. The right-hand rule gives the field direction for a straight wire and a solenoid."), "", TBC),
      row(T("Цахилгаан потенциал (HL)", "Electric potential (HL)"), T("Цахилгаан потенциал нь нэгж цэнэгийг хязгааргүйгээс тухайн цэгт авчрахад гүйцэтгэх ажил. Орны хүчлэг потенциалын градиенттэй тэнцэнэ.", "Electric potential is the work done per unit charge in bringing a charge from infinity to the point. Field strength equals the potential gradient."), "V_e = kQ / r", TBC)
    ],
    eq: ["F = k q₁q₂ / r²","E = F / q","E = V / d","V_e = kQ / r","E = −ΔV_e / Δr"],
    pr: [
      { t: T("Туршилт: Эквипотенциал шугамыг зураглах", "Practical: Mapping equipotential lines"), d: T("дамжуулагч цаас, вольтметр · Tool 1", "conducting paper, voltmeter · Tool 1") }
    ],
    res: [T('IB Prepared: D.2', 'IB Prepared: D.2'), T("PhET: Charges and Fields, Coulomb's Law", "PhET: Charges and Fields, Coulomb's Law")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['D.3'] = {
    t: T("Цахилгаан соронзон орон дахь хөдөлгөөн", "Motion in electromagnetic fields"),
    intro: T("Жигд цахилгаан ба соронзон орон дахь цэнэгтэй бөөмийн хөдөлгөөн, гүйдэлтэй дамжуулагчид үйлчлэх хүч, зэрэгцээ дамжуулагчийн харилцан үйлчлэлийг судална.", "Study the motion of charged particles in uniform electric and magnetic fields, the force on a current-carrying conductor, and the force between parallel wires."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Жигд цахилгаан орон дахь цэнэг", "Charge in a uniform electric field"), T("Цэнэгт тогтмол хүч үйлчлэх тул оронд перпендикуляр орсон бөөм шидэгдсэн биетэй адил параболоор хөдөлнө.", "A constant force acts on the charge, so a particle entering at right angles to the field follows a parabola, like a projectile."), "F = qE", TBC),
      row(T("Соронзон орон дахь цэнэг", "Charge in a magnetic field"), T("Соронзон хүч хурд ба оронд перпендикуляр тул ажил гүйцэтгэхгүй, зөвхөн хөдөлгөөний чиглэлийг өөрчилнө.", "The magnetic force is perpendicular to both the velocity and the field, so it does no work and only changes the direction of motion."), "F = qvB sin θ", TBC),
      row(T("Соронзон орон дахь тойрог хөдөлгөөн", "Circular motion in a magnetic field"), T("Оронд перпендикуляр хөдлөх цэнэг тойргоор эргэнэ; соронзон хүч төвд тэмүүлэх хүчний үүрэг гүйцэтгэнэ.", "A charge moving at right angles to the field travels in a circle; the magnetic force provides the centripetal force."), "qvB = mv² / r → r = mv / qB", TBC),
      row(T("Гүйдэлтэй дамжуулагчид үйлчлэх хүч", "Force on a current-carrying conductor"), T("Соронзон оронд байгаа гүйдэлтэй дамжуулагчид гүйдэл ба оронд перпендикуляр хүч үйлчилнэ.", "A current-carrying conductor in a magnetic field experiences a force perpendicular to both the current and the field."), "F = BIL sin θ", TBC),
      row(T("Зэрэгцээ дамжуулагч ба огтлолцсон орон", "Parallel wires and crossed fields"), T("Ижил чиглэлийн гүйдэлтэй зэрэгцээ дамжуулагчид таталцана. Перпендикуляр цахилгаан ба соронзон оронд тодорхой хурдтай бөөм хазайхгүй өнгөрнө.", "Parallel wires carrying currents in the same direction attract. In perpendicular electric and magnetic fields particles of one particular speed pass undeflected."), "F / L = μ₀I₁I₂ / 2πr", TBC)
    ],
    eq: ["F = qE","F = qvB sin θ","r = mv / qB","F = BIL sin θ","F / L = μ₀ I₁I₂ / 2πr"],
    pr: [
      { t: T("Туршилт: Гүйдэлтэй утсанд үйлчлэх хүч", "Practical: Force on a current-carrying wire"), d: T("жин, U хэлбэрийн соронз, F–I график · Tool 3", "balance, U-shaped magnet, F–I graph · Tool 3") }
    ],
    res: [T('IB Prepared: D.3', 'IB Prepared: D.3'), T("PhET: Charges and Fields", "PhET: Charges and Fields")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['D.4'] = {
    t: T("Индукц", "Induction"),
    intro: T("Соронзон урсгал, Фарадейн хууль, Ленцийн дүрэм, хөдөлж буй дамжуулагчийн ЦХХ, хувьсах гүйдлийн генераторыг судална.", "Study magnetic flux, Faraday's law, Lenz's law, the emf across a moving conductor and the a.c. generator."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("Зөвхөн HL", "HL only"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Соронзон урсгал", "Magnetic flux"), T("Соронзон урсгал нь гадаргууг нэвтрэх орны хэмжээ; урсгалын холбоос нь ороодсын тоогоор үржсэн урсгал.", "Magnetic flux measures the field passing through a surface; flux linkage is the flux multiplied by the number of turns."), "Φ = BA cos θ", TBC),
      row(T("Фарадейн хууль", "Faraday's law"), T("Индукцийн ЦХХ нь соронзон урсгалын холбоосын өөрчлөлтийн хурдтай тэнцэнэ.", "The induced emf equals the rate of change of magnetic flux linkage."), "ε = −N ΔΦ / Δt", TBC),
      row(T("Ленцийн дүрэм", "Lenz's law"), T("Индукцийн гүйдлийн чиглэл нь өөрийг нь үүсгэсэн урсгалын өөрчлөлтийг эсэргүүцнэ. Энэ нь энерги хадгалагдах хуулийн үр дагавар.", "The induced current flows in the direction that opposes the change in flux producing it. This follows from conservation of energy."), "", TBC),
      row(T("Хөдөлж буй дамжуулагч", "A moving conductor"), T("Жигд соронзон оронд перпендикуляр хөдлөх шулуун дамжуулагчийн үзүүрүүдийн хооронд ЦХХ үүснэ.", "An emf is induced across a straight conductor moving at right angles to a uniform magnetic field."), "ε = BvL", TBC),
      row(T("Хувьсах гүйдлийн генератор", "The a.c. generator"), T("Жигд оронд жигд эргэх ороомогт синусоид ЦХХ үүснэ. Эргэлтийн давтамж ихсэхэд ЦХХ-ний далайц ба давтамж хоёулаа өснө.", "A coil rotating uniformly in a uniform field produces a sinusoidal emf. Raising the rotation frequency increases both the amplitude and the frequency of the emf."), "", TBC)
    ],
    eq: ["Φ = BA cos θ","ε = −N ΔΦ / Δt","ε = BvL","ε = ε₀ sin ωt"],
    pr: [
      { t: T("Туршилт: Ороомогт унах соронз", "Practical: Magnet falling through a coil"), d: T("датчик, ЦХХ–хугацааны график · Inquiry 2", "data logger, emf–time graph · Inquiry 2") }
    ],
    res: [T('IB Prepared: D.4', 'IB Prepared: D.4'), T("PhET: Faraday's Electromagnetic Lab, Generator", "PhET: Faraday's Electromagnetic Lab, Generator")],
    feat: { n: 0 }, sim: false, done: 0, hl: true
  };

  UNITS['E.1'] = {
    t: T("Атомын бүтэц", "Structure of the atom"),
    intro: T("Альфа бөөмийн сарнилаар цөмийг нээсэн нь, нуклидын тэмдэглэгээ, цацаргалтын ба шингээлтийн спектр, энергийн түвшнийг судална. HL түвшинд цөмийн радиус ба Борын загварыг нэмнэ.", "Study the discovery of the nucleus by alpha scattering, nuclide notation, emission and absorption spectra, and energy levels. HL adds nuclear radius and the Bohr model."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Цөмийн нээлт", "Discovery of the nucleus"), T("Гейгер–Марсден–Резерфордын туршилтад цөөн тооны альфа бөөм их өнцгөөр сарнисан нь атомын масс ба эерэг цэнэг жижиг цөмд төвлөрснийг харуулсан.", "In the Geiger–Marsden–Rutherford experiment a few alpha particles were scattered through large angles, showing that the atom's mass and positive charge are concentrated in a small nucleus."), "", TBC),
      row(T("Нуклидын тэмдэглэгээ", "Nuclear notation"), T("Цөмийг массын тоо A ба протоны тоо Z-ээр тэмдэглэнэ. Изотопууд протоны тоо ижил, нейтроны тоо өөр.", "A nucleus is labelled by its nucleon number A and proton number Z. Isotopes have the same number of protons but different numbers of neutrons."), "", TBC),
      row(T("Цацаргалтын ба шингээлтийн спектр", "Emission and absorption spectra"), T("Хийн шугаман спектр атомын энергийн түвшин дискрет болохыг нотолно. Электрон түвшин хооронд шилжихэд тодорхой энергитэй фотон цацарч эсвэл шингээгдэнэ.", "Line spectra of gases are evidence for discrete atomic energy levels. A photon of definite energy is emitted or absorbed when an electron moves between levels."), "E = hf", TBC),
      row(T("Химийн найрлагыг тодорхойлох", "Identifying composition"), T("Элемент бүр өөрийн гэсэн спектрийн шугамтай тул спектрээр одны болон хийн найрлагыг тодорхойлно.", "Each element has its own set of spectral lines, so spectra reveal the composition of stars and gases."), "", TBC),
      row(T("Цөмийн радиус ба Борын загвар (HL)", "Nuclear radius and the Bohr model (HL)"), T("Цөмийн радиус массын тооны куб язгуурт пропорциональ тул цөмийн нягт бараг тогтмол. Борын загварт устөрөгчийн энергийн түвшин ба өнцгийн импульс квантлагдана.", "Nuclear radius is proportional to the cube root of the nucleon number, so nuclear density is nearly constant. In the Bohr model the energy levels and angular momentum of hydrogen are quantised."), "R = R₀A^(1/3)", TBC)
    ],
    eq: ["E = hf","hf = E₂ − E₁","R = R₀ A^⅓","E = −13.6 / n²  eV","mvr = nh / 2π"],
    pr: [
      { t: T("Туршилт: Хийн цацаргалтын спектр", "Practical: Emission spectra of gases"), d: T("дифракцын тор, спектрийн хоолой · Tool 1", "diffraction grating, discharge tubes · Tool 1") }
    ],
    res: [T('IB Prepared: E.1', 'IB Prepared: E.1'), T("PhET: Rutherford Scattering, Models of the Hydrogen Atom", "PhET: Rutherford Scattering, Models of the Hydrogen Atom")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['E.2'] = {
    t: T("Квант физик", "Quantum physics"),
    intro: T("Фотоэффект, де Бройлийн бодисын долгион, Комптоны сарнилаар долгион–бөөмийн хоёрдмол шинжийг судална.", "Study wave–particle duality through the photoelectric effect, de Broglie matter waves and Compton scattering."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("Зөвхөн HL", "HL only"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Фотоэффект", "The photoelectric effect"), T("Босго давтамжаас их давтамжтай гэрэл металлын гадаргаас электрон сугалж гаргана. Электроны дээд кинетик энерги гэрлийн эрчмээс биш, давтамжаас хамаарна; гэрлийн бөөмлөг шинжийн нотолгоо.", "Light above a threshold frequency ejects electrons from a metal surface. Their maximum kinetic energy depends on the frequency, not the intensity — evidence for the particle nature of light."), "E_max = hf − Φ", TBC),
      row(T("Долгион–бөөмийн хоёрдмол шинж", "Wave–particle duality"), T("Гэрэл зарим туршилтад долгион, заримд бөөм мэт авирлана. Бодисын бөөмс ч мөн адил.", "Light behaves as a wave in some experiments and as a particle in others. The same is true of matter."), "", TBC),
      row(T("Де Бройлийн долгион", "Matter waves"), T("Импульстэй бөөм бүр долгионы урттай. Талстаар өнгөрсөн электроны дифракц үүнийг баталсан.", "Every particle with momentum has a wavelength. Electron diffraction by crystals confirmed this."), "λ = h / p", TBC),
      row(T("Комптоны сарнил", "Compton scattering"), T("Фотон электронтой мөргөлдөж сарнихдаа долгионы урт нь ихэснэ; фотон импульстэй болохын нотолгоо.", "A photon scattered by an electron emerges with a longer wavelength — evidence that photons carry momentum."), "λ_f − λ_i = (h / mₑc)(1 − cos θ)", TBC),
      row(T("Нотолгоог нэгтгэх нь", "Bringing the evidence together"), T("Фотоэффект ба Комптоны сарнил гэрлийн бөөмлөг шинжийг, интерференц ба дифракц долгионлог шинжийг харуулна.", "The photoelectric effect and Compton scattering show the particle nature of light; interference and diffraction show its wave nature."), "", TBC)
    ],
    eq: ["E_max = hf − Φ","λ = h / p","λ_f − λ_i = (h / mₑc)(1 − cos θ)"],
    pr: [
      { t: T("Туршилт: LED-ээр Планкийн тогтмолыг тодорхойлох", "Practical: Finding the Planck constant with LEDs"), d: T("асах хүчдэл–давтамжийн график · Tool 3", "turn-on voltage against frequency · Tool 3") }
    ],
    res: [T('IB Prepared: E.2', 'IB Prepared: E.2'), T("PhET: Photoelectric Effect, Davisson–Germer: Electron Diffraction", "PhET: Photoelectric Effect, Davisson–Germer: Electron Diffraction")],
    feat: { n: 0 }, sim: false, done: 0, hl: true
  };

  UNITS['E.3'] = {
    t: T("Цацраг идэвхт задрал", "Radioactive decay"),
    intro: T("Холбоос энерги ба массын дефект, альфа, бета, гамма задрал, задралын санамсаргүй шинж, хагас задралын үеийг судална. HL түвшинд задралын хуулийг нэмнэ.", "Study binding energy and mass defect, alpha, beta and gamma decay, the random nature of decay, and half-life. HL adds the decay law."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Холбоос энерги ба массын дефект", "Binding energy and mass defect"), T("Цөмийн масс бүрдүүлэгч нуклонуудын массын нийлбэрээс бага. Энэ зөрүү холбоос энергитэй тэнцэнэ. Нэг нуклонд ноогдох холбоос энерги цөмийн тогтвортой байдлыг харуулна.", "The mass of a nucleus is less than the total mass of its nucleons. The difference corresponds to the binding energy. Binding energy per nucleon indicates how stable a nucleus is."), "E = mc²", TBC),
      row(T("Альфа, бета, гамма задрал", "Alpha, beta and gamma decay"), T("Альфа задралд гелийн цөм, бета задралд электрон эсвэл позитрон нейтрино/антинейтринотой хамт, гамма задралд өндөр энергитэй фотон ялгарна. Нэвтрэх ба ионжуулах чадвар нь өөр өөр.", "Alpha decay emits a helium nucleus; beta decay emits an electron or positron with an antineutrino or neutrino; gamma decay emits a high-energy photon. They differ in penetrating and ionising power."), "", TBC),
      row(T("Задралын санамсаргүй шинж", "The random nature of decay"), T("Задрал санамсаргүй бөгөөд аяндаа явагдана: аль цөм хэзээ задрахыг урьдчилан хэлэх боломжгүй ч олон цөмийн хувьд зүй тогтол ажиглагдана.", "Decay is random and spontaneous: we cannot say which nucleus will decay or when, but large numbers follow a clear pattern."), "", TBC),
      row(T("Хагас задралын үе", "Half-life"), T("Цацраг идэвхт цөмийн тоо эсвэл идэвх хоёр дахин буурах хугацаа.", "The time taken for the number of radioactive nuclei, or the activity, to halve."), "", TBC),
      row(T("Задралын хууль (HL)", "The decay law (HL)"), T("Задралын тогтмол нь нэгж хугацаанд цөм задрах магадлал. Идэвх цөмийн тоотой пропорциональ.", "The decay constant is the probability of decay per unit time. Activity is proportional to the number of nuclei."), "N = N₀e^(−λt)", TBC)
    ],
    eq: ["E = mc²","N = N₀ e^(−λt)","A = λN","T½ = ln 2 / λ"],
    pr: [
      { t: T("Загварчлал: Шоогоор хагас задралын үе", "Modelling: Half-life with dice"), d: T("шоо хаях загвар, задралын муруй · Tool 3", "dice-rolling model, decay curve · Tool 3") }
    ],
    res: [T('IB Prepared: E.3', 'IB Prepared: E.3'), T("PhET: Alpha Decay, Beta Decay, Radioactive Dating Game", "PhET: Alpha Decay, Beta Decay, Radioactive Dating Game")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['E.4'] = {
    t: T("Цөмийн хуваагдал", "Fission"),
    intro: T("Цөмийн хуваагдал, ялгарах энерги, гинжин урвал, цөмийн реакторын хэсгүүд, цөмийн хаягдлын менежментийг судална.", "Study fission, the energy released, chain reactions, the parts of a nuclear reactor and the management of nuclear waste."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL")],
    lessons: [
      row(T("Цөмийн хуваагдал", "Nuclear fission"), T("Хүнд цөм хоёр хөнгөн цөмд хуваагдаж энерги ялгаруулна. Хуваагдал аяндаа эсвэл нейтрон шингээснээр өдөөгдөж болно.", "A heavy nucleus splits into two lighter nuclei and releases energy. Fission can be spontaneous or induced by absorbing a neutron."), "", TBC),
      row(T("Ялгарах энерги", "Energy released"), T("Хуваагдлын бүтээгдэхүүний нэг нуклонд ноогдох холбоос энерги их тул массын зөрүү энерги болж ялгарна.", "The fission products have a higher binding energy per nucleon, so the mass difference is released as energy."), "E = Δmc²", TBC),
      row(T("Гинжин урвал", "Chain reaction"), T("Хуваагдал бүрээс гарсан нейтронууд дараагийн хуваагдлыг өдөөнө. Хяналттай гинжин урвалд дунджаар нэг нейтрон дараагийн урвалыг үүсгэнэ.", "Neutrons released by each fission trigger further fissions. In a controlled chain reaction, on average one neutron causes one more fission."), "", TBC),
      row(T("Цөмийн реактор", "The nuclear reactor"), T("Удаашруулагч нейтроныг удаашруулж, удирдах саваа нейтрон шингээж урвалын хурдыг зохицуулна. Дулаан солилцогч дулааныг турбин руу дамжуулна; хамгаалалт цацрагийг хаана.", "The moderator slows neutrons; control rods absorb neutrons to regulate the reaction rate. A heat exchanger transfers thermal energy to the turbines; shielding stops radiation."), "", TBC),
      row(T("Цөмийн хаягдал", "Nuclear waste"), T("Хуваагдлын бүтээгдэхүүний зарим нь урт хагас задралын үетэй тул аюулгүй, урт хугацаанд хадгалах шаардлагатай.", "Some fission products have long half-lives and need safe, long-term storage."), "", TBC)
    ],
    eq: ["E = Δm c²","1 u = 931.5 MeV c⁻²"],
    pr: [
      { t: T("Хэлэлцүүлэг: Цөмийн эрчим хүчний давуу ба сул тал", "Discussion: Benefits and risks of nuclear power"), d: T("эх сурвалжийн үнэлгээ · Inquiry 3", "evaluating sources · Inquiry 3") }
    ],
    res: [T('IB Prepared: E.4', 'IB Prepared: E.4'), T("PhET: Nuclear Fission", "PhET: Nuclear Fission")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };

  UNITS['E.5'] = {
    t: T("Цөмийн нэгдэл ба одод", "Fusion and stars"),
    intro: T("Цөмийн нэгдэл, одны тэнцвэр, Герцшпрунг–Расселын диаграм, одны хувьсал, параллаксаар зай хэмжихийг судална.", "Study fusion, stellar equilibrium, the Hertzsprung–Russell diagram, stellar evolution and measuring distances by parallax."),
    chips: [TBC, T('5 хичээл × 55 мин', '5 lessons × 55 min'), T("SL ба HL", "SL and HL"), T('1 туршилт', '1 practical')],
    lessons: [
      row(T("Цөмийн нэгдэл", "Nuclear fusion"), T("Хөнгөн цөмүүд нэгдэж хүнд цөм үүсгэхдээ энерги ялгаруулна. Цөмүүдийн цахилгаан түлхэлцлийг давахын тулд маш өндөр температур ба нягт хэрэгтэй.", "Light nuclei join to form a heavier nucleus and release energy. Very high temperature and density are needed to overcome the electric repulsion between nuclei."), "", TBC),
      row(T("Одны тэнцвэр", "Equilibrium of a star"), T("Тогтвортой одод гадагш чиглэсэн цацрагийн ба хийн даралт дотогш чиглэсэн таталцлыг тэнцвэржүүлнэ.", "In a stable star the outward radiation and gas pressure balances the inward pull of gravity."), "", TBC),
      row(T("Герцшпрунг–Расселын диаграм", "The Hertzsprung–Russell diagram"), T("Оддыг гэрэлтэлт ба гадаргын температураар байрлуулна. Гол дараалал, улаан аварга, хэт аварга, цагаан одой гэсэн бүсүүд ялгарна.", "Stars are plotted by luminosity and surface temperature. The main sequence, red giants, supergiants and white dwarfs occupy distinct regions."), "L = σAT⁴", TBC),
      row(T("Одны хувьсал", "Stellar evolution"), T("Одны хувьсал ба төгсгөл анхны массаас хамаарна: бага масстай од цагаан одой, их масстай од нейтрон од эсвэл хар нүх болно.", "A star's evolution and fate depend on its initial mass: low-mass stars end as white dwarfs, high-mass stars as neutron stars or black holes."), "", TBC),
      row(T("Одны зайг хэмжих", "Measuring stellar distances"), T("Ойрын оддын зайг параллаксаар хэмжинэ. Гэрэлтэлт ба температураас одны радиусыг олно.", "Distances to nearby stars are measured by parallax. A star's radius follows from its luminosity and temperature."), "d (parsec) = 1 / p (arc-second)", TBC)
    ],
    eq: ["d (pc) = 1 / p (arc-second)","L = σAT⁴","b = L / 4πd²","λ_max T = 2.9 × 10⁻³ m K"],
    pr: [
      { t: T("Өгөгдлийн шинжилгээ: HR диаграм байгуулах", "Data analysis: Plotting an HR diagram"), d: T("оддын өгөгдлөөр график байгуулах · Tool 3", "plotting a graph from star data · Tool 3") }
    ],
    res: [T('IB Prepared: E.5', 'IB Prepared: E.5'), T("PhET: Blackbody Spectrum", "PhET: Blackbody Spectrum")],
    feat: { n: 0 }, sim: false, done: 0, hl: false
  };
})();
