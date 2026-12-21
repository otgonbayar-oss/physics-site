/* C.3 Wave phenomena, C.4 Standing waves and resonance, C.5 Doppler effect – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['C.3'] = {
    t: T('Долгионы үзэгдлүүд', 'Wave phenomena'),
    intro: T(
      'Долгион саадтай тулгарах, өөр орчинд орох, өөр долгионтой давхцах үед ойлт, хугарал, дифракц, интерференц ажиглагдана. Эдгээр нь бүх төрлийн долгионд нийтлэг шинж юм.',
      'When waves meet a barrier, enter a new medium or overlap with other waves they reflect, refract, diffract and interfere. These behaviours are common to all types of wave.'
    ),
    know: [
      T('долгионы фронт ба цацраг', 'wavefronts and rays'),
      T('ойлт, хугарал, Снеллийн хууль, бүрэн дотоод ойлт ба хязгаарын өнцөг', 'reflection, refraction, Snell\'s law, total internal reflection and the critical angle'),
      T('дифракц; суперпозицийн зарчим; когерент үүсгэвэр', 'diffraction; the principle of superposition; coherent sources'),
      T('хоёр үүсгэврийн интерференц ба Юнгийн туршилт', 'double-source interference and Young\'s experiment'),
      T('HL: нэг ангархайн дифракц, олон ангархай, дифракцын тор', 'HL: single-slit diffraction, multiple slits and diffraction gratings')
    ],
    skills: [
      T('долгионы фронт, цацрагийн диаграм зурах', 'draw wavefront and ray diagrams'),
      T('Снеллийн хуулиар хугарлын ба хязгаарын өнцгийг олох', 'use Snell\'s law to find angles of refraction and critical angles'),
      T('замын ялгавраар интерференцийн максимум, минимумыг тодорхойлох', 'use path difference to locate interference maxima and minima'),
      T('s = λD / d-ээр бодлого бодох', 'solve problems with s = λD / d'),
      T('HL: θ = λ / b ба nλ = d sin θ-г хэрэглэх', 'HL: use θ = λ / b and nλ = d sin θ')
    ],
    sections: [
      {
        id: 'reflection',
        t: T('Долгионы фронт, ойлт, хугарал', 'Wavefronts, reflection and refraction'),
        blocks: [
          D(T('Долгионы фронт', 'Wavefront'), 'Ижил фазаар хэлбэлзэж буй цэгүүдийг холбосон шугам (гадарга). Зэргэлдээ хоёр фронтын зай нэг долгионы урт.', 'A line (or surface) joining points that oscillate in phase. Neighbouring wavefronts are one wavelength apart.'),
          D(T('Цацраг', 'Ray'), 'Долгионы энерги тархах чиглэлийг заасан шугам; фронтод үргэлж перпендикуляр.', 'A line showing the direction in which the wave energy travels; it is always at right angles to the wavefronts.'),
          P('Ойлтын хууль: тусгалын өнцөг ойлтын өнцөгтэй тэнцүү. Өнцгийг үргэлж гадаргад татсан перпендикуляраас (нормалаас) хэмжинэ. Долгион өөр хурдтай орчинд ташуу ороход чиглэлээ өөрчилнө, үүнийг хугарал гэнэ.',
            'Law of reflection: the angle of incidence equals the angle of reflection. Angles are always measured from the normal to the surface. When a wave enters a medium where its speed is different at an angle, it changes direction; this is refraction.'),
          E(
            [T('Хугарлын илтгэгч', 'Refractive index'), 'n = c / v'],
            [T('Снеллийн хууль', 'Snell\'s law'), 'n₁ / n₂ = sin θ₂ / sin θ₁ = v₂ / v₁'],
            [T('Хязгаарын өнцөг', 'Critical angle'), 'sin θc = n₂ / n₁  (n₁ > n₂)']
          ),
          L(
            T('Удаан орчинд (n их) ороход цацраг нормал руу ойртоно; хурдан орчинд ороход нормалаас холдоно.', 'Entering a slower medium (larger n) the ray bends towards the normal; entering a faster one it bends away.'),
            T('Хугарахад давтамж өөрчлөгдөхгүй; хурд ба долгионы урт хамт өөрчлөгдөнө.', 'Frequency does not change on refraction; speed and wavelength change together.'),
            T('Бүрэн дотоод ойлт: гэрэл нягт орчноос сийрэг орчин руу хязгаарын өнцгөөс их өнцгөөр тусвал бүхэлдээ ойно. Шилэн кабель үүнд тулгуурлана.', 'Total internal reflection: light going from a denser to a less dense medium at more than the critical angle is entirely reflected. Optical fibres rely on it.')
          ),
          EX(T('Гэрэл агаараас (n = 1.00) шилэнд (n = 1.52) 40° өнцгөөр тусав. Хугарлын өнцөг ба шилний хязгаарын өнцгийг ол.', 'Light goes from air (n = 1.00) into glass (n = 1.52) at 40° to the normal. Find the angle of refraction, and the critical angle of the glass.'), [
            T('sin θ₂ = sin 40° / 1.52 = 0.423, θ₂ ≈ 25°', 'sin θ₂ = sin 40° / 1.52 = 0.423, θ₂ ≈ 25°'),
            T('sin θc = 1.00 / 1.52, θc ≈ 41°', 'sin θc = 1.00 / 1.52, θc ≈ 41°')
          ])
        ]
      },
      {
        id: 'diffraction',
        t: T('Дифракц', 'Diffraction'),
        blocks: [
          P('Дифракц гэдэг нь долгион нүх сүвээр гарах эсвэл саадын ирмэгийг тойрохдоо тэлж тархах үзэгдэл. Нүхний өргөн долгионы урттай ойролцоо үед хамгийн тод илэрнэ; нүх долгионы уртаас хамаагүй өргөн бол долгион бараг тэлэхгүй.',
            'Diffraction is the spreading of a wave as it passes through a gap or around the edge of an obstacle. It is strongest when the gap is about one wavelength wide; a gap much wider than the wavelength gives little spreading.'),
          TIP('Дифракцын үед долгионы урт, давтамж, хурд өөрчлөгдөхгүй. Зураг зурахдаа фронтуудын зайг нүхний өмнө ба хойно ижил байлга.',
            'Wavelength, frequency and speed do not change in diffraction. In diagrams keep the wavefront spacing the same before and after the gap.')
        ]
      },
      {
        id: 'interference',
        t: T('Суперпозиц ба интерференц', 'Superposition and interference'),
        blocks: [
          D(T('Суперпозицийн зарчим', 'Principle of superposition'), 'Хоёр ба түүнээс олон долгион нэг цэгт давхцахад нийлбэр шилжилт нь тус бүрийн шилжилтийн вектор нийлбэртэй тэнцүү.', 'When two or more waves meet at a point, the resultant displacement is the vector sum of the individual displacements.'),
          D(T('Когерент үүсгэвэр', 'Coherent sources'), 'Ижил давтамжтай, фазын ялгавар нь хугацаанаас хамаарахгүй тогтмол үүсгэврүүд. Тогтвортой интерференцийн зураглал гаргах нөхцөл.', 'Sources with the same frequency and a constant phase difference. This is needed for a stable interference pattern.'),
          E(
            [T('Өсгөх интерференц', 'Constructive interference'), T('замын ялгавар = nλ', 'path difference = nλ')],
            [T('Сулруулах интерференц', 'Destructive interference'), T('замын ялгавар = (n + ½)λ', 'path difference = (n + ½)λ')],
            [T('Юнгийн хоёр ангархай', 'Young\'s double slit'), 's = λD / d']
          ),
          P('Юнгийн туршилтад нэг үүсгэврийн гэрлийг хоёр нарийн ангархайгаар гаргаж когерент хоёр үүсгэвэр үүсгэнэ. Дэлгэцэн дээр тэнцүү зайтай гэрэл, харанхуй зурвасууд гарна. s нь зэргэлдээ гэрэл зурвасын зай, d ангархайн хоорондын зай, D ангархайгаас дэлгэц хүртэлх зай.',
            'In Young\'s experiment light from one source passes through two narrow slits, which act as two coherent sources. Equally spaced bright and dark fringes appear on the screen. s is the fringe spacing, d the slit separation and D the slit-to-screen distance.'),
          EX(T('0.40 мм зайтай хоёр ангархайг 630 нм гэрлээр гэрэлтүүлэв. Дэлгэц 2.0 м зайд байна. Зурвасын зайг ол.', 'Two slits 0.40 mm apart are lit with 630 nm light. The screen is 2.0 m away. Find the fringe spacing.'), [
            T('s = λD / d = (630 × 10⁻⁹ × 2.0) / (0.40 × 10⁻³)', 's = λD / d = (630 × 10⁻⁹ × 2.0) / (0.40 × 10⁻³)'),
            T('s ≈ 3.2 × 10⁻³ м = 3.2 мм', 's ≈ 3.2 × 10⁻³ m = 3.2 mm')
          ])
        ]
      },
      {
        id: 'hl',
        t: T('HL: Нэг ангархай ба дифракцын тор', 'HL: Single slit and diffraction grating'),
        blocks: [
          E(
            [T('Нэг ангархайн эхний минимум', 'First minimum of a single slit'), 'θ = λ / b'],
            [T('Дифракцын тор', 'Diffraction grating'), 'nλ = d sin θ']
          ),
          L(
            T('Нэг ангархайн зураглал: төв максимум нь бусдаасаа хоёр дахин өргөн бөгөөд хамаагүй тод. b нь ангархайн өргөн, θ радианаар.', 'Single-slit pattern: the central maximum is twice as wide as the others and much brighter. b is the slit width and θ is in radians.'),
            T('Ангархайг нарийсгах эсвэл долгионы уртыг ихэсгэхэд зураглал өргөснө.', 'A narrower slit or a longer wavelength gives a wider pattern.'),
            T('Бодит хоёр ангархайн зураглал нь нэг ангархайн дифракцын дугтуйгаар модуляцлагдсан байна: зурвасууд тэнцүү зайтай боловч тодрол нь жигд биш.', 'A real double-slit pattern is modulated by the single-slit envelope: the fringes are equally spaced but not equally bright.'),
            T('Ангархайн тоог нэмэхэд максимумууд байрандаа үлдэж, улам нарийн, тод болно.', 'Adding more slits keeps the maxima in the same places but makes them sharper and brighter.'),
            T('Дифракцын тор: d нь зэргэлдээ ангархайн зай (1 мм-т N зураастай бол d = 10⁻³ / N м), n нь эрэмбэ.', 'Diffraction grating: d is the spacing of neighbouring slits (with N lines per mm, d = 10⁻³ / N m) and n is the order.')
          ),
          TIP('Хамгийн их эрэмбийг олохдоо sin θ ≤ 1 гэдгийг ашигла: n ≤ d / λ, доош бүхэл тоо руу тоймло.',
            'To find the highest order use sin θ ≤ 1: n ≤ d / λ, rounded down to a whole number.'),
          EX(T('1 мм-т 400 зураастай торонд 550 нм гэрэл тусав. Хоёрдугаар эрэмбийн өнцөг ба хамгийн их эрэмбийг ол.', 'Light of 550 nm falls on a grating with 400 lines per mm. Find the second-order angle and the highest order.'), [
            T('d = 10⁻³ / 400 = 2.5 × 10⁻⁶ м', 'd = 10⁻³ / 400 = 2.5 × 10⁻⁶ m'),
            T('sin θ = 2 × 550 × 10⁻⁹ / 2.5 × 10⁻⁶ = 0.44, θ ≈ 26°', 'sin θ = 2 × 550 × 10⁻⁹ / 2.5 × 10⁻⁶ = 0.44, θ ≈ 26°'),
            T('n ≤ d / λ = 4.5, тэгэхээр хамгийн их эрэмбэ 4', 'n ≤ d / λ = 4.5, so the highest order is 4')
          ])
        ]
      }
    ]
  };

  THEORY['C.4'] = {
    t: T('Тогтонги долгион ба резонанс', 'Standing waves and resonance'),
    intro: T(
      'Эсрэг чиглэлд тархах ижил хоёр долгион давхцахад тогтонги долгион үүснэ. Хөгжмийн зэмсгийн утас, хоолой үүний жишээ. Систем өөрийн хувийн давтамжаар албадан хэлбэлзэхэд резонанс болно.',
      'Two identical waves travelling in opposite directions combine to make a standing wave, as on the strings and in the pipes of musical instruments. Resonance happens when a system is driven at its natural frequency.'
    ),
    know: [
      T('тогтонги долгион үүсэх нөхцөл; зангилаа ба гүдгэр', 'how standing waves form; nodes and antinodes'),
      T('утас ба хоолой дахь гармоникууд, хилийн нөхцөл', 'harmonics on strings and in pipes, and the boundary conditions'),
      T('хувийн давтамж, албадах давтамж, резонанс', 'natural frequency, driving frequency and resonance'),
      T('унтралт: сул, критик, хүчтэй', 'damping: light, critical and heavy')
    ],
    skills: [
      T('тогтонги ба тархах долгионыг харьцуулах', 'compare standing and travelling waves'),
      T('гармоникийн хэлбэрийг зурж, долгионы урт ба давтамжийг олох', 'sketch harmonics and find their wavelengths and frequencies'),
      T('резонансын муруйг зурах, унтралтын нөлөөг тайлбарлах', 'sketch resonance curves and explain the effect of damping')
    ],
    sections: [
      {
        id: 'standing',
        t: T('Тогтонги долгион', 'Standing waves'),
        blocks: [
          P('Ижил давтамж, ижил далайцтай хоёр долгион эсрэг чиглэлд тархаж давхцахад (ихэвчлэн долгион ба түүний ойсон долгион) тогтонги долгион үүснэ. Зарим цэг огт хөдлөхгүй (зангилаа), зарим цэг хамгийн их далайцтай хэлбэлзэнэ (гүдгэр).',
            'When two waves of the same frequency and amplitude travel in opposite directions and overlap (usually a wave and its reflection) they form a standing wave. Some points never move (nodes) and some oscillate with the greatest amplitude (antinodes).'),
          TB(['', T('Тархах долгион', 'Travelling wave'), T('Тогтонги долгион', 'Standing wave')], [
            [T('Энерги', 'Energy'), T('дамжуулна', 'is transferred'), T('дамжуулахгүй', 'is not transferred')],
            [T('Далайц', 'Amplitude'), T('бүх цэгт ижил', 'the same at every point'), T('цэгээс хамаарна: зангилаанд тэг, гүдгэрт их', 'varies: zero at nodes, greatest at antinodes')],
            [T('Фаз', 'Phase'), T('цэг бүрд аажмаар өөрчлөгдөнө', 'changes steadily along the wave'), T('хоёр зангилааны хоорондох цэгүүд ижил фазтай; зэргэлдээ хэсгүүд эсрэг фазтай', 'points between two nodes are in phase; neighbouring loops are in antiphase')],
            [T('Долгионы урт', 'Wavelength'), T('ижил фазтай хоёр цэгийн зай', 'distance between points in phase'), T('зэргэлдээ хоёр зангилааны зайг хоёр дахин авсан', 'twice the distance between neighbouring nodes')]
          ]),
          F('standing', T('Хоёр үзүүр нь бэхлэгдсэн утасны эхний гурван гармоник', 'The first three harmonics of a string fixed at both ends'))
        ]
      },
      {
        id: 'strings',
        t: T('Утас ба хоолой дахь гармоникууд', 'Harmonics on strings and in pipes'),
        blocks: [
          P('Хилийн нөхцөл: бэхлэгдсэн үзүүр ба хоолойн битүү үзүүрт зангилаа, чөлөөтэй үзүүр ба хоолойн задгай үзүүрт гүдгэр байна. Зөвхөн эдгээр нөхцөлд таарах долгионы уртууд л тогтонги долгион үүсгэнэ.',
            'Boundary conditions: a fixed end and the closed end of a pipe are nodes; a free end and the open end of a pipe are antinodes. Only wavelengths that fit these conditions form standing waves.'),
          TB([T('Систем', 'System'), T('Долгионы урт', 'Wavelengths'), T('Давтамж', 'Frequencies'), T('Гармоник', 'Harmonics')], [
            [T('Хоёр үзүүр бэхлэгдсэн утас', 'String fixed at both ends'), 'λ = 2L / n', 'f = nv / 2L', 'n = 1, 2, 3, …'],
            [T('Хоёр үзүүр задгай хоолой', 'Pipe open at both ends'), 'λ = 2L / n', 'f = nv / 2L', 'n = 1, 2, 3, …'],
            [T('Нэг үзүүр битүү хоолой', 'Pipe closed at one end'), 'λ = 4L / n', 'f = nv / 4L', T('n = 1, 3, 5, … (зөвхөн сондгой)', 'n = 1, 3, 5, … (odd only)')]
          ]),
          TIP('Томьёо цээжлэхийн оронд зургийг зур: L уртад хэдэн «хагас долгион» (эсвэл дөрөвний нэг) багтаж байгааг тоолоод λ-г ол.',
            'Rather than memorising formulas, draw the pattern: count how many half (or quarter) wavelengths fit into L, then find λ.'),
          EX(T('Нэг үзүүр нь битүү 0.85 м хоолойн эхний гармоник ба дараагийн гармоникийн давтамжийг ол (дууны хурд 340 м/с).', 'A pipe closed at one end is 0.85 m long. Find its first harmonic and the next harmonic (speed of sound 340 m s⁻¹).'), [
            T('Эхний гармоник: λ = 4L = 3.4 м, f₁ = 340 / 3.4 = 100 Гц', 'First harmonic: λ = 4L = 3.4 m, f₁ = 340 / 3.4 = 100 Hz'),
            T('Зөвхөн сондгой гармоник байх тул дараагийнх нь 3f₁ = 300 Гц', 'Only odd harmonics exist, so the next is 3f₁ = 300 Hz')
          ])
        ]
      },
      {
        id: 'resonance',
        t: T('Резонанс ба унтралт', 'Resonance and damping'),
        blocks: [
          D(T('Хувийн давтамж', 'Natural frequency'), 'Системийг хазайлгаад чөлөөтэй тавихад хэлбэлзэх давтамж.', 'The frequency at which a system oscillates when displaced and left alone.'),
          D(T('Резонанс', 'Resonance'), 'Гадны үелэх хүчний (албадах) давтамж системийн хувийн давтамжтай тэнцэхэд далайц огцом ихсэх үзэгдэл. Энэ үед энерги системд хамгийн үр дүнтэй дамжина.', 'The large rise in amplitude when the driving frequency of a periodic force equals the natural frequency of the system. Energy is then transferred to the system most effectively.'),
          D(T('Унтралт', 'Damping'), 'Үрэлт зэрэг эсэргүүцлийн хүчний улмаас хэлбэлзлийн энерги алдагдаж, далайц буурах үзэгдэл.', 'The loss of energy from an oscillation, and the fall in its amplitude, because of resistive forces such as friction.'),
          F('resonance', T('Резонансын муруй: унтралт ихсэхэд оргил намсаж, өргөсөж, бага зэрэг бага давтамж руу шилжинэ', 'Resonance curves: more damping makes the peak lower and broader and moves it to a slightly lower frequency')),
          L(
            T('Сул унтралт: систем хэлбэлзсээр байх ба далайц аажмаар (экспоненциалаар) буурна.', 'Light damping: the system keeps oscillating while the amplitude falls gradually (exponentially).'),
            T('Критик унтралт: систем хэлбэлзэлгүйгээр хамгийн богино хугацаанд тэнцвэртээ буцна (машины амортизатор).', 'Critical damping: the system returns to equilibrium in the shortest time without oscillating (car shock absorbers).'),
            T('Хүчтэй унтралт: хэлбэлзэхгүй, тэнцвэртээ маш удаан буцна.', 'Heavy damping: no oscillation and a very slow return to equilibrium.'),
            T('Резонансын ашигтай тал: хөгжмийн зэмсэг, богино долгионы зуух, радио тааруулга, MRI. Хортой тал: гүүр, барилгын хэлбэлзэл, машины чичиргээ.', 'Useful resonance: musical instruments, microwave ovens, radio tuning, MRI. Harmful resonance: bridges and buildings, vibration in machines.')
          )
        ]
      }
    ]
  };

  THEORY['C.5'] = {
    t: T('Доплерын эффект', 'Doppler effect'),
    intro: T(
      'Долгионы үүсгэвэр ба ажиглагч харьцангуй хөдлөхөд ажиглагдах давтамж өөрчлөгдөнө. Түргэн тусламжийн дохионы өндөр өөрчлөгдөх, алсын галактикийн гэрэл улаан тийш шилжих нь үүний жишээ.',
      'When a wave source and an observer move relative to each other, the observed frequency changes. The changing pitch of a siren and the redshift of distant galaxies are both examples.'
    ),
    know: [
      T('дуу ба цахилгаан соронзон долгионы Доплерын эффектийн мөн чанар', 'the nature of the Doppler effect for sound and electromagnetic waves'),
      T('хөдөлж буй үүсгэвэр, ажиглагчийн долгионы фронтын зураг', 'wavefront diagrams for a moving source and a moving observer'),
      T('гэрлийн харьцангуй шилжилт Δf / f = Δλ / λ ≈ v / c', 'the relative shift for light, Δf / f = Δλ / λ ≈ v / c'),
      T('спектрийн шугамын шилжилтээр оддын хөдөлгөөнийг тодорхойлох', 'how shifts in spectral lines reveal the motion of stars and galaxies'),
      T('HL: дууны Доплерын тэгшитгэлүүд', 'HL: the Doppler equations for sound')
    ],
    skills: [
      T('долгионы фронтын зургаар давтамжийн өөрчлөлтийг тайлбарлах', 'explain the change in frequency with a wavefront diagram'),
      T('улаан, цэнхэр шилжилтээс хурдыг тооцох', 'calculate speeds from redshift and blueshift'),
      T('HL: хөдөлж буй үүсгэвэр ба ажиглагчийн давтамжийг тооцох', 'HL: calculate observed frequencies for moving sources and observers')
    ],
    sections: [
      {
        id: 'nature',
        t: T('Доплерын эффектийн мөн чанар', 'The nature of the Doppler effect'),
        blocks: [
          D(T('Доплерын эффект', 'Doppler effect'), 'Үүсгэвэр ба ажиглагчийн харьцангуй хөдөлгөөний улмаас ажиглагдах давтамж (долгионы урт) үүсгэврийн ялгаруулсан давтамжаас өөр байх үзэгдэл.', 'The change in the observed frequency (and wavelength) of a wave caused by relative motion between the source and the observer.'),
          F('doppler', T('Баруун тийш хөдөлж буй үүсгэврийн долгионы фронтууд: урд талд шахагдаж, ард талд сунана', 'Wavefronts from a source moving to the right: bunched up in front, stretched out behind')),
          L(
            T('Үүсгэвэр ойртоход фронтууд шахагдана: долгионы урт богиносож, давтамж ихэснэ.', 'When the source approaches, the wavefronts bunch up: shorter wavelength, higher frequency.'),
            T('Үүсгэвэр холдоход фронтууд сунана: долгионы урт уртсаж, давтамж багасна.', 'When the source recedes, the wavefronts stretch out: longer wavelength, lower frequency.'),
            T('Үүсгэвэр хөдлөхөд орчин дахь долгионы хурд өөрчлөгдөхгүй. Ажиглагч хөдлөхөд долгионы урт өөрчлөгдөхгүй, харин ажиглагчтай харьцангуй хурд өөрчлөгдөнө.', 'A moving source does not change the wave speed in the medium. A moving observer does not change the wavelength, but meets the waves at a different relative speed.')
          ),
          TIP('Ойртож буй үүсгэврийн давтамж «улам ихэсдэг» гэж бичих нь түгээмэл алдаа. Тогтмол хурдтай ойртоход ажиглагдах давтамж тогтмол (ялгаруулснаас их) байна; зөвхөн хажуугаар өнгөрөх агшинд буурна.',
            'A common mistake is to say the frequency of an approaching source "keeps rising". At constant speed the observed frequency is constant (and higher than emitted); it only drops as the source passes.')
        ]
      },
      {
        id: 'light',
        t: T('Гэрлийн Доплерын эффект', 'The Doppler effect for light'),
        blocks: [
          E([T('Харьцангуй шилжилт (v ≪ c)', 'Relative shift (v ≪ c)'), 'Δf / f = Δλ / λ ≈ v / c']),
          P('Гэрэлд орчин хэрэггүй тул зөвхөн үүсгэвэр ба ажиглагчийн харьцангуй хурд v чухал. Холдож буй үүсгэврийн спектрийн шугамууд урт долгион руу шилжинэ (улаан шилжилт), ойртож буй үүсгэврийнх богино долгион руу шилжинэ (цэнхэр шилжилт).',
            'Light needs no medium, so only the relative speed v of source and observer matters. Spectral lines from a receding source move to longer wavelengths (redshift); those from an approaching source move to shorter wavelengths (blueshift).'),
          L(
            T('Алсын галактикуудын улаан шилжилт нь Орчлон тэлж байгаагийн нотолгоо.', 'The redshift of distant galaxies is evidence that the Universe is expanding.'),
            T('Эргэлдэж буй од, галактикийн нэг зах нь цэнхэр, нөгөө зах нь улаан шилжилттэй байдгаар эргэлтийн хурдыг хэмжинэ.', 'One edge of a rotating star or galaxy is blueshifted and the other redshifted, which gives its rotation speed.'),
            T('Радар хурд хэмжигч, цусны урсгалын хэт авиан хэмжилт Доплерын шилжилтийг ашиглана.', 'Radar speed guns and ultrasound blood-flow measurements use Doppler shifts.')
          ),
          EX(T('Лабораторид 656.3 нм долгионы урттай устөрөгчийн шугам галактикийн спектрт 662.9 нм-т ажиглагдав. Галактикийн хурд ба чиглэлийг ол.', 'A hydrogen line with a laboratory wavelength of 656.3 nm is observed at 662.9 nm in a galaxy\'s spectrum. Find the speed and direction of the galaxy.'), [
            T('Δλ = 662.9 − 656.3 = 6.6 нм', 'Δλ = 662.9 − 656.3 = 6.6 nm'),
            T('v = c Δλ / λ = 3.00 × 10⁸ × 6.6 / 656.3 ≈ 3.0 × 10⁶ м/с', 'v = c Δλ / λ = 3.00 × 10⁸ × 6.6 / 656.3 ≈ 3.0 × 10⁶ m s⁻¹'),
            T('Долгионы урт ихэссэн (улаан шилжилт) тул галактик холдож байна.', 'The wavelength has increased (redshift), so the galaxy is moving away.')
          ])
        ]
      },
      {
        id: 'hl',
        t: T('HL: Дууны Доплерын тэгшитгэл', 'HL: Doppler equations for sound'),
        blocks: [
          E(
            [T('Хөдөлж буй үүсгэвэр', 'Moving source'), 'f′ = f · v / (v ± u_s)'],
            [T('Хөдөлж буй ажиглагч', 'Moving observer'), 'f′ = f · (v ± u_o) / v']
          ),
          P('v нь дууны хурд, u_s үүсгэврийн хурд, u_o ажиглагчийн хурд. Тэмдгийг ингэж сонго: ойртож байвал ажиглагдах давтамж ихсэх ёстой, холдож байвал багасах ёстой. Үүсгэвэр ойртоход хуваарьт «−», ажиглагч ойртоход хүртвэрт «+».',
            'v is the speed of sound, u_s the speed of the source and u_o the speed of the observer. Choose the sign so that approaching gives a higher frequency and receding a lower one: "−" in the denominator for an approaching source, "+" in the numerator for an approaching observer.'),
          EX(T('600 Гц дохиотой машин 25 м/с хурдтай зогсож буй хүн рүү ойртоно. Дууны хурд 340 м/с. Хүний сонсох давтамжийг ол.', 'A car sounding a 600 Hz horn approaches a stationary person at 25 m s⁻¹. The speed of sound is 340 m s⁻¹. Find the frequency heard.'), [
            T('Үүсгэвэр ойртож байгаа тул f′ = f · v / (v − u_s)', 'The source is approaching, so f′ = f · v / (v − u_s)'),
            T('f′ = 600 × 340 / (340 − 25) ≈ 648 Гц', 'f′ = 600 × 340 / (340 − 25) ≈ 648 Hz')
          ])
        ]
      }
    ]
  };
})(window.TH);
