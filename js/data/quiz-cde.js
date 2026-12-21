/* Question bank (Асуултын сан) for Themes C, D and E. Same shape as js/data/quiz.js:
   each question has tag, q, four options o, the index of the right one, and an explanation ex. */
(function () {
  function T(mn, en) { return { mn: mn, en: en }; }
  function Q(tag, q, o, right, ex) { return { tag: tag, q: q, o: o.map(function (x) { return typeof x === 'string' ? T(x, x) : x; }), right: right, ex: ex }; }

  QUIZ['C.1'] = {
    t: T('Гармоник хэлбэлзэл', 'Simple harmonic motion'), sim: false, hl: false,
    qs: [
      Q(T('Тодорхойлолт', 'Definition'), T('Гармоник хэлбэлзлийн үед хурдац ямар байх вэ?', 'In simple harmonic motion the acceleration is'),
        [T('тогтмол', 'constant'), T('шилжилттэй пропорциональ, ижил чиглэлтэй', 'proportional to displacement and in the same direction'), T('шилжилттэй пропорциональ, эсрэг чиглэлтэй', 'proportional to displacement and in the opposite direction'), T('хурдтай пропорциональ', 'proportional to velocity')], 2,
        T('a = −ω²x: хурдац шилжилттэй пропорциональ бөгөөд тэнцвэрийн байрлал руу чиглэнэ.', 'a = −ω²x: the acceleration is proportional to the displacement and points towards equilibrium.')),
      Q(T('Үе ба давтамж', 'Period and frequency'), T('Бие 10 с-д 25 бүтэн хэлбэлзэл хийв. Үе нь хэд вэ?', 'An object makes 25 complete oscillations in 10 s. What is its period?'),
        ['0.25 s', '0.40 s', '2.5 s', '4.0 s'], 1,
        T('T = 10 / 25 = 0.40 с (f = 2.5 Гц).', 'T = 10 / 25 = 0.40 s (f = 2.5 Hz).')),
      Q(T('Пүршин дүүжин', 'Mass–spring system'), T('Пүршин дүүжингийн ачааны массыг 4 дахин ихэсгэвэл үе хэрхэн өөрчлөгдөх вэ?', 'The mass on a spring is made four times larger. What happens to the period?'),
        [T('өөрчлөгдөхгүй', 'no change'), T('2 дахин ихэснэ', 'it doubles'), T('4 дахин ихэснэ', 'it becomes four times larger'), T('2 дахин багасна', 'it halves')], 1,
        T('T = 2π√(m / k), T ∝ √m. √4 = 2.', 'T = 2π√(m / k), so T ∝ √m and √4 = 2.')),
      Q(T('Математик дүүжин', 'Simple pendulum'), T('1.0 м урттай дүүжингийн үе ойролцоогоор хэд вэ? (g = 9.8 m s⁻²)', 'What is the period of a 1.0 m pendulum? (g = 9.8 m s⁻²)'),
        ['0.32 s', '1.0 s', '2.0 s', '6.3 s'], 2,
        T('T = 2π√(L / g) = 2π√(1.0 / 9.8) ≈ 2.0 с.', 'T = 2π√(L / g) = 2π√(1.0 / 9.8) ≈ 2.0 s.')),
      Q(T('Энерги', 'Energy'), T('Гармоник хэлбэлзэгч биеийн кинетик энерги хаана хамгийн их вэ?', 'Where is the kinetic energy of an oscillator in SHM greatest?'),
        [T('захын цэгт', 'at the extremes'), T('тэнцвэрийн байрлалд', 'at the equilibrium position'), T('далайцын хагаст', 'at half the amplitude'), T('бүх цэгт ижил', 'the same everywhere')], 1,
        T('Тэнцвэрийн байрлалд хурд хамгийн их, потенциал энерги хамгийн бага.', 'At equilibrium the speed is greatest and the potential energy least.')),
      Q(T('HL: хамгийн их хурд', 'HL: maximum speed'), T('Далайц 0.050 м, өнцөг давтамж 8.0 рад/с бол хамгийн их хурд хэд вэ?', 'The amplitude is 0.050 m and the angular frequency 8.0 rad s⁻¹. What is the maximum speed?'),
        ['0.40 m s⁻¹', '1.6 m s⁻¹', '3.2 m s⁻¹', '160 m s⁻¹'], 0,
        T('v_max = ωx₀ = 8.0 × 0.050 = 0.40 м/с.', 'v_max = ωx₀ = 8.0 × 0.050 = 0.40 m s⁻¹.'))
    ]
  };

  QUIZ['C.2'] = {
    t: T('Долгионы загвар', 'Wave model'), sim: false, hl: false,
    qs: [
      Q(T('Долгионы тэгшитгэл', 'Wave equation'), T('250 Гц давтамжтай дуу агаарт 340 м/с хурдтай тарна. Долгионы урт хэд вэ?', 'A 250 Hz sound travels at 340 m s⁻¹ in air. What is its wavelength?'),
        ['0.74 m', '1.4 m', '90 m', '8.5 × 10⁴ m'], 1,
        T('λ = v / f = 340 / 250 ≈ 1.4 м.', 'λ = v / f = 340 / 250 ≈ 1.4 m.')),
      Q(T('Долгионы төрөл', 'Types of wave'), T('Аль нь тууш долгион бэ?', 'Which of these is a longitudinal wave?'),
        [T('гэрэл', 'light'), T('утас дээрх долгион', 'a wave on a string'), T('агаар дахь дуу', 'sound in air'), T('радио долгион', 'radio waves')], 2,
        T('Дууны долгионд агаарын бөөмс тархах чиглэлийн дагуу хэлбэлзэнэ.', 'In a sound wave the air particles oscillate along the direction of travel.')),
      Q(T('Энерги дамжуулалт', 'Energy transfer'), T('Тархах долгион юуг дамжуулдаг вэ?', 'What does a travelling wave transfer?'),
        [T('бодис ба энерги', 'matter and energy'), T('зөвхөн бодис', 'matter only'), T('зөвхөн энерги', 'energy only'), T('аль нь ч биш', 'neither')], 2,
        T('Орчны бөөмс тэнцвэрийн байрлалынхаа орчим хэлбэлзэх ба зөвхөн энерги дамжина.', 'The particles of the medium oscillate about fixed positions; only energy is passed on.')),
      Q(T('Цахилгаан соронзон спектр', 'Electromagnetic spectrum'), T('Аль нь долгионы урт ӨСӨХ дарааллаар зөв байна вэ?', 'Which list is in order of INCREASING wavelength?'),
        [T('радио, хэт улаан, рентген', 'radio, infrared, X-rays'), T('гамма, хэт ягаан, богино долгион', 'gamma, ultraviolet, microwaves'), T('үзэгдэх гэрэл, хэт ягаан, хэт улаан', 'visible, ultraviolet, infrared'), T('рентген, радио, үзэгдэх гэрэл', 'X-rays, radio, visible')], 1,
        T('Гамма хамгийн богино, дараа нь хэт ягаан, богино долгион хамаагүй урт.', 'Gamma rays are shortest, then ultraviolet; microwaves are far longer.')),
      Q(T('Цахилгаан соронзон долгион', 'Electromagnetic waves'), T('Вакуумд бүх цахилгаан соронзон долгионд юу ижил вэ?', 'What is the same for all electromagnetic waves in a vacuum?'),
        [T('давтамж', 'frequency'), T('долгионы урт', 'wavelength'), T('хурд', 'speed'), T('далайц', 'amplitude')], 2,
        T('Вакуумд бүгд c = 3.00 × 10⁸ м/с хурдтай тарна.', 'In a vacuum they all travel at c = 3.00 × 10⁸ m s⁻¹.')),
      Q(T('Орчин солигдох', 'Changing medium'), T('Долгион агаараас усанд ороход юу өөрчлөгдөхгүй вэ?', 'When a wave passes from air into water, what does not change?'),
        [T('хурд', 'speed'), T('долгионы урт', 'wavelength'), T('давтамж', 'frequency'), T('чиглэл', 'direction')], 2,
        T('Давтамжийг үүсгэвэр тодорхойлдог тул орчин солигдоход хэвээр үлдэнэ.', 'The source sets the frequency, so it stays the same in a new medium.'))
    ]
  };

  QUIZ['C.3'] = {
    t: T('Долгионы үзэгдлүүд', 'Wave phenomena'), sim: false, hl: false,
    qs: [
      Q(T('Снеллийн хууль', 'Snell\'s law'), T('Гэрэл агаараас n = 1.5 шилэнд 30° өнцгөөр тусав. Хугарлын өнцөг хэд вэ?', 'Light goes from air into glass of n = 1.5 at 30° to the normal. What is the angle of refraction?'),
        ['19°', '22°', '45°', '49°'], 0,
        T('sin θ₂ = sin 30° / 1.5 = 0.333, θ₂ ≈ 19°.', 'sin θ₂ = sin 30° / 1.5 = 0.333, so θ₂ ≈ 19°.')),
      Q(T('Хязгаарын өнцөг', 'Critical angle'), T('n = 1.33 устай агаарын заагийн хязгаарын өнцөг ойролцоогоор хэд вэ?', 'What is the critical angle for water (n = 1.33) and air?'),
        ['37°', '41°', '49°', '53°'], 2,
        T('sin θc = 1 / 1.33 = 0.752, θc ≈ 49°.', 'sin θc = 1 / 1.33 = 0.752, so θc ≈ 49°.')),
      Q(T('Дифракц', 'Diffraction'), T('Дифракц хэзээ хамгийн тод илрэх вэ?', 'When is diffraction most noticeable?'),
        [T('нүх долгионы уртаас хамаагүй өргөн үед', 'when the gap is much wider than the wavelength'), T('нүхний өргөн долгионы урттай ойролцоо үед', 'when the gap is about one wavelength wide'), T('далайц их үед', 'when the amplitude is large'), T('давтамж өндөр үед', 'when the frequency is high')], 1,
        T('Нүхний өргөн λ-тай ойролцоо бол долгион хамгийн их тэлнэ.', 'The wave spreads most when the gap width is close to λ.')),
      Q(T('Интерференц', 'Interference'), T('Ижил фазтай хоёр когерент үүсгэврээс 2.5λ замын ялгавартай цэгт юу ажиглагдах вэ?', 'At a point where the path difference from two in-phase coherent sources is 2.5λ, there is'),
        [T('өсгөх интерференц', 'constructive interference'), T('сулруулах интерференц', 'destructive interference'), T('интерференц байхгүй', 'no interference'), T('тогтонги долгион', 'a standing wave')], 1,
        T('Замын ялгавар (n + ½)λ бол долгионууд эсрэг фазаар ирж бие биеэ сулруулна.', 'A path difference of (n + ½)λ means the waves arrive in antiphase and cancel.')),
      Q(T('Юнгийн туршилт', 'Young\'s experiment'), T('λ = 600 нм, d = 0.30 мм, D = 1.5 м бол зурвасын зай хэд вэ?', 'With λ = 600 nm, d = 0.30 mm and D = 1.5 m, what is the fringe spacing?'),
        ['0.12 mm', '0.30 mm', '3.0 mm', '12 mm'], 2,
        T('s = λD / d = 600 × 10⁻⁹ × 1.5 / 0.30 × 10⁻³ = 3.0 × 10⁻³ м.', 's = λD / d = 600 × 10⁻⁹ × 1.5 / 0.30 × 10⁻³ = 3.0 × 10⁻³ m.')),
      Q(T('HL: дифракцын тор', 'HL: diffraction grating'), T('1 мм-т 500 зураастай торонд 600 нм гэрэл тусав. Нэгдүгээр эрэмбийн өнцөг хэд вэ?', 'Light of 600 nm falls on a grating with 500 lines per mm. What is the first-order angle?'),
        ['8.6°', '17°', '30°', '37°'], 1,
        T('d = 2.0 × 10⁻⁶ м; sin θ = λ / d = 0.30, θ ≈ 17°.', 'd = 2.0 × 10⁻⁶ m; sin θ = λ / d = 0.30, so θ ≈ 17°.'))
    ]
  };

  QUIZ['C.4'] = {
    t: T('Тогтонги долгион ба резонанс', 'Standing waves and resonance'), sim: false, hl: false,
    qs: [
      Q(T('Зангилаа', 'Nodes'), T('Тогтонги долгионы зэргэлдээ хоёр зангилааны зай хэд вэ?', 'What is the distance between neighbouring nodes of a standing wave?'),
        ['λ / 4', 'λ / 2', 'λ', '2λ'], 1,
        T('Зангилаанууд хагас долгионы уртын зайтай.', 'Nodes are half a wavelength apart.')),
      Q(T('Утасны гармоник', 'String harmonics'), T('0.60 м урттай, хоёр үзүүр нь бэхлэгдсэн утасны эхний гармоникийн долгионы урт хэд вэ?', 'A string 0.60 m long is fixed at both ends. What is the wavelength of its first harmonic?'),
        ['0.30 m', '0.60 m', '1.2 m', '2.4 m'], 2,
        T('Эхний гармоникт утсанд хагас долгион багтана: λ = 2L = 1.2 м.', 'Half a wavelength fits on the string in the first harmonic: λ = 2L = 1.2 m.')),
      Q(T('Хоолой', 'Pipes'), T('Нэг үзүүр нь битүү хоолойн эхний гармоник 120 Гц. Дараагийн гармоник хэд вэ?', 'A pipe closed at one end has a first harmonic of 120 Hz. What is the next harmonic?'),
        ['180 Hz', '240 Hz', '360 Hz', '480 Hz'], 2,
        T('Битүү хоолойд зөвхөн сондгой гармоник байна: 3 × 120 = 360 Гц.', 'A closed pipe has only odd harmonics: 3 × 120 = 360 Hz.')),
      Q(T('Тогтонги ба тархах', 'Standing versus travelling'), T('Тогтонги долгионы тухай аль нь зөв бэ?', 'Which statement about a standing wave is correct?'),
        [T('энерги дамжуулна', 'it transfers energy'), T('бүх цэг ижил далайцтай', 'all points have the same amplitude'), T('хоёр зангилааны хоорондох цэгүүд ижил фазтай', 'points between two nodes are in phase'), T('зангилаанд далайц хамгийн их', 'the amplitude is greatest at the nodes')], 2,
        T('Нэг гогцоон доторх бүх цэг ижил фазаар хэлбэлзэнэ; далайц нь өөр өөр.', 'All points within one loop oscillate in phase, with different amplitudes.')),
      Q(T('Резонанс', 'Resonance'), T('Резонанс хэзээ болох вэ?', 'When does resonance occur?'),
        [T('унтралт хамгийн их үед', 'when damping is greatest'), T('албадах давтамж хувийн давтамжтай тэнцэх үед', 'when the driving frequency equals the natural frequency'), T('албадах давтамж маш өндөр үед', 'when the driving frequency is very high'), T('далайц тэг үед', 'when the amplitude is zero')], 1,
        T('Энэ үед энерги хамгийн үр дүнтэй дамжиж далайц хамгийн их болно.', 'Energy is then transferred most effectively and the amplitude is greatest.')),
      Q(T('Унтралт', 'Damping'), T('Систем хэлбэлзэлгүйгээр хамгийн богино хугацаанд тэнцвэртээ буцахыг юу гэх вэ?', 'A system returns to equilibrium in the shortest time without oscillating. This is'),
        [T('сул унтралт', 'light damping'), T('критик унтралт', 'critical damping'), T('хүчтэй унтралт', 'heavy damping'), T('резонанс', 'resonance')], 1,
        T('Критик унтралт: хэлбэлзэлгүй, хамгийн хурдан буцна.', 'Critical damping: the fastest return with no oscillation.'))
    ]
  };

  QUIZ['C.5'] = {
    t: T('Доплерын эффект', 'Doppler effect'), sim: false, hl: false,
    qs: [
      Q(T('Мөн чанар', 'Nature'), T('Дууны үүсгэвэр тогтмол хурдтайгаар ажиглагч руу ойртоно. Ажиглагдах давтамж ямар байх вэ?', 'A sound source moves towards an observer at constant speed. The observed frequency is'),
        [T('ялгаруулснаас их, тогтмол', 'higher than emitted and constant'), T('ялгаруулснаас их, өссөөр байна', 'higher than emitted and rising'), T('ялгаруулснаас бага, тогтмол', 'lower than emitted and constant'), T('ялгаруулсантай тэнцүү', 'equal to the emitted frequency')], 0,
        T('Тогтмол хурдтай ойртоход шилжилт тогтмол; давтамж их.', 'At constant speed the shift is constant, and the frequency is higher.')),
      Q(T('Долгионы фронт', 'Wavefronts'), T('Хөдөлж буй үүсгэврийн урд талд долгионы фронтууд ямар байх вэ?', 'In front of a moving source the wavefronts are'),
        [T('илүү хол зайтай', 'further apart'), T('илүү ойр зайтай', 'closer together'), T('өөрчлөгдөхгүй', 'unchanged'), T('илүү хурдан', 'travelling faster')], 1,
        T('Үүсгэвэр өөрийн долгионыг гүйцэж очих тул урд талд долгионы урт богиносно.', 'The source catches up with its own waves, so the wavelength in front is shorter.')),
      Q(T('Улаан шилжилт', 'Redshift'), T('Галактикийн спектрийн шугамууд урт долгион руу шилжсэн байв. Энэ юуг илтгэх вэ?', 'The spectral lines of a galaxy are shifted to longer wavelengths. This shows that the galaxy is'),
        [T('ойртож байна', 'moving towards us'), T('холдож байна', 'moving away from us'), T('эргэж байна', 'rotating'), T('маш халуун', 'very hot')], 1,
        T('Улаан шилжилт нь үүсгэвэр холдож байгааг илтгэнэ.', 'Redshift means the source is receding.')),
      Q(T('Гэрлийн Доплер', 'Doppler for light'), T('500.0 нм шугам 501.0 нм-т ажиглагдав. Үүсгэврийн хурд хэд вэ?', 'A 500.0 nm line is observed at 501.0 nm. What is the speed of the source?'),
        ['3.0 × 10⁵ m s⁻¹', '6.0 × 10⁵ m s⁻¹', '1.5 × 10⁶ m s⁻¹', '6.0 × 10⁶ m s⁻¹'], 1,
        T('v = c Δλ / λ = 3.00 × 10⁸ × 1.0 / 500 = 6.0 × 10⁵ м/с.', 'v = c Δλ / λ = 3.00 × 10⁸ × 1.0 / 500 = 6.0 × 10⁵ m s⁻¹.')),
      Q(T('Хэрэглээ', 'Applications'), T('Аль нь Доплерын эффектийн хэрэглээ БИШ вэ?', 'Which is NOT an application of the Doppler effect?'),
        [T('радар хурд хэмжигч', 'radar speed gun'), T('цусны урсгалын хурдыг хэмжих', 'measuring blood flow'), T('шилэн кабелиар мэдээлэл дамжуулах', 'sending data along optical fibres'), T('галактикийн хурдыг тодорхойлох', 'finding the speeds of galaxies')], 2,
        T('Шилэн кабель бүрэн дотоод ойлтыг ашиглана.', 'Optical fibres rely on total internal reflection.')),
      Q(T('HL: хөдөлж буй үүсгэвэр', 'HL: moving source'), T('500 Гц дохио 20 м/с хурдтай ажиглагчаас ХОЛДОНО. Дууны хурд 340 м/с. Ажиглагдах давтамж хэд вэ?', 'A 500 Hz siren moves AWAY from an observer at 20 m s⁻¹. The speed of sound is 340 m s⁻¹. What frequency is observed?'),
        ['471 Hz', '472 Hz', '529 Hz', '531 Hz'], 1,
        T('f′ = f · v / (v + u_s) = 500 × 340 / 360 ≈ 472 Гц.', 'f′ = f · v / (v + u_s) = 500 × 340 / 360 ≈ 472 Hz.'))
    ]
  };

  QUIZ['D.1'] = {
    t: T('Гравитацын орон', 'Gravitational fields'), sim: false, hl: false,
    qs: [
      Q(T('Таталцлын хууль', 'Law of gravitation'), T('Хоёр биеийн хоорондох зайг 3 дахин ихэсгэвэл таталцлын хүч хэрхэн өөрчлөгдөх вэ?', 'The distance between two masses is made three times larger. The gravitational force becomes'),
        [T('3 дахин багасна', 'three times smaller'), T('6 дахин багасна', 'six times smaller'), T('9 дахин багасна', 'nine times smaller'), T('өөрчлөгдөхгүй', 'unchanged')], 2,
        T('F ∝ 1 / r². 3² = 9.', 'F ∝ 1 / r², and 3² = 9.')),
      Q(T('Орны хүчлэг', 'Field strength'), T('Дэлхийн гадаргаас нэг радиустай тэнцэх өндөрт g хэд вэ? (гадарга дээр 9.8 Н/кг)', 'What is g at a height of one Earth radius above the surface? (9.8 N kg⁻¹ at the surface)'),
        ['2.5 N kg⁻¹', '4.9 N kg⁻¹', '9.8 N kg⁻¹', '19.6 N kg⁻¹'], 0,
        T('Төвөөс хэмжсэн зай 2R тул g = 9.8 / 4 ≈ 2.5 Н/кг.', 'The distance from the centre is 2R, so g = 9.8 / 4 ≈ 2.5 N kg⁻¹.')),
      Q(T('Кеплерийн хууль', 'Kepler\'s laws'), T('Кеплерийн 3-р хуулиар аль нь зөв бэ?', 'Which relation is Kepler\'s third law?'),
        ['T ∝ r', 'T² ∝ r³', 'T³ ∝ r²', 'T ∝ r²'], 1,
        T('Тойрох үеийн квадрат замын радиусын кубтэй пропорциональ.', 'The square of the period is proportional to the cube of the orbital radius.')),
      Q(T('Тойрог зам', 'Orbits'), T('Хиймэл дагуулын тойрог замын хурд юунаас ХАМААРАХГҮЙ вэ?', 'The orbital speed of a satellite does NOT depend on'),
        [T('гарагийн масс', 'the mass of the planet'), T('замын радиус', 'the orbital radius'), T('дагуулын масс', 'the mass of the satellite'), 'G'], 2,
        T('v = √(GM / r): дагуулын масс хураагдана.', 'v = √(GM / r): the satellite\'s mass cancels.')),
      Q(T('Кеплерийн 2-р хууль', 'Kepler\'s second law'), T('Эллипс замаар тойрох гараг хаана хамгийн хурдан хөдлөх вэ?', 'Where does a planet in an elliptical orbit move fastest?'),
        [T('Нарнаас хамгийн хол цэгт', 'furthest from the Sun'), T('Наранд хамгийн ойр цэгт', 'closest to the Sun'), T('хурд тогтмол', 'its speed is constant'), T('замын дунд цэгт', 'halfway between')], 1,
        T('Тэнцүү хугацаанд тэнцүү талбай зурахын тулд ойр үедээ хурдан хөдөлнө.', 'To sweep equal areas in equal times it must move faster when closer.')),
      Q(T('HL: зугтах хурд', 'HL: escape speed'), T('Гарагийн гадарга дээрх тойрог замын хурд v бол зугтах хурд хэд вэ?', 'The orbital speed just above a planet\'s surface is v. What is the escape speed?'),
        ['v / 2', 'v', '√2 v', '2v'], 2,
        T('v_esc = √(2GM / r) = √2 × √(GM / r).', 'v_esc = √(2GM / r) = √2 × √(GM / r).'))
    ]
  };

  QUIZ['D.2'] = {
    t: T('Цахилгаан ба соронзон орон', 'Electric and magnetic fields'), sim: false, hl: false,
    qs: [
      Q(T('Кулоны хууль', 'Coulomb\'s law'), T('Хоёр цэгэн цэнэг тус бүрийг 2 дахин ихэсгэж, зайг хэвээр үлдээвэл хүч хэрхэн өөрчлөгдөх вэ?', 'Both of two point charges are doubled and the distance is unchanged. The force becomes'),
        [T('2 дахин их', 'twice as large'), T('4 дахин их', 'four times larger'), T('8 дахин их', 'eight times larger'), T('хэвээр', 'the same')], 1,
        T('F ∝ q₁q₂: 2 × 2 = 4.', 'F ∝ q₁q₂: 2 × 2 = 4.')),
      Q(T('Цахилгаан орны хүчлэг', 'Electric field strength'), T('2.0 мкКл цэнэгт 6.0 × 10⁻³ Н хүч үйлчилнэ. Орны хүчлэг хэд вэ?', 'A 2.0 μC charge feels a force of 6.0 × 10⁻³ N. What is the field strength?'),
        ['1.2 × 10⁻⁸ N C⁻¹', '3.0 × 10² N C⁻¹', '3.0 × 10³ N C⁻¹', '3.3 × 10⁻⁴ N C⁻¹'], 2,
        T('E = F / q = 6.0 × 10⁻³ / 2.0 × 10⁻⁶ = 3.0 × 10³ Н/Кл.', 'E = F / q = 6.0 × 10⁻³ / 2.0 × 10⁻⁶ = 3.0 × 10³ N C⁻¹.')),
      Q(T('Зэрэгцээ ялтас', 'Parallel plates'), T('2.0 см зайтай зэрэгцээ ялтсын хооронд 500 В хүчдэл өгөв. Орны хүчлэг хэд вэ?', 'Parallel plates 2.0 cm apart have 500 V across them. What is the field strength?'),
        ['10 V m⁻¹', '250 V m⁻¹', '1.0 × 10³ V m⁻¹', '2.5 × 10⁴ V m⁻¹'], 3,
        T('E = V / d = 500 / 0.020 = 2.5 × 10⁴ В/м.', 'E = V / d = 500 / 0.020 = 2.5 × 10⁴ V m⁻¹.')),
      Q(T('Милликаны туршилт', 'Millikan\'s experiment'), T('Милликаны туршилт юуг харуулсан бэ?', 'What did Millikan\'s experiment show?'),
        [T('атом цөмтэй', 'atoms have a nucleus'), T('цэнэг квантлагдсан', 'charge is quantised'), T('гэрэл бөөмлөг шинжтэй', 'light has a particle nature'), T('электрон долгионлог шинжтэй', 'electrons have a wave nature')], 1,
        T('Дуслуудын цэнэг бүгд e = 1.6 × 10⁻¹⁹ Кл-ын бүхэл үржвэр байсан.', 'The charges on the drops were all whole-number multiples of e = 1.6 × 10⁻¹⁹ C.')),
      Q(T('Соронзон орон', 'Magnetic fields'), T('Шулуун гүйдэлтэй утасны соронзон орны шугам ямар хэлбэртэй вэ?', 'What shape are the magnetic field lines around a straight current-carrying wire?'),
        [T('утастай зэрэгцээ шулуун', 'straight lines parallel to the wire'), T('утаснаас гарсан радиал шулуун', 'radial lines out from the wire'), T('утсыг тойрсон төвлөрсөн тойрог', 'concentric circles around the wire'), T('парабол', 'parabolas')], 2,
        T('Чиглэлийг баруун гарын дүрмээр тодорхойлно.', 'The right-hand grip rule gives their direction.')),
      Q(T('HL: потенциал', 'HL: potential'), T('+4.0 нКл цэгэн цэнэгээс 0.20 м зайд цахилгаан потенциал хэд вэ? (k = 9.0 × 10⁹)', 'What is the electric potential 0.20 m from a +4.0 nC point charge? (k = 9.0 × 10⁹)'),
        ['36 V', '180 V', '900 V', '1800 V'], 1,
        T('V = kQ / r = 9.0 × 10⁹ × 4.0 × 10⁻⁹ / 0.20 = 180 В.', 'V = kQ / r = 9.0 × 10⁹ × 4.0 × 10⁻⁹ / 0.20 = 180 V.'))
    ]
  };

  QUIZ['D.3'] = {
    t: T('Цахилгаан соронзон орон дахь хөдөлгөөн', 'Motion in electromagnetic fields'), sim: false, hl: false,
    qs: [
      Q(T('Цахилгаан орон', 'Electric field'), T('Жигд цахилгаан оронд перпендикуляр орж ирсэн электроны зам ямар хэлбэртэй вэ?', 'An electron enters a uniform electric field at right angles to the field. Its path is'),
        [T('шулуун', 'a straight line'), T('тойрог', 'a circle'), T('парабол', 'a parabola'), T('мушгиа', 'a helix')], 2,
        T('Тогтмол хүч, тогтмол хурдац: шидэгдсэн биетэй адил.', 'Constant force and constant acceleration, just like a projectile.')),
      Q(T('Соронзон хүч', 'Magnetic force'), T('Соронзон хүч цэнэгтэй бөөмийн хурдны хэмжээг яагаад өөрчилдөггүй вэ?', 'Why does the magnetic force not change the speed of a charged particle?'),
        [T('хүч маш бага', 'the force is very small'), T('хүч үргэлж хурданд перпендикуляр', 'the force is always perpendicular to the velocity'), T('хүч хурдны дагуу', 'the force is along the velocity'), T('бөөм масстай', 'the particle has mass')], 1,
        T('Хурданд перпендикуляр хүч ажил хийхгүй тул кинетик энерги хэвээр.', 'A force perpendicular to the velocity does no work, so the kinetic energy is unchanged.')),
      Q(T('Соронзон хүч', 'Magnetic force'), T('3.2 × 10⁻¹⁹ Кл цэнэгтэй бөөм 0.50 Тл оронд перпендикуляр 4.0 × 10⁶ м/с хурдтай хөдөлнө. Хүч хэд вэ?', 'A particle of charge 3.2 × 10⁻¹⁹ C moves at 4.0 × 10⁶ m s⁻¹ at right angles to a 0.50 T field. What is the force?'),
        ['6.4 × 10⁻¹³ N', '1.3 × 10⁻¹² N', '2.6 × 10⁻¹² N', '6.4 × 10⁻²⁵ N'], 0,
        T('F = qvB = 3.2 × 10⁻¹⁹ × 4.0 × 10⁶ × 0.50 = 6.4 × 10⁻¹³ Н.', 'F = qvB = 3.2 × 10⁻¹⁹ × 4.0 × 10⁶ × 0.50 = 6.4 × 10⁻¹³ N.')),
      Q(T('Тойрог хөдөлгөөн', 'Circular motion'), T('Соронзон орон дахь бөөмийн хурдыг 2 дахин ихэсгэвэл замын радиус хэрхэн өөрчлөгдөх вэ?', 'The speed of a particle in a magnetic field is doubled. The radius of its path'),
        [T('2 дахин багасна', 'halves'), T('хэвээр', 'stays the same'), T('2 дахин ихэснэ', 'doubles'), T('4 дахин ихэснэ', 'becomes four times larger')], 2,
        T('r = mv / qB, r ∝ v.', 'r = mv / qB, so r ∝ v.')),
      Q(T('Гүйдэлтэй дамжуулагч', 'Current-carrying conductor'), T('0.20 Тл оронд перпендикуляр байрлах 0.50 м утсаар 3.0 А гүйдэл гүйнэ. Хүч хэд вэ?', 'A 0.50 m wire carrying 3.0 A lies at right angles to a 0.20 T field. What is the force on it?'),
        ['0.030 N', '0.30 N', '1.2 N', '7.5 N'], 1,
        T('F = BIL = 0.20 × 3.0 × 0.50 = 0.30 Н.', 'F = BIL = 0.20 × 3.0 × 0.50 = 0.30 N.')),
      Q(T('Зэрэгцээ утас', 'Parallel wires'), T('Зэрэгцээ хоёр утсаар ижил чиглэлд гүйдэл гүйвэл юу болох вэ?', 'Two parallel wires carry currents in the same direction. They'),
        [T('түлхэлцэнэ', 'repel'), T('таталцана', 'attract'), T('харилцан үйлчлэхгүй', 'do not interact'), T('эргэлдэнэ', 'rotate')], 1,
        T('Ижил чиглэлтэй гүйдэл таталцаж, эсрэг чиглэлтэй нь түлхэлцэнэ.', 'Currents in the same direction attract; opposite currents repel.'))
    ]
  };

  QUIZ['D.4'] = {
    t: T('Индукц', 'Induction'), sim: false, hl: true,
    qs: [
      Q(T('Соронзон урсгал', 'Magnetic flux'), T('0.40 Тл орон 0.050 м² талбайтай гогцоог перпендикуляр нэвтэрнэ. Урсгал хэд вэ?', 'A 0.40 T field passes at right angles through a loop of area 0.050 m². What is the flux?'),
        ['0.020 Wb', '0.125 Wb', '0.45 Wb', '8.0 Wb'], 0,
        T('Φ = BA = 0.40 × 0.050 = 0.020 Вб.', 'Φ = BA = 0.40 × 0.050 = 0.020 Wb.')),
      Q(T('Фарадейн хууль', 'Faraday\'s law'), T('100 ороодостой ороомгийг нэвтрэх урсгал 0.50 с-д 0.030 Вб-ээр өөрчлөгдөв. ЦХХ хэд вэ?', 'The flux through a coil of 100 turns changes by 0.030 Wb in 0.50 s. What is the emf?'),
        ['0.060 V', '1.5 V', '6.0 V', '15 V'], 2,
        T('ε = N ΔΦ / Δt = 100 × 0.030 / 0.50 = 6.0 В.', 'ε = N ΔΦ / Δt = 100 × 0.030 / 0.50 = 6.0 V.')),
      Q(T('Ленцийн дүрэм', 'Lenz\'s law'), T('Ленцийн дүрэм аль хуулийн үр дагавар вэ?', 'Lenz\'s law is a consequence of the conservation of'),
        [T('цэнэг', 'charge'), T('импульс', 'momentum'), T('энерги', 'energy'), T('масс', 'mass')], 2,
        T('Индукцийн гүйдэл өөрчлөлтийг дэмждэг байсан бол энерги оргүйгээс бий болох байсан.', 'If the induced current helped the change, energy would be created from nothing.')),
      Q(T('Хөдөлж буй дамжуулагч', 'Moving conductor'), T('0.25 м урттай саваа 0.80 Тл оронд перпендикуляр 4.0 м/с хурдтай хөдөлнө. ЦХХ хэд вэ?', 'A rod 0.25 m long moves at 4.0 m s⁻¹ at right angles to a 0.80 T field. What is the emf?'),
        ['0.050 V', '0.80 V', '1.3 V', '12.8 V'], 1,
        T('ε = BvL = 0.80 × 4.0 × 0.25 = 0.80 В.', 'ε = BvL = 0.80 × 4.0 × 0.25 = 0.80 V.')),
      Q(T('Генератор', 'Generator'), T('Генераторын эргэлтийн давтамжийг 2 дахин ихэсгэвэл ЦХХ-ийн оргил утга ба үе хэрхэн өөрчлөгдөх вэ?', 'The rotation frequency of a generator is doubled. What happens to the peak emf and the period?'),
        [T('оргил 2 дахин их, үе хэвээр', 'peak doubles, period unchanged'), T('оргил хэвээр, үе 2 дахин бага', 'peak unchanged, period halves'), T('оргил 2 дахин их, үе 2 дахин бага', 'peak doubles, period halves'), T('оргил 4 дахин их, үе 2 дахин бага', 'peak four times larger, period halves')], 2,
        T('ε₀ = NBAω тул ω-тай пропорциональ; T = 1 / f.', 'ε₀ = NBAω is proportional to ω, and T = 1 / f.')),
      Q(T('Генератор', 'Generator'), T('Эргэх ороомгийн ЦХХ хэзээ хамгийн их байх вэ?', 'When is the emf in a rotating coil greatest?'),
        [T('ороомгийн хавтгай оронд перпендикуляр үед', 'when the plane of the coil is perpendicular to the field'), T('ороомгийн хавтгай оронтой зэрэгцээ үед', 'when the plane of the coil is parallel to the field'), T('урсгал хамгийн их үед', 'when the flux is greatest'), T('үргэлж тогтмол', 'it is always constant')], 1,
        T('Энэ үед урсгал тэг боловч хамгийн хурдан өөрчлөгдөж байна.', 'The flux is zero then, but it is changing fastest.'))
    ]
  };

  QUIZ['E.1'] = {
    t: T('Атомын бүтэц', 'Structure of the atom'), sim: false, hl: false,
    qs: [
      Q(T('Сарнилын туршилт', 'Scattering experiment'), T('Альфа бөөмсийн ихэнх нь алтан ялтсыг хазайлгүй нэвтэрсэн нь юуг харуулах вэ?', 'Most alpha particles passed straight through the gold foil. This shows that'),
        [T('цөм эерэг цэнэгтэй', 'the nucleus is positive'), T('атомын ихэнх хэсэг хоосон орон зай', 'the atom is mostly empty space'), T('цөм их масстай', 'the nucleus is massive'), T('электрон сөрөг цэнэгтэй', 'electrons are negative')], 1,
        T('Ихэнх бөөм юутай ч ойр таараагүй тул атом голдуу хоосон.', 'Most particles came near nothing, so the atom is mostly empty.')),
      Q(T('Нуклидын тэмдэглэгээ', 'Nuclide notation'), T('²³⁸₉₂U цөмд хэдэн нейтрон байх вэ?', 'How many neutrons are in a ²³⁸₉₂U nucleus?'),
        ['92', '146', '238', '330'], 1,
        T('N = A − Z = 238 − 92 = 146.', 'N = A − Z = 238 − 92 = 146.')),
      Q(T('Изотоп', 'Isotopes'), T('Нэг элементийн изотопууд юугаараа ялгаатай вэ?', 'Isotopes of an element differ in their number of'),
        [T('протон', 'protons'), T('электрон', 'electrons'), T('нейтрон', 'neutrons'), T('цэнэг', 'charges')], 2,
        T('Z ижил, N өөр.', 'Same Z, different N.')),
      Q(T('Фотоны энерги', 'Photon energy'), T('6.0 × 10¹⁴ Гц давтамжтай фотоны энерги хэд вэ? (h = 6.63 × 10⁻³⁴ J s)', 'What is the energy of a photon of frequency 6.0 × 10¹⁴ Hz? (h = 6.63 × 10⁻³⁴ J s)'),
        ['1.1 × 10⁻⁴⁸ J', '4.0 × 10⁻¹⁹ J', '4.0 × 10⁻¹⁷ J', '9.0 × 10⁴⁷ J'], 1,
        T('E = hf = 6.63 × 10⁻³⁴ × 6.0 × 10¹⁴ ≈ 4.0 × 10⁻¹⁹ Ж.', 'E = hf = 6.63 × 10⁻³⁴ × 6.0 × 10¹⁴ ≈ 4.0 × 10⁻¹⁹ J.')),
      Q(T('Спектр', 'Spectra'), T('Шугаман спектр юуг нотлох вэ?', 'Line spectra are evidence that'),
        [T('атом цөмтэй', 'atoms have a nucleus'), T('электроны энергийн түвшин дискрет', 'electron energy levels are discrete'), T('гэрэл долгион', 'light is a wave'), T('цөм задардаг', 'nuclei decay')], 1,
        T('Зөвхөн тодорхой энергитэй фотон гардаг тул түвшнүүд дискрет.', 'Only photons of certain energies appear, so the levels must be discrete.')),
      Q(T('HL: Борын загвар', 'HL: Bohr model'), T('Устөрөгчийн n = 3 түвшний энерги хэд вэ?', 'What is the energy of the n = 3 level of hydrogen?'),
        ['−13.6 eV', '−4.53 eV', '−3.40 eV', '−1.51 eV'], 3,
        T('E = −13.6 / 3² = −1.51 эВ.', 'E = −13.6 / 3² = −1.51 eV.'))
    ]
  };

  QUIZ['E.2'] = {
    t: T('Квант физик', 'Quantum physics'), sim: false, hl: true,
    qs: [
      Q(T('Фотоэффект', 'Photoelectric effect'), T('Босго давтамжаас доош давтамжтай гэрлийн эрчмийг ихэсгэвэл юу болох вэ?', 'Light below the threshold frequency is made more intense. What happens?'),
        [T('электрон гарч эхэлнэ', 'electrons start to be emitted'), T('электрон гарахгүй хэвээр', 'still no electrons are emitted'), T('электрон хоцорч гарна', 'electrons are emitted after a delay'), T('электроны энерги ихэснэ', 'the electron energy increases')], 1,
        T('Фотон бүрийн энерги hf < Φ хэвээр тул нэг ч электрон гарахгүй.', 'Each photon still has hf < Φ, so no electron can escape.')),
      Q(T('Эйнштейний тэгшитгэл', 'Einstein\'s equation'), T('5.0 эВ фотон 3.2 эВ гаралтын ажилтай металлд тусав. Электроны хамгийн их кинетик энерги хэд вэ?', '5.0 eV photons hit a metal of work function 3.2 eV. What is the maximum kinetic energy of the electrons?'),
        ['1.8 eV', '3.2 eV', '5.0 eV', '8.2 eV'], 0,
        T('E_max = hf − Φ = 5.0 − 3.2 = 1.8 эВ.', 'E_max = hf − Φ = 5.0 − 3.2 = 1.8 eV.')),
      Q(T('График', 'Graph'), T('E_max–f графикийн налуу юутай тэнцүү вэ?', 'The gradient of an E_max–f graph equals'),
        [T('гаралтын ажил', 'the work function'), T('босго давтамж', 'the threshold frequency'), T('Планкийн тогтмол', 'the Planck constant'), T('электроны цэнэг', 'the electron charge')], 2,
        T('E_max = hf − Φ: налуу h, босоо огтлолцол −Φ.', 'E_max = hf − Φ: gradient h and y-intercept −Φ.')),
      Q(T('Де Бройль', 'De Broglie'), T('Электроны импульсийг 2 дахин ихэсгэвэл де Бройлийн долгионы урт хэрхэн өөрчлөгдөх вэ?', 'The momentum of an electron is doubled. Its de Broglie wavelength'),
        [T('2 дахин ихэснэ', 'doubles'), T('2 дахин багасна', 'halves'), T('4 дахин багасна', 'becomes four times smaller'), T('хэвээр', 'is unchanged')], 1,
        T('λ = h / p.', 'λ = h / p.')),
      Q(T('Нотолгоо', 'Evidence'), T('Аль туршилт бодисын долгионлог шинжийг нотлох вэ?', 'Which experiment is evidence for the wave nature of matter?'),
        [T('фотоэффект', 'the photoelectric effect'), T('Комптоны сарнил', 'Compton scattering'), T('электроны дифракц', 'electron diffraction'), T('Милликаны туршилт', 'Millikan\'s experiment')], 2,
        T('Дифракц бол долгионы шинж; электронууд талстаар дифракцлагдана.', 'Diffraction is a wave behaviour, and electrons diffract through crystals.')),
      Q(T('Комптоны сарнил', 'Compton scattering'), T('Комптоны сарнилын дараа фотоны долгионы урт хэрхэн өөрчлөгдөх вэ?', 'After Compton scattering the wavelength of the photon is'),
        [T('богиносно', 'shorter'), T('уртсана', 'longer'), T('хэвээр', 'unchanged'), T('тэг болно', 'zero')], 1,
        T('Фотон энергийнхээ хэсгийг электронд өгөх тул энерги буурч, долгионы урт ихэснэ.', 'The photon gives some energy to the electron, so its energy falls and its wavelength increases.'))
    ]
  };

  QUIZ['E.3'] = {
    t: T('Цацраг идэвхт задрал', 'Radioactive decay'), sim: false, hl: false,
    qs: [
      Q(T('Альфа задрал', 'Alpha decay'), T('²²⁶₈₈Ra альфа задралд орсны дараа үүсэх цөм аль вэ?', 'Which nucleus forms when ²²⁶₈₈Ra decays by alpha emission?'),
        ['²²²₈₆Rn', '²²⁶₈₉Ac', '²²²₈₈Ra', '²²⁴₈₆Rn'], 0,
        T('A 4-өөр, Z 2-оор буурна.', 'A falls by 4 and Z by 2.')),
      Q(T('Бета задрал', 'Beta decay'), T('β⁻ задралд цөм дотор юу болох вэ?', 'What happens inside the nucleus in β⁻ decay?'),
        [T('протон нейтрон болно', 'a proton becomes a neutron'), T('нейтрон протон болно', 'a neutron becomes a proton'), T('нейтрон гарна', 'a neutron is emitted'), T('электрон шингээнэ', 'an electron is absorbed')], 1,
        T('n → p + e⁻ + ν̄; Z нэгээр ихэснэ.', 'n → p + e⁻ + ν̄; Z goes up by one.')),
      Q(T('Хагас задралын үе', 'Half-life'), T('Хагас задралын үе нь 6 цаг изотопын идэвх 800 Бк. 18 цагийн дараа хэд болох вэ?', 'An isotope with a half-life of 6 hours has an activity of 800 Bq. What is it after 18 hours?'),
        ['50 Bq', '100 Bq', '200 Bq', '267 Bq'], 1,
        T('3 хагас задралын үе: 800 / 2³ = 100 Бк.', 'Three half-lives: 800 / 2³ = 100 Bq.')),
      Q(T('Нэвтрэх чадвар', 'Penetration'), T('Аль цацраг хамгийн их ионжуулах чадвартай вэ?', 'Which radiation is the most ionising?'),
        [T('альфа', 'alpha'), T('бета', 'beta'), T('гамма', 'gamma'), T('нейтрино', 'neutrinos')], 0,
        T('Альфа хамгийн их ионжуулдаг тул хамгийн бага нэвтэрнэ.', 'Alpha ionises most strongly, so it is the least penetrating.')),
      Q(T('Холбоос энерги', 'Binding energy'), T('Массын дефект 0.100 u бол холбоос энерги хэд вэ?', 'The mass defect of a nucleus is 0.100 u. What is its binding energy?'),
        ['9.3 MeV', '93 MeV', '931 MeV', '9315 MeV'], 1,
        T('0.100 × 931.5 ≈ 93 МэВ.', '0.100 × 931.5 ≈ 93 MeV.')),
      Q(T('HL: задралын тогтмол', 'HL: decay constant'), T('Хагас задралын үе 20 с бол задралын тогтмол хэд вэ?', 'The half-life is 20 s. What is the decay constant?'),
        ['0.035 s⁻¹', '0.050 s⁻¹', '14 s⁻¹', '29 s⁻¹'], 0,
        T('λ = ln 2 / T½ = 0.693 / 20 ≈ 0.035 с⁻¹.', 'λ = ln 2 / T½ = 0.693 / 20 ≈ 0.035 s⁻¹.'))
    ]
  };

  QUIZ['E.4'] = {
    t: T('Цөмийн хуваагдал', 'Fission'), sim: false, hl: false,
    qs: [
      Q(T('Хуваагдал', 'Fission'), T('Хуваагдлын үед яагаад энерги ялгардаг вэ?', 'Why is energy released in fission?'),
        [T('бүтээгдэхүүний нэг нуклонд ногдох холбоос энерги их', 'the products have a higher binding energy per nucleon'), T('бүтээгдэхүүний масс их', 'the products have more mass'), T('нуклоны тоо буурна', 'the number of nucleons falls'), T('электрон ялгарна', 'electrons are emitted')], 0,
        T('Бүтээгдэхүүн илүү бат холбогдсон тул массын зөрүү энерги болж ялгарна.', 'The products are more tightly bound, so the mass difference is released as energy.')),
      Q(T('Тэгшитгэл', 'Equation'), T('¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + x ¹n. x хэд вэ?', '¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + x ¹n. What is x?'),
        ['1', '2', '3', '4'], 2,
        T('236 = 144 + 89 + x, x = 3.', '236 = 144 + 89 + x, so x = 3.')),
      Q(T('Удаашруулагч', 'Moderator'), T('Удаашруулагчийн үүрэг юу вэ?', 'What does the moderator do?'),
        [T('нейтрон шингээнэ', 'absorbs neutrons'), T('нейтроныг удаашруулна', 'slows neutrons down'), T('дулааныг зайлуулна', 'removes heat'), T('гамма цацрагийг шингээнэ', 'absorbs gamma rays')], 1,
        T('Удаан нейтрон U-235-ыг хуваах магадлал өндөр.', 'Slow neutrons are more likely to cause fission in U-235.')),
      Q(T('Хяналтын саваа', 'Control rods'), T('Хяналтын саваануудыг реактор руу гүн оруулбал юу болох вэ?', 'The control rods are pushed further into the reactor. What happens?'),
        [T('урвалын хурд ихэснэ', 'the reaction rate rises'), T('урвалын хурд буурна', 'the reaction rate falls'), T('нейтрон хурдасна', 'the neutrons speed up'), T('юу ч өөрчлөгдөхгүй', 'nothing changes')], 1,
        T('Илүү олон нейтрон шингэж, хуваагдлын тоо цөөрнө.', 'More neutrons are absorbed, so fewer fissions take place.')),
      Q(T('Энерги', 'Energy'), T('Массын зөрүү 0.20 u бол ялгарах энерги ойролцоогоор хэд вэ?', 'The mass difference in a reaction is 0.20 u. About how much energy is released?'),
        ['19 MeV', '93 MeV', '186 MeV', '931 MeV'], 2,
        T('0.20 × 931.5 ≈ 186 МэВ.', '0.20 × 931.5 ≈ 186 MeV.')),
      Q(T('Хаягдал', 'Waste'), T('Цөмийн хаягдлыг яагаад удаан хугацаагаар хадгалах шаардлагатай вэ?', 'Why must nuclear waste be stored for a very long time?'),
        [T('маш халуун', 'it is very hot'), T('зарим изотоп маш урт хагас задралын үетэй', 'some isotopes have very long half-lives'), T('химийн хортой', 'it is chemically toxic'), T('дэлбэрч болно', 'it may explode')], 1,
        T('Урт хагас задралын үетэй изотопууд мянга мянган жил цацраг идэвхтэй хэвээр.', 'Isotopes with long half-lives stay radioactive for thousands of years.'))
    ]
  };

  QUIZ['E.5'] = {
    t: T('Цөмийн нэгдэл ба одод', 'Fusion and stars'), sim: false, hl: false,
    qs: [
      Q(T('Нэгдэл', 'Fusion'), T('Нэгдэлд яагаад маш өндөр температур шаардлагатай вэ?', 'Why does fusion need a very high temperature?'),
        [T('цөмүүдийн цахилгаан түлхэлцлийг давах', 'to overcome the electric repulsion of the nuclei'), T('электроныг салгах', 'to remove the electrons'), T('таталцлыг давах', 'to overcome gravity'), T('нейтрон үүсгэх', 'to make neutrons')], 0,
        T('Эерэг цөмүүд хүчтэй цөмийн хүчний зайд ойртохын тулд их кинетик энерги хэрэгтэй.', 'Positive nuclei need a lot of kinetic energy to get within range of the strong force.')),
      Q(T('Одны тэнцвэр', 'Stellar equilibrium'), T('Тогтвортой одонд таталцлыг юу тэнцвэржүүлдэг вэ?', 'What balances gravity in a stable star?'),
        [T('төвөөс зугтах хүч', 'centrifugal force'), T('цацрагийн ба хийн даралт', 'radiation and gas pressure'), T('соронзон хүч', 'magnetic force'), T('цахилгаан түлхэлцэл', 'electric repulsion')], 1,
        T('Нэгдлээс гарах энерги гадагш чиглэсэн даралт үүсгэнэ.', 'The energy from fusion gives an outward pressure.')),
      Q(T('HR диаграм', 'HR diagram'), T('HR диаграмын баруун дээд хэсэгт ямар одод байх вэ?', 'Which stars are at the top right of the HR diagram?'),
        [T('цагаан одой', 'white dwarfs'), T('улаан аварга', 'red giants'), T('халуун гол дарааллын одод', 'hot main-sequence stars'), T('нейтрон од', 'neutron stars')], 1,
        T('Хүйтэн (баруун) боловч маш тод (дээд): маш том одод.', 'Cool (right) but very luminous (top): very large stars.')),
      Q(T('Одны хувьсал', 'Stellar evolution'), T('Нартай ойролцоо масстай од эцэст нь юу болох вэ?', 'What does a star like the Sun finally become?'),
        [T('хар нүх', 'a black hole'), T('нейтрон од', 'a neutron star'), T('цагаан одой', 'a white dwarf'), T('хэт шинэ од', 'a supernova')], 2,
        T('Улаан аварга → гаригийн мананцар → цагаан одой.', 'Red giant → planetary nebula → white dwarf.')),
      Q(T('Параллакс', 'Parallax'), T('Одны параллаксын өнцөг 0.050 нуман секунд. Зай хэд вэ?', 'A star has a parallax angle of 0.050 arc-seconds. How far away is it?'),
        ['0.050 pc', '5.0 pc', '20 pc', '50 pc'], 2,
        T('d = 1 / p = 1 / 0.050 = 20 пк.', 'd = 1 / p = 1 / 0.050 = 20 pc.')),
      Q(T('Гэрэлтэлт', 'Luminosity'), T('Хоёр од ижил температуртай. A одны радиус B-ээс 3 дахин их. Гэрэлтэлтийн харьцаа L_A / L_B хэд вэ?', 'Two stars have the same temperature. Star A has three times the radius of star B. What is L_A / L_B?'),
        ['3', '9', '27', '81'], 1,
        T('L = 4πR²σT⁴, L ∝ R². 3² = 9.', 'L = 4πR²σT⁴, so L ∝ R² and 3² = 9.'))
    ]
  };
})();
