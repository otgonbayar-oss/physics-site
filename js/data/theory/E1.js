/* Theme E Nuclear and quantum physics: E.1 Structure of the atom, E.2 Quantum physics (HL),
   E.3 Radioactive decay, E.4 Fission, E.5 Fusion and stars – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['E.1'] = {
    t: T('Атомын бүтэц', 'Structure of the atom'),
    intro: T(
      'Альфа бөөмийн сарнилын туршилт атом жижиг, нягт, эерэг цөмтэй болохыг харуулсан. Атомын цацаргалт ба шингээлтийн спектр нь электроны энерги зөвхөн тодорхой утга авдгийг нотолдог.',
      'The alpha-scattering experiment showed that an atom has a small, dense, positive nucleus. Emission and absorption spectra show that the electrons in an atom can only have certain energies.'
    ),
    know: [
      T('Гейгер–Марсден–Резерфордын туршилт ба цөмийн нээлт', 'the Geiger–Marsden–Rutherford experiment and the discovery of the nucleus'),
      T('нуклидын тэмдэглэгээ: A, Z, N', 'nuclide notation: A, Z and N'),
      T('цацаргалтын ба шингээлтийн спектр; дискрет энергийн түвшин', 'emission and absorption spectra; discrete energy levels'),
      T('фотоны энерги E = hf', 'photon energy E = hf'),
      T('HL: цөмийн радиус, хамгийн ойртох зай, Борын загвар', 'HL: nuclear radius, distance of closest approach and the Bohr model')
    ],
    skills: [
      T('сарнилын туршилтын ажиглалт бүрээс дүгнэлт гаргах', 'state what each observation of the scattering experiment shows'),
      T('түвшин хоорондын шилжилтээс фотоны давтамж, долгионы уртыг олох', 'find photon frequencies and wavelengths from transitions between levels'),
      T('спектрээр химийн найрлагыг тодорхойлохыг тайлбарлах', 'explain how spectra identify chemical composition'),
      T('HL: R = R₀A^⅓ ба E = −13.6 / n² эВ-ийг хэрэглэх', 'HL: use R = R₀A^⅓ and E = −13.6 / n² eV')
    ],
    sections: [
      {
        id: 'nucleus',
        t: T('Цөмийн нээлт', 'Discovery of the nucleus'),
        blocks: [
          P('Гейгер, Марсден нар Резерфордын удирдлагаар альфа бөөмсийг нимгэн алтан ялтас руу чиглүүлж, сарнисан бөөмсийг өнцөг бүрд тоолсон.',
            'Working under Rutherford, Geiger and Marsden fired alpha particles at thin gold foil and counted the scattered particles at each angle.'),
          TB([T('Ажиглалт', 'Observation'), T('Дүгнэлт', 'Conclusion')], [
            [T('Ихэнх альфа бөөм бараг хазайлгүй нэвтэрсэн', 'Most alpha particles passed almost straight through'), T('Атомын ихэнх хэсэг хоосон орон зай', 'Most of the atom is empty space')],
            [T('Цөөн хэсэг нь их өнцгөөр хазайсан', 'A few were deflected through large angles'), T('Эерэг цэнэг маш бага эзлэхүүнд төвлөрсөн', 'The positive charge is concentrated in a very small volume')],
            [T('Маш цөөн нь (≈ 8000-д 1) буцаж ойсон', 'Very few (about 1 in 8000) bounced back'), T('Цөм альфа бөөмөөс хамаагүй их масстай', 'The nucleus is much more massive than an alpha particle')]
          ]),
          P('Энэ үр дүн эерэг цэнэг атомын бүх эзлэхүүнээр тархсан гэж үздэг Томсоны загвартай зөрчилдсөн тул цөмт загвар гарч ирсэн.',
            'These results could not be explained by Thomson\'s model, in which the positive charge is spread through the whole atom, so the nuclear model replaced it.')
        ]
      },
      {
        id: 'notation',
        t: T('Нуклидын тэмдэглэгээ', 'Nuclide notation'),
        blocks: [
          E(
            [T('Нуклид', 'Nuclide'), 'ᴬ_Z X'],
            [T('Нейтроны тоо', 'Neutron number'), 'N = A − Z']
          ),
          L(
            T('Z: протоны тоо (атомын дугаар), элементийг тодорхойлно.', 'Z: proton number (atomic number); it fixes the element.'),
            T('A: нуклоны тоо (массын тоо) = протон + нейтрон.', 'A: nucleon number (mass number) = protons + neutrons.'),
            T('Изотоп: Z ижил, N өөр цөмүүд. Химийн шинж ижил, цөмийн шинж өөр.', 'Isotopes: nuclei with the same Z but different N. Same chemistry, different nuclear properties.')
          )
        ]
      },
      {
        id: 'spectra',
        t: T('Спектр ба энергийн түвшин', 'Spectra and energy levels'),
        blocks: [
          P('Атомын электрон зөвхөн тодорхой (дискрет) энергийн түвшинд оршино. Электрон дээд түвшнээс доод түвшинд шилжихэд түвшнүүдийн энергийн ялгавартай тэнцүү энергитэй нэг фотон цацарна. Тохирох энергитэй фотоныг шингээвэл дээд түвшинд шилжинэ.',
            'An electron in an atom can only occupy certain discrete energy levels. When it drops from a higher level to a lower one it emits one photon whose energy equals the difference between the levels. Absorbing a photon of exactly the right energy moves it up.'),
          E(
            [T('Фотоны энерги', 'Photon energy'), 'E = hf = hc / λ'],
            [T('Шилжилт', 'Transition'), 'hf = E₂ − E₁'],
            [T('Планкийн тогтмол', 'Planck constant'), 'h = 6.63 × 10⁻³⁴ J s']
          ),
          L(
            T('Цацаргалтын спектр: халуун сийрэг хий харанхуй дэвсгэр дээр тод өнгөт шугамууд гаргана.', 'Emission spectrum: a hot low-density gas gives bright coloured lines on a dark background.'),
            T('Шингээлтийн спектр: цагаан гэрэл хүйтэн хийгээр өнгөрөхөд тасралтгүй спектр дээр харанхуй шугамууд гарна, яг тэр элементийн цацаргалтын шугамын байрлалд.', 'Absorption spectrum: white light passed through a cool gas shows dark lines on a continuous spectrum, at the same places as that element\'s emission lines.'),
            T('Элемент бүр өөрийн гэсэн шугамын багцтай («хурууны хээ») тул од, хийн найрлагыг спектрээр тодорхойлно.', 'Every element has its own set of lines (a "fingerprint"), so spectra reveal the composition of stars and gases.')
          ),
          EX(T('Электрон −1.51 эВ түвшнээс −3.40 эВ түвшинд шилжив. Цацарсан фотоны долгионы уртыг ол.', 'An electron drops from the −1.51 eV level to the −3.40 eV level. Find the wavelength of the photon emitted.'), [
            T('ΔE = 3.40 − 1.51 = 1.89 эВ = 1.89 × 1.60 × 10⁻¹⁹ = 3.02 × 10⁻¹⁹ Ж', 'ΔE = 3.40 − 1.51 = 1.89 eV = 1.89 × 1.60 × 10⁻¹⁹ = 3.02 × 10⁻¹⁹ J'),
            T('λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 3.02 × 10⁻¹⁹ ≈ 6.6 × 10⁻⁷ м (улаан гэрэл)', 'λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 3.02 × 10⁻¹⁹ ≈ 6.6 × 10⁻⁷ m (red light)')
          ]),
          TIP('Тооцооны өмнө эВ-ийг заавал жоуль руу шилжүүл: 1 эВ = 1.60 × 10⁻¹⁹ Ж.',
            'Always convert eV to joules before calculating: 1 eV = 1.60 × 10⁻¹⁹ J.')
        ]
      },
      {
        id: 'hl',
        t: T('HL: Цөмийн радиус ба Борын загвар', 'HL: Nuclear radius and the Bohr model'),
        blocks: [
          E(
            [T('Цөмийн радиус', 'Nuclear radius'), 'R = R₀ A^⅓,  R₀ ≈ 1.2 × 10⁻¹⁵ m'],
            [T('Хамгийн ойртох зай', 'Closest approach'), 'E_k = k (2e)(Ze) / r'],
            [T('Устөрөгчийн түвшин', 'Hydrogen levels'), 'E = −13.6 / n²  eV'],
            [T('Өнцгийн моментын квантлалт', 'Quantised angular momentum'), 'mvr = nh / 2π']
          ),
          L(
            T('R ∝ A^⅓ тул цөмийн эзлэхүүн A-тай пропорциональ: бүх цөмийн нягт ойролцоогоор ижил (≈ 2 × 10¹⁷ кг/м³).', 'Because R ∝ A^⅓, nuclear volume is proportional to A: all nuclei have about the same density (≈ 2 × 10¹⁷ kg m⁻³).'),
            T('Хамгийн ойртох зай: чанх цөм рүү чиглэсэн альфа бөөмийн кинетик энерги бүхэлдээ цахилгаан потенциал энерги болох цэг. Цөмийн радиусын дээд хязгаарыг өгнө.', 'Distance of closest approach: where an alpha particle aimed straight at a nucleus has turned all its kinetic energy into electric potential energy. It gives an upper limit for the nuclear radius.'),
            T('Маш өндөр энергитэй альфа бөөмс цөмд хүрэлцэн ойртож, хүчтэй цөмийн хүч үйлчилснээр Резерфордын сарнилын томьёоноос хазайна.', 'At very high energies alpha particles get close enough for the strong nuclear force to act, so the results deviate from Rutherford scattering.'),
            T('Борын загвар: электрон зөвхөн mvr = nh / 2π нөхцөлийг хангах тойрог замд цацаргалгүй оршино. Устөрөгчийн спектрийг зөв тайлбарладаг боловч олон электронт атомд тохирохгүй.', 'Bohr model: the electron can only be in orbits for which mvr = nh / 2π, where it does not radiate. It explains the hydrogen spectrum but fails for atoms with many electrons.')
          ),
          EX(T('Устөрөгчийн атом n = 4-өөс n = 2 түвшинд шилжихэд цацрах фотоны энергийг ол.', 'Find the energy of the photon emitted when a hydrogen atom goes from n = 4 to n = 2.'), [
            T('E₄ = −13.6 / 16 = −0.85 эВ, E₂ = −13.6 / 4 = −3.40 эВ', 'E₄ = −13.6 / 16 = −0.85 eV, E₂ = −13.6 / 4 = −3.40 eV'),
            T('ΔE = 3.40 − 0.85 = 2.55 эВ', 'ΔE = 3.40 − 0.85 = 2.55 eV')
          ])
        ]
      }
    ]
  };

  THEORY['E.2'] = {
    t: T('Квант физик', 'Quantum physics'), hl: true,
    intro: T(
      'Зөвхөн HL. Гэрэл зарим туршилтад долгион, заримд нь бөөм мэт авирладаг; электрон ч мөн адил. Фотоэффект ба Комптоны сарнил гэрлийн бөөмлөг шинжийг, электроны дифракц бодисын долгионлог шинжийг нотолдог.',
      'HL only. Light behaves as a wave in some experiments and as particles in others, and so do electrons. The photoelectric effect and Compton scattering show the particle nature of light; electron diffraction shows the wave nature of matter.'
    ),
    know: [
      T('фотоэффект ба түүний гэрлийн бөөмлөг шинжийн нотолгоо болох нь', 'the photoelectric effect as evidence for the particle nature of light'),
      T('гаралтын ажил, босго давтамж, Эйнштейний тэгшитгэл', 'work function, threshold frequency and Einstein\'s equation'),
      T('бодисын долгион ба де Бройлийн долгионы урт', 'matter waves and the de Broglie wavelength'),
      T('Комптоны сарнил', 'Compton scattering')
    ],
    skills: [
      T('E_max = hf − Φ-ээр бодлого бодох; E_max–f графикийг тайлбарлах', 'solve problems with E_max = hf − Φ and interpret the E_max–f graph'),
      T('долгионы онол фотоэффектийг яагаад тайлбарлаж чаддаггүйг тайлбарлах', 'explain why the wave theory cannot account for the photoelectric effect'),
      T('λ = h / p-г хэрэглэх', 'use λ = h / p'),
      T('Комптоны шилжилтийг тооцох', 'calculate the Compton shift')
    ],
    sections: [
      {
        id: 'photoelectric',
        t: T('Фотоэффект', 'The photoelectric effect'),
        blocks: [
          D(T('Фотоэффект', 'Photoelectric effect'), 'Хангалттай өндөр давтамжтай гэрэл металлын гадаргад тусахад электрон сугаран гарах үзэгдэл.', 'The emission of electrons from a metal surface when light of high enough frequency falls on it.'),
          E(
            [T('Эйнштейний тэгшитгэл', 'Einstein\'s equation'), 'E_max = hf − Φ'],
            [T('Босго давтамж', 'Threshold frequency'), 'f₀ = Φ / h'],
            [T('Зогсоох хүчдэл', 'Stopping potential'), 'eV_s = E_max']
          ),
          TB([T('Ажиглалт', 'Observation'), T('Долгионы онолын таамаг', 'Wave theory predicts'), T('Фотоны тайлбар', 'Photon explanation')], [
            [T('Босго давтамжаас доош электрон гарахгүй, эрчим хичнээн их байсан ч', 'No electrons below the threshold frequency, however intense the light'), T('хангалттай эрчимтэй бол аль ч давтамжид гарна', 'any frequency should work if intense enough'), T('нэг фотон нэг электронд энергиэ өгнө; hf < Φ бол хүрэлцэхгүй', 'one photon gives its energy to one electron; if hf < Φ it is not enough')],
            [T('Электрон хоцрогдолгүй шууд гарна', 'Emission starts with no delay'), T('сул гэрэлд энерги хуримтлагдтал хугацаа орно', 'dim light should need time to build up energy'), T('энерги нэг фотоноор нэг дор ирнэ', 'the energy arrives all at once in a photon')],
            [T('Хамгийн их кинетик энерги давтамжаас хамаарна, эрчмээс хамаарахгүй', 'Maximum kinetic energy depends on frequency, not intensity'), T('эрчим ихсэхэд энерги ихэснэ', 'more intensity should give more energy'), T('E_max = hf − Φ', 'E_max = hf − Φ')],
            [T('Эрчим ихсэхэд электроны тоо (гүйдэл) ихэснэ', 'Greater intensity gives more electrons (more current)'), '—', T('секундэд ирэх фотоны тоо ихэснэ', 'more photons arrive each second')]
          ]),
          F('photo', T('Хамгийн их кинетик энергийн давтамжаас хамаарах график: налуу нь h, хэвтээ огтлолцол f₀, босоо огтлолцол −Φ', 'Maximum kinetic energy against frequency: the gradient is h, the x-intercept f₀ and the y-intercept −Φ')),
          EX(T('Гаралтын ажил нь 2.3 эВ металлд 4.0 × 10⁻⁷ м долгионы урттай гэрэл тусав. Электроны хамгийн их кинетик энергийг ол.', 'Light of wavelength 4.0 × 10⁻⁷ m falls on a metal of work function 2.3 eV. Find the maximum kinetic energy of the electrons.'), [
            T('hf = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 4.0 × 10⁻⁷ = 4.97 × 10⁻¹⁹ Ж = 3.1 эВ', 'hf = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 4.0 × 10⁻⁷ = 4.97 × 10⁻¹⁹ J = 3.1 eV'),
            T('E_max = 3.1 − 2.3 = 0.8 эВ', 'E_max = 3.1 − 2.3 = 0.8 eV')
          ])
        ]
      },
      {
        id: 'matter',
        t: T('Бодисын долгион', 'Matter waves'),
        blocks: [
          E([T('Де Бройлийн долгионы урт', 'De Broglie wavelength'), 'λ = h / p = h / mv']),
          P('Де Бройль импульстэй бөөм бүр долгионы шинжтэй гэж таамагласан. Электроны цацрагийг нимгэн талстаар (графит) нэвтрүүлэхэд дэлгэцэн дээр дифракцын цагиргууд гардаг нь үүнийг баталсан. Хурдасгах хүчдэлийг ихэсгэхэд импульс ихсэж, долгионы урт багасах тул цагиргууд жижгэрнэ.',
            'De Broglie proposed that every particle with momentum has a wave nature. This was confirmed when a beam of electrons passed through a thin crystal (graphite) gave diffraction rings on a screen. A higher accelerating voltage means more momentum and a shorter wavelength, so the rings get smaller.'),
          EX(T('150 В хүчдэлээр хурдассан электроны де Бройлийн долгионы уртыг ол.', 'Find the de Broglie wavelength of an electron accelerated through 150 V.'), [
            T('p = √(2meV) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 150) = 6.6 × 10⁻²⁴ кг м/с', 'p = √(2meV) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 150) = 6.6 × 10⁻²⁴ kg m s⁻¹'),
            T('λ = h / p ≈ 1.0 × 10⁻¹⁰ м, атом хоорондын зайтай ойролцоо', 'λ = h / p ≈ 1.0 × 10⁻¹⁰ m, similar to the spacing of atoms')
          ])
        ]
      },
      {
        id: 'compton',
        t: T('Комптоны сарнил', 'Compton scattering'),
        blocks: [
          P('Рентген фотон бараг чөлөөт электронтой мөргөлдөж сарнихад долгионы урт нь ихэсдэг. Үүнийг фотон p = h / λ импульстэй бөөм мэт электронтой мөргөлдөж, энерги ба импульс хоёулаа хадгалагдана гэж үзэж тайлбарлана. Долгионы онолоор долгионы урт өөрчлөгдөх ёсгүй.',
            'When an X-ray photon scatters off a nearly free electron its wavelength increases. This is explained by treating the photon as a particle with momentum p = h / λ that collides with the electron, conserving both energy and momentum. Wave theory predicts no change in wavelength.'),
          E(
            [T('Комптоны шилжилт', 'Compton shift'), 'λ_f − λ_i = (h / mₑc)(1 − cos θ)'],
            [T('Фотоны импульс', 'Photon momentum'), 'p = h / λ = E / c']
          ),
          L(
            T('θ нь фотоны сарнилын өнцөг. θ = 0 үед шилжилт тэг, θ = 180° үед хамгийн их (2h / mₑc).', 'θ is the scattering angle of the photon. The shift is zero at θ = 0 and greatest at θ = 180° (2h / mₑc).'),
            T('h / mₑc ≈ 2.43 × 10⁻¹² м. Шилжилт тусах долгионы уртаас хамаарахгүй.', 'h / mₑc ≈ 2.43 × 10⁻¹² m. The shift does not depend on the incident wavelength.'),
            T('Фотоны алдсан энерги электроны кинетик энерги болно.', 'The energy lost by the photon becomes kinetic energy of the electron.')
          ),
          TB([T('Нотолгоо', 'Evidence'), T('Юуг харуулдаг', 'What it shows')], [
            [T('Интерференц, дифракц', 'Interference and diffraction'), T('гэрэл долгион мэт', 'light as a wave')],
            [T('Фотоэффект, Комптоны сарнил', 'Photoelectric effect and Compton scattering'), T('гэрэл бөөм мэт', 'light as particles')],
            [T('Электроны дифракц', 'Electron diffraction'), T('бодис долгион мэт', 'matter as a wave')]
          ])
        ]
      }
    ]
  };

  THEORY['E.3'] = {
    t: T('Цацраг идэвхт задрал', 'Radioactive decay'),
    intro: T(
      'Тогтворгүй цөм аяндаа задарч альфа, бета, гамма цацраг ялгаруулна. Энэ бүлэгт холбоос энерги, задралын төрлүүд, хагас задралын үе, HL түвшинд задралын хуулийг судална.',
      'Unstable nuclei decay spontaneously, emitting alpha, beta or gamma radiation. This unit covers binding energy, the types of decay and half-life, and at HL the decay law.'
    ),
    know: [
      T('массын дефект, холбоос энерги, нэг нуклонд ногдох холбоос энерги', 'mass defect, binding energy and binding energy per nucleon'),
      T('масс–энергийн эквивалент E = mc²', 'mass–energy equivalence, E = mc²'),
      T('хүчтэй цөмийн хүч', 'the strong nuclear force'),
      T('альфа, бета-хасах, бета-нэмэх, гамма задрал; нейтрино', 'alpha, beta-minus, beta-plus and gamma decay; neutrinos'),
      T('задралын санамсаргүй, аяндаа явагдах шинж; идэвх; хагас задралын үе', 'the random and spontaneous nature of decay; activity; half-life'),
      T('HL: задралын тогтмол ба задралын хууль; цөмийн энергийн түвшний нотолгоо', 'HL: the decay constant and decay law; evidence for nuclear energy levels')
    ],
    skills: [
      T('задралын тэгшитгэлийг тэнцвэржүүлэх', 'balance decay equations'),
      T('массын дефектээс холбоос энергийг тооцох', 'calculate binding energy from mass defect'),
      T('хагас задралын үеийг графикаас болон тооцоогоор олох', 'find half-lives from graphs and by calculation'),
      T('HL: N = N₀e^(−λt), A = λN-г хэрэглэх', 'HL: use N = N₀e^(−λt) and A = λN')
    ],
    sections: [
      {
        id: 'binding',
        t: T('Холбоос энерги ба массын дефект', 'Binding energy and mass defect'),
        blocks: [
          D(T('Массын дефект', 'Mass defect'), 'Цөмийг бүрдүүлэгч нуклонуудын тус тусын массын нийлбэр ба цөмийн массын ялгавар. Цөмийн масс үргэлж бага.', 'The difference between the total mass of the separate nucleons and the mass of the nucleus. The nucleus always has less mass.'),
          D(T('Холбоос энерги', 'Binding energy'), 'Цөмийг тус тусдаа нуклон болгон бүрэн салгахад шаардагдах хамгийн бага энерги.', 'The minimum energy needed to separate a nucleus completely into its individual nucleons.'),
          E(
            [T('Масс–энергийн эквивалент', 'Mass–energy equivalence'), 'E = mc²'],
            [T('Атомын массын нэгж', 'Atomic mass unit'), '1 u = 931.5 MeV c⁻²']
          ),
          F('binding', T('Нэг нуклонд ногдох холбоос энерги: оргил нь төмөр-56 орчимд (≈ 8.8 МэВ)', 'Binding energy per nucleon: the peak is near iron-56 (about 8.8 MeV)')),
          L(
            T('Нэг нуклонд ногдох холбоос энерги их байх тусам цөм тогтвортой.', 'The higher the binding energy per nucleon, the more stable the nucleus.'),
            T('Хөнгөн цөмүүд нэгдэхэд (нэгдэл) эсвэл хүнд цөм хуваагдахад бүтээгдэхүүн нь оргилд ойртож, энерги ялгарна.', 'When light nuclei join (fusion) or a heavy nucleus splits (fission) the products move towards the peak and energy is released.'),
            T('Хүчтэй цөмийн хүч: нуклонуудын хоорондох маш богино зайн (≈ 10⁻¹⁵ м) татах хүч; протонуудын цахилгаан түлхэлцлийг давна.', 'The strong nuclear force is a very short-range (about 10⁻¹⁵ m) attraction between nucleons that overcomes the electric repulsion of the protons.')
          ),
          EX(T('Гелий-4 цөмийн масс 4.0015 u. Протон 1.0073 u, нейтрон 1.0087 u. Нэг нуклонд ногдох холбоос энергийг ол.', 'A helium-4 nucleus has mass 4.0015 u. A proton is 1.0073 u and a neutron 1.0087 u. Find the binding energy per nucleon.'), [
            T('Массын дефект = 2(1.0073) + 2(1.0087) − 4.0015 = 0.0305 u', 'Mass defect = 2(1.0073) + 2(1.0087) − 4.0015 = 0.0305 u'),
            T('Холбоос энерги = 0.0305 × 931.5 = 28.4 МэВ', 'Binding energy = 0.0305 × 931.5 = 28.4 MeV'),
            T('Нэг нуклонд: 28.4 / 4 = 7.1 МэВ', 'Per nucleon: 28.4 / 4 = 7.1 MeV')
          ])
        ]
      },
      {
        id: 'decays',
        t: T('Альфа, бета, гамма задрал', 'Alpha, beta and gamma decay'),
        blocks: [
          TB([T('Төрөл', 'Type'), T('Юу ялгарах вэ', 'What is emitted'), T('Цөмийн өөрчлөлт', 'Change to the nucleus'), T('Нэвтрэх чадвар', 'Penetration'), T('Ионжуулах чадвар', 'Ionising power')], [
            [T('Альфа α', 'Alpha α'), T('гелийн цөм ⁴₂He', 'helium nucleus ⁴₂He'), 'A − 4, Z − 2', T('цаас, хэдэн см агаар', 'paper, a few cm of air'), T('хүчтэй', 'strong')],
            [T('Бета-хасах β⁻', 'Beta-minus β⁻'), T('электрон + антинейтрино', 'electron + antineutrino'), T('A хэвээр, Z + 1', 'A same, Z + 1'), T('хэдэн мм хөнгөн цагаан', 'a few mm of aluminium'), T('дунд', 'medium')],
            [T('Бета-нэмэх β⁺', 'Beta-plus β⁺'), T('позитрон + нейтрино', 'positron + neutrino'), T('A хэвээр, Z − 1', 'A same, Z − 1'), T('β⁻-тэй төстэй', 'similar to β⁻'), T('дунд', 'medium')],
            [T('Гамма γ', 'Gamma γ'), T('өндөр энергитэй фотон', 'high-energy photon'), T('өөрчлөгдөхгүй', 'no change'), T('зузаан хар тугалга, бетон', 'thick lead or concrete'), T('сул', 'weak')]
          ]),
          L(
            T('β⁻ задралд нейтрон протон болно: n → p + e⁻ + ν̄. β⁺ задралд протон нейтрон болно: p → n + e⁺ + ν.', 'In β⁻ decay a neutron becomes a proton: n → p + e⁻ + ν̄. In β⁺ decay a proton becomes a neutron: p → n + e⁺ + ν.'),
            T('Тэгшитгэлд нуклоны тоо ба цэнэг хоёулаа хадгалагдана.', 'Nucleon number and charge are both conserved in every decay equation.'),
            T('Задралд ялгарах энерги = (эх цөмийн масс − бүтээгдэхүүний масс) × c².', 'Energy released in a decay = (mass of parent − mass of products) × c².')
          ),
          TIP('Тэгшитгэл бичсэний дараа дээд (A) ба доод (Z) тоонуудын нийлбэр хоёр талд тэнцүү эсэхийг шалга. Бета задралд нейтрино эсвэл антинейтриног мартаж болохгүй.',
            'After writing an equation check that the top (A) and bottom (Z) numbers add up on both sides. Do not forget the neutrino or antineutrino in beta decay.')
        ]
      },
      {
        id: 'halflife',
        t: T('Санамсаргүй шинж ба хагас задралын үе', 'Randomness and half-life'),
        blocks: [
          L(
            T('Санамсаргүй: аль цөм хэзээ задрахыг урьдчилан хэлэх боломжгүй; зөвхөн магадлалыг мэднэ.', 'Random: we cannot predict which nucleus will decay or when; only the probability is known.'),
            T('Аяндаа: задралд температур, даралт, химийн холбоо зэрэг гадны нөхцөл нөлөөлөхгүй.', 'Spontaneous: decay is not affected by outside conditions such as temperature, pressure or chemical bonding.')
          ),
          D(T('Хагас задралын үе T½', 'Half-life T½'), 'Дээж дэх цацраг идэвхт цөмийн тоо (эсвэл идэвх) хоёр дахин багасах хугацаа.', 'The time taken for the number of radioactive nuclei in a sample (or its activity) to halve.'),
          D(T('Идэвх A', 'Activity A'), 'Нэгж хугацаанд задрах цөмийн тоо. Нэгж: беккерель (1 Бк = секундэд 1 задрал).', 'The number of nuclei decaying per unit time. Unit: becquerel (1 Bq = 1 decay per second).'),
          F('decay', T('Задралын муруй: хагас задралын үе бүрд үлдсэн цөмийн тоо хоёр дахин багасна', 'Decay curve: the number of nuclei left halves in every half-life')),
          P('Дэвсгэр цацраг: байгаль орчинд үргэлж байдаг цацраг (радон хий, чулуулаг, сансрын цацраг, эмнэлгийн хэрэглээ). Хэмжсэн тооллогоос дэвсгэр тооллогыг хасаж засвар хийнэ.',
            'Background radiation is always present in the environment (radon gas, rocks, cosmic rays, medical uses). Subtract the background count from the measured count to correct a reading.'),
          EX(T('Дээжийн идэвх 6400 Бк. Хагас задралын үе 8 өдөр. 32 өдрийн дараах идэвхийг ол.', 'A sample has an activity of 6400 Bq and a half-life of 8 days. Find its activity after 32 days.'), [
            T('32 / 8 = 4 хагас задралын үе', '32 / 8 = 4 half-lives'),
            T('A = 6400 / 2⁴ = 400 Бк', 'A = 6400 / 2⁴ = 400 Bq')
          ])
        ]
      },
      {
        id: 'hl',
        t: T('HL: Задралын хууль', 'HL: The decay law'),
        blocks: [
          D(T('Задралын тогтмол λ', 'Decay constant λ'), 'Нэг цөм нэгж хугацаанд задрах магадлал. Нэгж: с⁻¹.', 'The probability that a nucleus decays per unit time. Unit: s⁻¹.'),
          E(
            [T('Задралын хууль', 'Decay law'), 'N = N₀ e^(−λt)'],
            [T('Идэвх', 'Activity'), 'A = λN = λN₀ e^(−λt)'],
            [T('Хагас задралын үе', 'Half-life'), 'T½ = ln 2 / λ']
          ),
          L(
            T('Альфа бөөмс ба гамма фотонууд зөвхөн тодорхой (дискрет) энергитэй гардаг нь цөм дискрет энергийн түвшинтэйг нотолно.', 'Alpha particles and gamma photons come out with discrete energies, which is evidence that nuclei have discrete energy levels.'),
            T('Бета бөөмсийн энергийн спектр тасралтгүй. Энерги ба импульс хадгалагдахын тулд гуравдагч бөөм (нейтрино) байх ёстой гэж үүнээс таамагласан.', 'Beta particles have a continuous range of energies. This led to the prediction of a third particle (the neutrino) so that energy and momentum are conserved.'),
            T('Тогтвортой хөнгөн цөмд N ≈ Z. Хүнд цөмд протонуудын түлхэлцлийг тэнцвэржүүлэхийн тулд нейтрон илүү олон байх шаардлагатай (N > Z).', 'Stable light nuclei have N ≈ Z. Heavy nuclei need more neutrons than protons (N > Z) to balance the repulsion of the protons.'),
            T('Нейтрон ихтэй цөм β⁻, протон ихтэй цөм β⁺, маш хүнд цөм α задралд орох хандлагатай.', 'Neutron-rich nuclei tend to decay by β⁻, proton-rich nuclei by β⁺ and very heavy nuclei by α.')
          ),
          EX(T('Изотопын хагас задралын үе 5.3 жил. Дээжийн 15 %-ийг нь үлдтэл хэдэн жил болох вэ?', 'An isotope has a half-life of 5.3 years. How long until 15 % of a sample remains?'), [
            T('λ = ln 2 / 5.3 = 0.131 жил⁻¹', 'λ = ln 2 / 5.3 = 0.131 yr⁻¹'),
            T('0.15 = e^(−λt), t = −ln 0.15 / 0.131 ≈ 14.5 жил', '0.15 = e^(−λt), t = −ln 0.15 / 0.131 ≈ 14.5 years')
          ])
        ]
      }
    ]
  };

  THEORY['E.4'] = {
    t: T('Цөмийн хуваагдал', 'Fission'),
    intro: T(
      'Хүнд цөм хоёр дунд зэргийн цөм болон хуваагдахад их хэмжээний энерги ялгарна. Цөмийн реактор гинжин урвалыг хяналттай явуулж цахилгаан үйлдвэрлэдэг.',
      'When a heavy nucleus splits into two medium-sized nuclei a large amount of energy is released. A nuclear reactor runs a controlled chain reaction to generate electricity.'
    ),
    know: [
      T('аяндаа ба нейтроноор өдөөгдсөн хуваагдал', 'spontaneous and neutron-induced fission'),
      T('хуваагдлын үед ялгарах энерги', 'the energy released in fission'),
      T('гинжин урвал ба критик масс', 'chain reactions and critical mass'),
      T('реакторын хэсгүүд: удаашруулагч, хяналтын саваа, дулаан солилцуур, хамгаалалт', 'reactor parts: moderator, control rods, heat exchanger and shielding'),
      T('цөмийн хаягдлын шинж ба менежмент', 'the properties and management of nuclear waste')
    ],
    skills: [
      T('хуваагдлын тэгшитгэлийг тэнцвэржүүлэх', 'balance fission equations'),
      T('массын зөрүү эсвэл холбоос энергиэс ялгарах энергийг тооцох', 'calculate the energy released from mass differences or binding energies'),
      T('реакторын хэсэг бүрийн үүргийг тайлбарлах', 'explain the job of each part of a reactor')
    ],
    sections: [
      {
        id: 'fission',
        t: T('Хуваагдал ба ялгарах энерги', 'Fission and the energy released'),
        blocks: [
          P('Уран-235 удаан (дулааны) нейтрон шингээгээд тогтворгүй уран-236 болж, хоёр хэлтэрхий цөм ба 2–3 нейтрон болон хуваагдана. Жишээ: ¹n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3 ¹n. Аяндаа хуваагдал ч байдаг боловч ховор.',
            'Uranium-235 absorbs a slow (thermal) neutron, becomes unstable uranium-236 and splits into two fragment nuclei and 2–3 neutrons. Example: ¹n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3 ¹n. Spontaneous fission also happens but is rare.'),
          L(
            T('Хэлтэрхийнүүдийн нэг нуклонд ногдох холбоос энерги ураныхаас их тул энерги ялгарна.', 'The fragments have a higher binding energy per nucleon than uranium, so energy is released.'),
            T('Ялгарах энерги = массын зөрүү × c² = бүтээгдэхүүний нийт холбоос энерги − анхны цөмийн холбоос энерги.', 'Energy released = mass difference × c² = total binding energy of products − binding energy of the original nucleus.'),
            T('Нэг хуваагдлаас ≈ 200 МэВ ялгарах ба ихэнх нь хэлтэрхийнүүдийн кинетик энерги болно.', 'Each fission releases about 200 MeV, mostly as kinetic energy of the fragments.')
          ),
          EX(T('Хуваагдлын урвалын өмнөх нийт масс 236.053 u, дараах нийт масс 235.867 u. Ялгарах энергийг ол.', 'The total mass before a fission reaction is 236.053 u and after it 235.867 u. Find the energy released.'), [
            T('Δm = 236.053 − 235.867 = 0.186 u', 'Δm = 236.053 − 235.867 = 0.186 u'),
            T('E = 0.186 × 931.5 ≈ 173 МэВ', 'E = 0.186 × 931.5 ≈ 173 MeV')
          ])
        ]
      },
      {
        id: 'chain',
        t: T('Гинжин урвал ба цөмийн реактор', 'Chain reaction and the nuclear reactor'),
        blocks: [
          P('Хуваагдал бүрээс гарсан нейтронууд дараагийн хуваагдлыг өдөөж гинжин урвал үүснэ. Тогтвортой ажиллахын тулд хуваагдал бүрээс дунджаар яг нэг нейтрон дараагийн хуваагдлыг үүсгэх ёстой. Критик масс: гинжин урвал өөрөө үргэлжлэхэд шаардагдах хамгийн бага түлшний масс.',
            'Neutrons from each fission trigger further fissions, giving a chain reaction. For steady running, on average exactly one neutron from each fission must cause another. Critical mass is the least mass of fuel for which the chain reaction sustains itself.'),
          TB([T('Хэсэг', 'Part'), T('Үүрэг', 'Job'), T('Жишээ материал', 'Typical material')], [
            [T('Түлшний саваа', 'Fuel rods'), T('хуваагдах материал агуулна', 'contain the fissile material'), T('баяжуулсан уран', 'enriched uranium')],
            [T('Удаашруулагч', 'Moderator'), T('хурдан нейтроныг мөргөлдөөнөөр удаашруулж, дахин хуваагдал өдөөх боломжийг ихэсгэнэ', 'slows fast neutrons by collisions so they are more likely to cause fission'), T('ус, графит', 'water, graphite')],
            [T('Хяналтын саваа', 'Control rods'), T('нейтрон шингээж урвалын хурдыг тохируулна', 'absorb neutrons to control the reaction rate'), T('бор, кадми', 'boron, cadmium')],
            [T('Дулаан солилцуур', 'Heat exchanger'), T('дулааныг хөргөгчөөс усанд дамжуулж уур гаргана; уур турбиныг эргүүлнэ', 'transfers heat from the coolant to water to make steam, which drives the turbine'), T('ус, уур', 'water, steam')],
            [T('Хамгаалалт', 'Shielding'), T('нейтрон ба гамма цацрагийг шингээнэ', 'absorbs neutrons and gamma rays'), T('ган, зузаан бетон', 'steel, thick concrete')]
          ]),
          TIP('Удаашруулагч ба хяналтын саваа хоёрыг бүү хольж бич: удаашруулагч нейтроныг УДААШРУУЛНА, хяналтын саваа нейтроныг ШИНГЭЭНЭ.',
            'Do not mix up the moderator and the control rods: the moderator SLOWS neutrons, the control rods ABSORB them.')
        ]
      },
      {
        id: 'waste',
        t: T('Цөмийн хаягдал', 'Nuclear waste'),
        blocks: [
          L(
            T('Хуваагдлын бүтээгдэхүүн нейтрон ихтэй тул цацраг идэвхтэй (ихэвчлэн β⁻ ба γ), зарим нь мянга мянган жилийн хагас задралын үетэй.', 'Fission products are neutron-rich and so radioactive (mostly β⁻ and γ); some have half-lives of thousands of years.'),
            T('Ашигласан түлшийг эхлээд усан санд хөргөж, дараа нь шилжүүлэн битүүмжилж, гүний тогтвортой чулуулагт удаан хугацаагаар хадгална.', 'Spent fuel is first cooled in water pools, then sealed (for example in glass) and stored for a long time deep in stable rock.'),
            T('Давуу тал: нэгж массаас маш их энерги, ажиллах үедээ хүлэмжийн хий ялгаруулахгүй. Сул тал: хаягдал, ослын эрсдэл, зэвсгийн тархалт, өндөр өртөг.', 'Advantages: very high energy per unit mass and no greenhouse gases in operation. Disadvantages: waste, accident risk, weapons proliferation and high cost.')
          )
        ]
      }
    ]
  };

  THEORY['E.5'] = {
    t: T('Цөмийн нэгдэл ба одод', 'Fusion and stars'),
    intro: T(
      'Одод хөнгөн цөмүүдийг нэгтгэж энерги гаргадаг. Одны масс нь түүний гэрэлтэлт, насжилт, төгсгөлийг тодорхойлно. Герцшпрунг–Расселын диаграм оддыг ангилах гол хэрэгсэл юм.',
      'Stars release energy by fusing light nuclei. The mass of a star decides its luminosity, its lifetime and how it ends. The Hertzsprung–Russell diagram is the main tool for classifying stars.'
    ),
    know: [
      T('цөмийн нэгдэл ба ялгарах энерги; нэгдэлд шаардагдах нөхцөл', 'fusion and the energy released; the conditions needed for fusion'),
      T('одны тэнцвэр: таталцал ба цацрагийн (хийн) даралт', 'stellar equilibrium: gravity against radiation (and gas) pressure'),
      T('Герцшпрунг–Расселын (HR) диаграмын гол мужууд', 'the main regions of the Hertzsprung–Russell (HR) diagram'),
      T('масс одны хувьсалд хэрхэн нөлөөлөх', 'how mass affects the evolution of a star'),
      T('одны параллакс ба парсек', 'stellar parallax and the parsec')
    ],
    skills: [
      T('нэгдлийн урвалын энергийг тооцох', 'calculate the energy released in a fusion reaction'),
      T('HR диаграм дээр оддын байрлал, хувьслын замыг тайлбарлах', 'interpret positions and evolutionary paths on the HR diagram'),
      T('d = 1 / p-ээр зайг олох', 'find distances with d = 1 / p'),
      T('L = σAT⁴-өөр одны радиусыг олох', 'find stellar radii with L = σAT⁴')
    ],
    sections: [
      {
        id: 'fusion',
        t: T('Цөмийн нэгдэл', 'Nuclear fusion'),
        blocks: [
          P('Нэгдэл гэдэг нь хоёр хөнгөн цөм нийлж илүү хүнд цөм үүсгэх урвал. Бүтээгдэхүүний нэг нуклонд ногдох холбоос энерги их тул энерги ялгарна. Наранд протон–протоны гинж дөрвөн протоныг нэг гелий-4 цөм болгодог.',
            'Fusion is the joining of two light nuclei to make a heavier one. The product has a higher binding energy per nucleon, so energy is released. In the Sun the proton–proton chain turns four protons into one helium-4 nucleus.'),
          L(
            T('Өндөр температур (≈ 10⁷ К): эерэг цэнэгтэй цөмүүд цахилгаан түлхэлцлийг давж хүчтэй цөмийн хүчний үйлчлэх зайд ойртох хангалттай кинетик энергитэй байх ёстой.', 'High temperature (about 10⁷ K): the positive nuclei need enough kinetic energy to overcome their electric repulsion and get within range of the strong force.'),
            T('Өндөр нягт ба даралт: мөргөлдөөн хангалттай олон байх ёстой.', 'High density and pressure: there must be enough collisions.'),
            T('Нэгж массаас ялгарах энерги хуваагдлынхаас их.', 'Fusion releases more energy per unit mass than fission.')
          ),
          EX(T('²H + ³H → ⁴He + ¹n урвалд массууд: ²H 2.0141 u, ³H 3.0160 u, ⁴He 4.0026 u, n 1.0087 u. Ялгарах энергийг ол.', 'In ²H + ³H → ⁴He + ¹n the masses are ²H 2.0141 u, ³H 3.0160 u, ⁴He 4.0026 u and n 1.0087 u. Find the energy released.'), [
            T('Δm = (2.0141 + 3.0160) − (4.0026 + 1.0087) = 0.0188 u', 'Δm = (2.0141 + 3.0160) − (4.0026 + 1.0087) = 0.0188 u'),
            T('E = 0.0188 × 931.5 ≈ 17.5 МэВ', 'E = 0.0188 × 931.5 ≈ 17.5 MeV')
          ])
        ]
      },
      {
        id: 'stars',
        t: T('Одны тэнцвэр ба HR диаграм', 'Stellar equilibrium and the HR diagram'),
        blocks: [
          P('Тогтвортой одонд дотогш чиглэсэн таталцлын хүчийг гадагш чиглэсэн цацрагийн ба хийн даралт тэнцвэржүүлнэ. Од хийн үүл таталцлаар шахагдаж халснаар үүсдэг; цөмийн температур нэгдэл эхлэхэд хүрмэгц гол дараалалд орно.',
            'In a stable star the inward pull of gravity is balanced by the outward radiation and gas pressure. A star forms when a gas cloud collapses under gravity and heats up; once the core is hot enough for fusion it joins the main sequence.'),
          F('hr', T('HR диаграм: температурын тэнхлэг зүүн тийш ИХЭСНЭ; гэрэлтэлтийн тэнхлэг логарифм масштабтай', 'HR diagram: temperature INCREASES to the left; the luminosity axis is logarithmic')),
          L(
            T('Гол дараалал: устөрөгчийг гелий болгон нэгтгэж буй одод (оддын ≈ 90 %). Зүүн дээд хэсэгт халуун, том масстай, тод; баруун доод хэсэгт хүйтэн, жижиг масстай, бүдэг.', 'Main sequence: stars fusing hydrogen into helium (about 90 % of stars). Top left: hot, massive and bright. Bottom right: cool, low-mass and dim.'),
            T('Улаан аварга ба хэт аварга: хүйтэн боловч маш том тул гэрэлтэлт их (баруун дээд).', 'Red giants and supergiants: cool but very large, so very luminous (top right).'),
            T('Цагаан одой: халуун боловч маш жижиг тул бүдэг (зүүн доод).', 'White dwarfs: hot but very small, so dim (bottom left).'),
            T('Тогтворгүйн зурвас: тод байдал нь үелэн өөрчлөгддөг хувьсах одод (цефеид).', 'Instability strip: variable stars whose brightness changes periodically (Cepheids).')
          ),
          TIP('Том масстай од илүү их түлштэй боловч хамаагүй хурдан шатаадаг тул гол дараалалд богино хугацаанд оршино.',
            'A more massive star has more fuel but burns it far faster, so it spends less time on the main sequence.')
        ]
      },
      {
        id: 'evolution',
        t: T('Одны хувьсал', 'Stellar evolution'),
        blocks: [
          TB([T('Анхны масс', 'Initial mass'), T('Хувьслын зам', 'Evolution'), T('Төгсгөл', 'End state')], [
            [T('Нартай ойролцоо (≈ 8 нарны массаас бага)', 'Sun-like (below about 8 solar masses)'), T('гол дараалал → улаан аварга → гаригийн мананцар', 'main sequence → red giant → planetary nebula'), T('цагаан одой', 'white dwarf')],
            [T('Том масстай', 'Massive'), T('гол дараалал → улаан хэт аварга → хэт шинэ одны дэлбэрэлт', 'main sequence → red supergiant → supernova'), T('нейтрон од эсвэл хар нүх', 'neutron star or black hole')]
          ]),
          P('Цөм дэх устөрөгч дуусахад цөм агшиж халж, гадна давхарга тэлж хөрнө: од улаан аварга болно. Цөмд гелий, дараа нь илүү хүнд элементүүд нэгдэнэ. Том масстай одод төмөр хүртэл нэгтгэж чадна; төмрөөс цааш нэгдэл энерги ялгаруулахгүй тул цөм нурж хэт шинэ од болон дэлбэрнэ.',
            'When hydrogen in the core runs out the core contracts and heats while the outer layers expand and cool: the star becomes a red giant. Helium and then heavier elements fuse in the core. Massive stars can fuse elements up to iron; fusion beyond iron releases no energy, so the core collapses and the star explodes as a supernova.')
        ]
      },
      {
        id: 'distance',
        t: T('Одны зай ба радиус', 'Stellar distances and radii'),
        blocks: [
          E(
            [T('Параллакс', 'Parallax'), T('d (парсек) = 1 / p (нуман секунд)', 'd (parsec) = 1 / p (arc-second)')],
            [T('Гэрэлтэлт', 'Luminosity'), 'L = σAT⁴ = 4πR²σT⁴'],
            [T('Харагдах тодрол', 'Apparent brightness'), 'b = L / 4πd²']
          ),
          P('Дэлхий Нарыг тойрох үед ойрын од алсын оддын дэвсгэр дээр шилжиж харагдана. Зургаан сарын зайтай хоёр ажиглалтын хоорондох өнцгийн шилжилтийн тал нь параллаксын өнцөг p. 1 парсек = 3.26 гэрлийн жил ≈ 3.1 × 10¹⁶ м. Арга нь зөвхөн харьцангуй ойрын оддод тохирно, учир нь алсын оддын өнцөг хэмжихэд хэт бага.',
            'As the Earth orbits the Sun a nearby star appears to shift against the distant stars. Half the angular shift between two observations six months apart is the parallax angle p. 1 parsec = 3.26 light years ≈ 3.1 × 10¹⁶ m. The method only works for fairly near stars, because the angles for distant stars are too small to measure.'),
          EX(T('Одны параллаксын өнцөг 0.125 нуман секунд. Зайг парсек ба гэрлийн жилээр ол.', 'A star has a parallax angle of 0.125 arc-seconds. Find its distance in parsecs and light years.'), [
            T('d = 1 / 0.125 = 8.0 пк', 'd = 1 / 0.125 = 8.0 pc'),
            T('d = 8.0 × 3.26 ≈ 26 гэрлийн жил', 'd = 8.0 × 3.26 ≈ 26 light years')
          ]),
          P('Радиус олох: харагдах тодрол ба зайнаас гэрэлтэлтийг (L = 4πd²b), спектрээс гадаргын температурыг (Виний хууль) олоод R = √(L / 4πσT⁴).',
            'To find a radius: get the luminosity from apparent brightness and distance (L = 4πd²b) and the surface temperature from the spectrum (Wien\'s law), then R = √(L / 4πσT⁴).')
        ]
      }
    ]
  };
})(window.TH);
