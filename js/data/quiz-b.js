/* Question bank (Асуултын сан) for Theme B, B.1–B.5. Same shape as js/data/quiz.js:
   each question has tag, q, four options o, the index of the right one, and an explanation ex. */
(function () {
  function T(mn, en) { return { mn: mn, en: en }; }
  function Q(tag, q, o, right, ex) { return { tag: tag, q: q, o: o.map(function (x) { return typeof x === 'string' ? T(x, x) : x; }), right: right, ex: ex }; }

  QUIZ['B.1'] = {
    t: T('Дулааны энергийн шилжилт', 'Thermal energy transfers'), sim: false, hl: false,
    qs: [
      Q(T('Температурын шкал', 'Temperature scales'), T('27 °C нь хэдэн кельвин бэ?', 'What is 27 °C in kelvin?'),
        ['246 K', '273 K', '300 K', '327 K'], 2,
        T('T = θ + 273 = 27 + 273 = 300 K.', 'T = θ + 273 = 27 + 273 = 300 K.')),
      Q(T('Хувийн дулаан багтаамж', 'Specific heat capacity'), T('2.0 кг усыг 20 °C-ээс 70 °C хүртэл халаахад хэдэн энерги хэрэгтэй вэ? (c = 4200 J kg⁻¹ K⁻¹)', 'How much energy heats 2.0 kg of water from 20 °C to 70 °C? (c = 4200 J kg⁻¹ K⁻¹)'),
        ['8.4 × 10⁴ J', '2.1 × 10⁵ J', '4.2 × 10⁵ J', '5.9 × 10⁵ J'], 2,
        T('Q = mcΔT = 2.0 × 4200 × 50 = 4.2 × 10⁵ J.', 'Q = mcΔT = 2.0 × 4200 × 50 = 4.2 × 10⁵ J.')),
      Q(T('Далд дулаан', 'Latent heat'), T('0 °C-ийн 0.50 кг мөсийг бүрэн хайлуулахад хэдэн энерги хэрэгтэй вэ? (L_f = 3.3 × 10⁵ J kg⁻¹)', 'How much energy melts 0.50 kg of ice at 0 °C? (L_f = 3.3 × 10⁵ J kg⁻¹)'),
        ['1.65 × 10⁴ J', '1.65 × 10⁵ J', '3.3 × 10⁵ J', '6.6 × 10⁵ J'], 1,
        T('Q = mL = 0.50 × 3.3 × 10⁵ = 1.65 × 10⁵ J. Хайлах үед температур өөрчлөгдөхгүй.', 'Q = mL = 0.50 × 3.3 × 10⁵ = 1.65 × 10⁵ J. The temperature does not change while it melts.')),
      Q(T('Фазын шилжилт', 'Phase change'), T('Хайлж буй бодист энерги өгөхөд температур яагаад тогтмол байдаг вэ?', 'Why does the temperature stay constant while a substance melts, even though energy is supplied?'),
        [T('Энерги бөөмсийн кинетик энергийг ихэсгэдэг', 'The energy increases the kinetic energy of the particles'),
         T('Энерги бөөмсийн потенциал энергийг ихэсгэж, холбоосыг сулруулдаг', 'The energy increases the potential energy of the particles, loosening the bonds'),
         T('Энерги бүгд орчинд алдагддаг', 'All the energy is lost to the surroundings'),
         T('Бөөмсийн тоо ихэсдэг', 'The number of particles increases')], 1,
        T('Фаз өөрчлөгдөх үед бөөмсийн дундаж кинетик энерги (температур) тогтмол, харин потенциал энерги ихэсдэг.', 'During a phase change the mean kinetic energy (temperature) stays the same while the potential energy rises.')),
      Q(T('Стефан–Больцманы хууль', 'Stefan–Boltzmann law'), T('Одны радиус өөрчлөгдөлгүй үнэмлэхүй температур нь 2 дахин ихсэв. Гэрэлтэлт хэд дахин ихсэх вэ?', 'A star\'s absolute temperature doubles while its radius stays the same. By what factor does its luminosity increase?'),
        ['2', '4', '8', '16'], 3,
        T('L = σAT⁴ тул L нь 2⁴ = 16 дахин ихэснэ.', 'L = σAT⁴, so L increases by 2⁴ = 16.')),
      Q(T('Виний хууль', 'Wien\'s law'), T('Нарны цацрагийн оргил долгионы урт ≈ 500 нм. Нарны гадаргын температур ойролцоогоор хэд вэ?', 'The Sun\'s radiation peaks at about 500 nm. What is the Sun\'s surface temperature, roughly?'),
        ['580 K', '2900 K', '5800 K', '14 500 K'], 2,
        T('T = 2.9 × 10⁻³ / 5.0 × 10⁻⁷ = 5800 K.', 'T = 2.9 × 10⁻³ / 5.0 × 10⁻⁷ = 5800 K.'))
    ]
  };

  QUIZ['B.2'] = {
    t: T('Хүлэмжийн нөлөө', 'Greenhouse effect'), sim: false, hl: false,
    qs: [
      Q(T('Альбедо', 'Albedo'), T('Гадаргуу 400 W m⁻² цацраг хүлээн авч, 120 W m⁻²-ийг ойлгоно. Альбедо хэд вэ?', 'A surface receives 400 W m⁻² and reflects 120 W m⁻². What is its albedo?'),
        ['0.12', '0.30', '0.70', '3.3'], 1,
        T('α = ойсон / ирсэн = 120 / 400 = 0.30.', 'α = reflected / incident = 120 / 400 = 0.30.')),
      Q(T('Нарны тогтмол', 'Solar constant'), T('Дэлхийн гадаргын дундаж ирэх эрчмийг олохдоо нарны тогтмолыг яагаад 4-т хуваадаг вэ?', 'Why is the solar constant divided by 4 to find the mean intensity at Earth\'s surface?'),
        [T('Цацрагийн 75% агаар мандалд шингэдэг', '75% of the radiation is absorbed by the atmosphere'),
         T('Цацрагийг πR² дискээр хүлээн авч, 4πR² гадаргуу даяар тараадаг', 'The radiation is intercepted by a πR² disc but spread over a 4πR² surface'),
         T('Дэлхий өдөрт 4 удаа эргэдэг', 'Earth rotates four times a day'),
         T('Альбедо нь 0.25', 'The albedo is 0.25')], 1,
        T('Хүлээн авах талбай πR², гадаргуугийн талбай 4πR²; харьцаа нь 1/4.', 'The intercepting area is πR² and the surface area is 4πR²; the ratio is 1/4.')),
      Q(T('Энергийн тэнцвэр', 'Energy balance'), T('Гариг дунджаар 240 W m⁻² шингээдэг ба хар бие шиг (e = 1) цацруулдаг. Тэнцвэрийн температур ойролцоогоор хэд вэ?', 'A planet absorbs an average of 240 W m⁻² and radiates as a black body (e = 1). What is its equilibrium temperature, roughly?'),
        ['200 K', '255 K', '288 K', '340 K'], 1,
        T('σT⁴ = 240 → T = (240 / 5.67 × 10⁻⁸)^¼ ≈ 255 K.', 'σT⁴ = 240 → T = (240 / 5.67 × 10⁻⁸)^¼ ≈ 255 K.')),
      Q(T('Хүлэмжийн хий', 'Greenhouse gases'), T('Хүлэмжийн хий голчлон ямар цацрагийг шингээдэг вэ?', 'Which radiation do greenhouse gases mainly absorb?'),
        [T('Нарны үзэгдэх гэрэл', 'Visible light from the Sun'), T('Дэлхийн гадаргаас цацарсан хэт улаан туяа', 'Infrared radiation emitted by Earth\'s surface'),
         T('Радио долгион', 'Radio waves'), T('Рентген туяа', 'X-rays')], 1,
        T('Молекулуудын резонансын давтамж хэт улаан туяаны мужид байх тул Дэлхийн цацрагийг шингээнэ.', 'Their resonant frequencies are in the infrared, so they absorb the radiation Earth emits.')),
      Q(T('Хүлэмжийн хий', 'Greenhouse gases'), T('Аль нь хүлэмжийн хий БИШ вэ?', 'Which of these is NOT a greenhouse gas?'),
        ['CO₂', 'CH₄', 'N₂', 'H₂O'], 2,
        T('Азотын молекул (N₂) хэт улаан туяаг бараг шингээдэггүй. CO₂, CH₄, H₂O бол хүлэмжийн хий.', 'Nitrogen (N₂) hardly absorbs infrared. CO₂, CH₄ and H₂O are greenhouse gases.')),
      Q(T('Эргэх холбоо', 'Feedback'), T('Туйлын мөс хайлахад Дэлхийн альбедо ба температурт юу болох вэ?', 'When polar ice melts, what happens to Earth\'s albedo and temperature?'),
        [T('Альбедо өсч, температур буурна', 'Albedo rises, temperature falls'), T('Альбедо буурч, температур өснө', 'Albedo falls, temperature rises'),
         T('Альбедо өөрчлөгдөхгүй', 'Albedo does not change'), T('Хоёулаа буурна', 'Both fall')], 1,
        T('Мөс өндөр альбедотой; хайлбал бараан газар, ус ил гарч илүү их энерги шингээнэ: эерэг эргэх холбоо.', 'Ice has a high albedo; once it melts, darker land and water absorb more energy – a positive feedback.'))
    ]
  };

  QUIZ['B.3'] = {
    t: T('Хийн хуулиуд', 'Gas laws'), sim: false, hl: false,
    qs: [
      Q(T('Даралтын хууль', 'Pressure law'), T('300 K, 100 kPa-тай хийг тогтмол эзэлхүүнд 600 K хүртэл халаав. Даралт хэд болох вэ?', 'A gas at 300 K and 100 kPa is heated to 600 K at constant volume. What is the new pressure?'),
        ['50 kPa', '100 kPa', '200 kPa', '400 kPa'], 2,
        T('P/T тогтмол: P₂ = 100 × 600/300 = 200 kPa.', 'P/T is constant: P₂ = 100 × 600/300 = 200 kPa.')),
      Q(T('Бойлийн хууль', 'Boyle\'s law'), T('Тогтмол температурт хийн эзэлхүүнийг 2 дахин багасгав. Даралт юу болох вэ?', 'At constant temperature a gas is squeezed to half its volume. What happens to the pressure?'),
        [T('Хоёр дахин буурна', 'It halves'), T('Өөрчлөгдөхгүй', 'It stays the same'), T('Хоёр дахин ихэснэ', 'It doubles'), T('Дөрөв дахин ихэснэ', 'It quadruples')], 2,
        T('PV = тогтмол тул V хоёр дахин багасвал P хоёр дахин ихэснэ.', 'PV = constant, so halving V doubles P.')),
      Q(T('Идеал хийн тэгшитгэл', 'Ideal gas equation'), T('1.0 × 10⁵ Pa, 290 K-д 0.024 m³ эзэлхүүнтэй хийд ойролцоогоор хэдэн моль байх вэ?', 'About how many moles of gas occupy 0.024 m³ at 1.0 × 10⁵ Pa and 290 K?'),
        ['0.10 mol', '1.0 mol', '10 mol', '24 mol'], 1,
        T('n = PV / RT = (1.0 × 10⁵ × 0.024) / (8.31 × 290) ≈ 1.0 mol.', 'n = PV / RT = (1.0 × 10⁵ × 0.024) / (8.31 × 290) ≈ 1.0 mol.')),
      Q(T('Кинетик загвар', 'Kinetic model'), T('300 K-д идеал хийн нэг бөөмийн дундаж кинетик энерги хэд вэ?', 'What is the mean kinetic energy of a particle of an ideal gas at 300 K?'),
        ['4.1 × 10⁻²¹ J', '6.2 × 10⁻²¹ J', '1.2 × 10⁻²⁰ J', '3.7 × 10³ J'], 1,
        T('E_k = (3/2)k_BT = 1.5 × 1.38 × 10⁻²³ × 300 ≈ 6.2 × 10⁻²¹ J.', 'E_k = (3/2)k_BT = 1.5 × 1.38 × 10⁻²³ × 300 ≈ 6.2 × 10⁻²¹ J.')),
      Q(T('Кинетик загвар', 'Kinetic model'), T('Хийн үнэмлэхүй температур 2 дахин ихсэхэд бөөмсийн дундаж квадрат хурд (rms) хэд дахин ихсэх вэ?', 'If the absolute temperature of a gas doubles, by what factor does the rms speed of its particles increase?'),
        ['√2', '2', '4', '1/√2'], 0,
        T('½m⟨c²⟩ ∝ T тул ⟨c²⟩ хоёр дахин, √⟨c²⟩ нь √2 дахин ихэснэ.', '½m⟨c²⟩ ∝ T, so ⟨c²⟩ doubles and √⟨c²⟩ increases by √2.')),
      Q(T('Бодит хий', 'Real gases'), T('Бодит хий идеал хийн загвараас хамгийн их ямар нөхцөлд зөрөх вэ?', 'Under which conditions does a real gas differ most from an ideal gas?'),
        [T('Нам даралт, өндөр температур', 'Low pressure, high temperature'), T('Өндөр даралт, нам температур', 'High pressure, low temperature'),
         T('Нам даралт, нам нягт', 'Low pressure, low density'), T('Дунд зэргийн температур, нам нягт', 'Moderate temperature, low density')], 1,
        T('Өндөр даралт, нам температурт бөөмс ойрхон байж, тэдгээрийн эзэлхүүн ба хоорондын хүч мэдэгдэхүйц болно.', 'At high pressure and low temperature the particles are close together, so their volume and the forces between them matter.'))
    ]
  };

  QUIZ['B.4'] = {
    t: T('Термодинамик', 'Thermodynamics'), sim: false, hl: true,
    qs: [
      Q(T('1-р хууль', 'First law'), T('Хий 500 J дулаан авч, 200 J ажил хийв. Дотоод энерги хэрхэн өөрчлөгдөх вэ?', 'A gas absorbs 500 J of heat and does 200 J of work. What is the change in its internal energy?'),
        ['−300 J', '+200 J', '+300 J', '+700 J'], 2,
        T('Q = ΔU + W → ΔU = 500 − 200 = +300 J.', 'Q = ΔU + W → ΔU = 500 − 200 = +300 J.')),
      Q(T('Изобар процесс', 'Isobaric process'), T('2.0 × 10⁵ Pa тогтмол даралтад хийн эзэлхүүн 1.0 × 10⁻³ m³-ээс 3.0 × 10⁻³ m³ болов. Хийн хийсэн ажил хэд вэ?', 'At a constant 2.0 × 10⁵ Pa a gas expands from 1.0 × 10⁻³ m³ to 3.0 × 10⁻³ m³. How much work does it do?'),
        ['200 J', '400 J', '600 J', '800 J'], 1,
        T('W = PΔV = 2.0 × 10⁵ × 2.0 × 10⁻³ = 400 J.', 'W = PΔV = 2.0 × 10⁵ × 2.0 × 10⁻³ = 400 J.')),
      Q(T('Адиабат процесс', 'Adiabatic process'), T('Идеал хий адиабатаар тэлэхэд температур нь юу болох вэ?', 'What happens to the temperature of an ideal gas that expands adiabatically?'),
        [T('Өснө', 'It rises'), T('Буурна', 'It falls'), T('Өөрчлөгдөхгүй', 'It stays the same'), T('Эхлээд өсөөд буурна', 'It rises then falls')], 1,
        T('Q = 0, W > 0 тул ΔU = −W < 0: дотоод энерги, тэгэхээр температур буурна.', 'Q = 0 and W > 0, so ΔU = −W < 0: the internal energy, and so the temperature, falls.')),
      Q(T('Изотерм процесс', 'Isothermal process'), T('Идеал хийг изотермээр шахав. Аль нь зөв бэ?', 'An ideal gas is compressed isothermally. Which statement is correct?'),
        [T('ΔU > 0', 'ΔU > 0'), T('Q = 0', 'Q = 0'), T('ΔU = 0 ба хий дулаан алдана', 'ΔU = 0 and the gas gives out heat'), T('W = 0', 'W = 0')], 2,
        T('T тогтмол тул ΔU = 0; шахалтад W < 0 тул Q = W < 0: хий дулаан алдана.', 'T is constant so ΔU = 0; compression means W < 0, so Q = W < 0: heat leaves the gas.')),
      Q(T('Карногийн цикл', 'Carnot cycle'), T('600 K ба 300 K-ийн хооронд ажиллах хөдөлгүүрийн хамгийн их АҮК хэд вэ?', 'What is the maximum efficiency of an engine working between 600 K and 300 K?'),
        ['25%', '50%', '67%', '100%'], 1,
        T('η = 1 − T_c/T_h = 1 − 300/600 = 0.50.', 'η = 1 − T_c/T_h = 1 − 300/600 = 0.50.')),
      Q(T('Энтропи', 'Entropy'), T('400 K тогтмол температурт систем 200 J энерги шингээв. Энтропийн өөрчлөлт хэд вэ?', 'A system absorbs 200 J at a constant 400 K. What is its change in entropy?'),
        ['0.50 J K⁻¹', '2.0 J K⁻¹', '200 J K⁻¹', '8.0 × 10⁴ J K⁻¹'], 0,
        T('ΔS = ΔQ / T = 200 / 400 = 0.50 J K⁻¹.', 'ΔS = ΔQ / T = 200 / 400 = 0.50 J K⁻¹.'))
    ]
  };

  QUIZ['B.5'] = {
    t: T('Гүйдэл ба хэлхээ', 'Current and circuits'), sim: false, hl: false,
    qs: [
      Q(T('Гүйдэл ба цэнэг', 'Current and charge'), T('2.0 A гүйдэл 30 с гүйхэд хэдэн кулон цэнэг өнгөрөх вэ?', 'How much charge flows when a current of 2.0 A flows for 30 s?'),
        ['15 C', '32 C', '60 C', '120 C'], 2,
        T('q = It = 2.0 × 30 = 60 C.', 'q = It = 2.0 × 30 = 60 C.')),
      Q(T('Зэрэгцээ холболт', 'Parallel resistors'), T('6 Ω ба 3 Ω резисторыг зэрэгцээ холбов. Нийт эсэргүүцэл хэд вэ?', 'A 6 Ω and a 3 Ω resistor are connected in parallel. What is the total resistance?'),
        ['2 Ω', '4.5 Ω', '9 Ω', '18 Ω'], 0,
        T('R = R₁R₂ / (R₁ + R₂) = 18 / 9 = 2 Ω.', 'R = R₁R₂ / (R₁ + R₂) = 18 / 9 = 2 Ω.')),
      Q(T('Цахилгаан чадал', 'Electrical power'), T('230 V-д 10 A гүйдэл татдаг халаагуурын чадал хэд вэ?', 'A heater draws 10 A from a 230 V supply. What is its power?'),
        ['23 W', '230 W', '2300 W', '5290 W'], 2,
        T('P = IV = 10 × 230 = 2300 W.', 'P = IV = 10 × 230 = 2300 W.')),
      Q(T('Хувийн эсэргүүцэл', 'Resistivity'), T('Утасны урт ба диаметрийг хоёуланг нь 2 дахин ихэсгэв. Эсэргүүцэл юу болох вэ?', 'A wire\'s length and diameter are both doubled. What happens to its resistance?'),
        [T('Хоёр дахин буурна', 'It halves'), T('Өөрчлөгдөхгүй', 'It stays the same'), T('Хоёр дахин ихэснэ', 'It doubles'), T('Дөрөв дахин ихэснэ', 'It quadruples')], 0,
        T('R = ρL/A: L × 2, A × 4 тул R × 2/4 = ½.', 'R = ρL/A: L × 2 and A × 4, so R × 2/4 = ½.')),
      Q(T('Дотоод эсэргүүцэл', 'Internal resistance'), T('ЦХХ 12 V, дотоод эсэргүүцэл 1.0 Ω-той элементэд 5.0 Ω резистор залгав. Клеммийн хүчдэл хэд вэ?', 'A cell of emf 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω resistor. What is the terminal p.d.?'),
        ['2.0 V', '10 V', '12 V', '14 V'], 1,
        T('I = ε/(R + r) = 12/6 = 2.0 A; V = ε − Ir = 12 − 2.0 = 10 V.', 'I = ε/(R + r) = 12/6 = 2.0 A; V = ε − Ir = 12 − 2.0 = 10 V.')),
      Q(T('V–I шинж чанар', 'I–V characteristics'), T('Чийдэнгийн утасны V–I график яагаад муруй байдаг вэ?', 'Why is the I–V graph of a filament lamp curved?'),
        [T('Гүйдэл ихсэхэд утас халж, эсэргүүцэл нь өсдөг', 'As the current rises the filament heats up and its resistance increases'),
         T('Утас нэг чиглэлд л гүйдэл нэвтрүүлдэг', 'The filament conducts in one direction only'),
         T('Утасны эсэргүүцэл тогтмол', 'The filament\'s resistance is constant'),
         T('Гүйдэл ихсэхэд эсэргүүцэл буурдаг', 'The resistance falls as the current rises')], 0,
        T('Халсан металлын ионууд илүү хэлбэлзэж, электронтой олон мөргөлдөх тул эсэргүүцэл өсөж, график муруйна.', 'In the hot metal the ions vibrate more and collide with electrons more often, so the resistance rises and the graph curves.'))
    ]
  };
})();
