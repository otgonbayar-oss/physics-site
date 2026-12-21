/* C.1 Simple harmonic motion and C.2 Wave model – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['C.1'] = {
    t: T('Гармоник хэлбэлзэл', 'Simple harmonic motion'),
    intro: T(
      'Хэлбэлзэл гэдэг нь тэнцвэрийн байрлалын орчим давтагдах хөдөлгөөн юм. Гармоник хэлбэлзэл (SHM) нь хамгийн энгийн хэлбэлзэл бөгөөд бусад бүх хэлбэлзлийг түүний нийлбэрээр загварчилж болдог. Энэ бүлэгт түүний нөхцөл, үе, график, энергийн хувирлыг судална.',
      'An oscillation is a repeated motion about an equilibrium position. Simple harmonic motion (SHM) is the simplest kind, and other oscillations can be modelled as combinations of it. This unit covers its conditions, period, graphs and energy changes.'
    ),
    know: [
      T('хэлбэлзэл гэж юу болох; гармоник хэлбэлзлийн нөхцөл', 'what an oscillation is; the conditions for SHM'),
      T('тодорхойлох тэгшитгэл a = −ω²x', 'the defining equation a = −ω²x'),
      T('үе, давтамж, өнцөг давтамж, далайц, шилжилт, фазын ялгавар', 'period, frequency, angular frequency, amplitude, displacement and phase difference'),
      T('HL: фазын өнцөг (радианаар)', 'HL: phase angle (in radians)')
    ],
    skills: [
      T('x–t, v–t, a–t, a–x графикийг зурах, тайлбарлах', 'sketch and interpret x–t, v–t, a–t and a–x graphs'),
      T('пүршин дүүжин ба математик дүүжингийн үеийг тооцох', 'use the period equations for a mass–spring system and a simple pendulum'),
      T('нэг циклийн энергийн хувирлыг тайлбарлах', 'describe the energy changes in one cycle'),
      T('HL: шилжилт, хурд, хурдац, нийт ба потенциал энергийн бодлого бодох', 'HL: solve problems on displacement, speed, acceleration, total and potential energy')
    ],
    sections: [
      {
        id: 'definition',
        t: T('Гармоник хэлбэлзлийн нөхцөл', 'Conditions for simple harmonic motion'),
        blocks: [
          P('Дүүжин, пүршинд зүүсэн ачаа бол хэлбэлзэх системийн жишээ. Систем хэлбэлзээгүй үедээ байх байрлалыг тэнцвэрийн байрлал гэнэ. Нэг бүтэн хэлбэлзэл (цикл) нь бие анхны байрлал, анхны чиглэлдээ буцаж ирэх хүртэлх хөдөлгөөн.',
            'A pendulum and a mass on a spring are oscillating systems. The equilibrium position is where the system rests when it is not oscillating. One cycle is the motion until the object is back at its starting point moving the same way.'),
          D(T('Гармоник хэлбэлзэл', 'Simple harmonic motion'),
            'Биеийн хурдац нь тэнцвэрийн байрлалаас хазайсан шилжилттэй шууд пропорциональ бөгөөд үргэлж тэнцвэрийн байрлал руу (шилжилтийн эсрэг) чиглэсэн хөдөлгөөн.',
            'Motion in which the acceleration is directly proportional to the displacement from equilibrium and is always directed towards the equilibrium position (opposite to the displacement).'),
          E(
            [T('Тодорхойлох тэгшитгэл', 'Defining equation'), 'a = −ω²x'],
            [T('Үе ба давтамж', 'Period and frequency'), 'T = 1 / f'],
            [T('Өнцөг давтамж', 'Angular frequency'), 'ω = 2π / T = 2πf']
          ),
          L(
            T('Шилжилт x: тэнцвэрийн байрлалаас хэмжсэн зай (чиглэлтэй).', 'Displacement x: distance from equilibrium (with direction).'),
            T('Далайц x₀: хамгийн их шилжилт.', 'Amplitude x₀: the maximum displacement.'),
            T('Үе T: нэг бүтэн хэлбэлзлийн хугацаа (с). Давтамж f: нэг секундэд хийх хэлбэлзлийн тоо (Гц).', 'Period T: the time for one cycle (s). Frequency f: the number of cycles per second (Hz).'),
            T('Гармоник хэлбэлзлийн үе далайцаас хамаарахгүй (изохрон).', 'The period of SHM does not depend on the amplitude (it is isochronous).')
          ),
          TIP('Гармоник хэлбэлзлийн тодорхойлолтод ХОЁР хэсэг бий: хурдацын хэмжээ (x-тэй пропорциональ) ба чиглэл (тэнцвэрийн байрлал руу). Хоёуланг нь бич.',
            'The definition of SHM has TWO parts: the size of the acceleration (proportional to x) and its direction (towards equilibrium). State both.')
        ]
      },
      {
        id: 'systems',
        t: T('Пүршин дүүжин ба математик дүүжин', 'Mass–spring system and simple pendulum'),
        blocks: [
          E(
            [T('Пүршин дүүжин', 'Mass–spring system'), 'T = 2π√(m / k)'],
            [T('Математик дүүжин', 'Simple pendulum'), 'T = 2π√(L / g)']
          ),
          P('Пүршин дүүжингийн үе масс ба пүршний хатуулгаас хамаарах ба g-ээс хамаарахгүй. Математик дүүжингийн үе урт ба g-ээс хамаарах ба массаас хамаарахгүй; томьёо нь зөвхөн бага өнцгийн (≈10°-аас бага) хэлбэлзэлд биелнэ.',
            'The period of a mass–spring system depends on the mass and spring constant, not on g. The period of a simple pendulum depends on its length and g, not on the mass; the formula only holds for small angles (less than about 10°).'),
          P('Хоёр томьёо ижил хэлбэртэй: T = 2π√(инерцийн гишүүн / уян харимхайн гишүүн). Бүх хэлбэлзэгч системд энерги хоёр хэлбэрийн хооронд шилждэг.',
            'Both formulas have the same form: T = 2π√(inertia term / restoring term). In every oscillator energy moves back and forth between two forms.'),
          EX(T('0.50 кг ачааг 200 Н/м хатуулагтай пүршинд зүүв. Үе ба давтамжийг ол.', 'A 0.50 kg mass hangs on a spring of constant 200 N m⁻¹. Find the period and frequency.'), [
            T('T = 2π√(0.50 / 200) = 0.31 с', 'T = 2π√(0.50 / 200) = 0.31 s'),
            T('f = 1 / T ≈ 3.2 Гц', 'f = 1 / T ≈ 3.2 Hz')
          ])
        ]
      },
      {
        id: 'graphs',
        t: T('Хэлбэлзлийн график ба тэгшитгэл', 'Graphs and equations of SHM'),
        blocks: [
          F('shm', T('Гармоник хэлбэлзлийн шилжилт, хурд, хурдац (тэнцвэрийн байрлалаас эхэлсэн)', 'Displacement, velocity and acceleration in SHM (starting from equilibrium)')),
          L(
            T('Хурд нь x–t графикийн налуу; хурдац нь v–t графикийн налуу.', 'Velocity is the gradient of the x–t graph; acceleration is the gradient of the v–t graph.'),
            T('Хурд шилжилтээс үеийн дөрөвний нэгээр (π/2) түрүүлнэ; хурдац шилжилттэй эсрэг фазтай (π).', 'Velocity leads displacement by a quarter of a period (π/2); acceleration is in antiphase with displacement (π).'),
            T('Тэнцвэрийн байрлалд хурд хамгийн их, хурдац тэг. Захын цэгт хурд тэг, хурдац хамгийн их.', 'At equilibrium the speed is greatest and the acceleration zero. At the extremes the speed is zero and the acceleration greatest.'),
            T('a–x график: эх цэгийг дайрсан сөрөг налуутай шулуун, налуу нь −ω².', 'The a–x graph is a straight line through the origin with negative gradient −ω².')
          ),
          E(
            [T('HL: шилжилт', 'HL: displacement'), 'x = x₀ sin(ωt + φ)'],
            [T('HL: хурд', 'HL: velocity'), 'v = ωx₀ cos(ωt + φ)'],
            [T('HL: хурд шилжилтээр', 'HL: speed from displacement'), 'v = ±ω√(x₀² − x²)'],
            [T('HL: хамгийн их утгууд', 'HL: maximum values'), 'v_max = ωx₀,  a_max = ω²x₀']
          ),
          P('HL: Фазын өнцөг φ нь t = 0 үеийн байрлалыг тодорхойлно. Тэнцвэрийн байрлалаас эхэлбэл x = x₀ sin ωt, захын цэгээс эхэлбэл x = x₀ cos ωt. Хоёр хэлбэлзлийн фазын ялгаврыг радианаар илэрхийлнэ: нэг бүтэн цикл = 2π.',
            'HL: The phase angle φ fixes the position at t = 0. Starting at equilibrium, x = x₀ sin ωt; starting at an extreme, x = x₀ cos ωt. Phase differences are given in radians: one full cycle = 2π.')
        ]
      },
      {
        id: 'energy',
        t: T('Энергийн хувирал', 'Energy changes'),
        blocks: [
          P('Хэлбэлзлийн явцад энерги кинетик ба потенциал хэлбэрийн хооронд тасралтгүй шилжинэ. Үрэлтгүй (унтралтгүй) үед нийт энерги тогтмол. Кинетик ба потенциал энергийн график хөдөлгөөнийхөөс хоёр дахин их давтамжтай, хэзээ ч сөрөг болохгүй.',
            'During an oscillation energy moves continuously between kinetic and potential forms. With no friction (no damping) the total energy is constant. The kinetic and potential energy graphs have twice the frequency of the motion and are never negative.'),
          E(
            [T('HL: нийт энерги', 'HL: total energy'), 'E_T = ½mω²x₀²'],
            [T('HL: потенциал энерги', 'HL: potential energy'), 'E_p = ½mω²x²'],
            [T('HL: кинетик энерги', 'HL: kinetic energy'), 'E_k = ½mω²(x₀² − x²)']
          ),
          TIP('Нийт энерги далайцын квадраттай пропорциональ: далайцыг 2 дахин ихэсгэвэл энерги 4 дахин ихэснэ.',
            'The total energy is proportional to the amplitude squared: doubling the amplitude gives four times the energy.'),
          EX(T('HL: 0.32 кг ачаа 0.40 с үетэй хэлбэлзэнэ. Хамгийн их кинетик энерги 20 мЖ. Далайцыг ол.', 'HL: A 0.32 kg mass oscillates with period 0.40 s. Its maximum kinetic energy is 20 mJ. Find the amplitude.'), [
            T('ω = 2π / 0.40 = 15.7 рад/с', 'ω = 2π / 0.40 = 15.7 rad s⁻¹'),
            T('x₀ = √(2E / mω²) = √(2 × 0.020 / (0.32 × 15.7²)) ≈ 0.023 м', 'x₀ = √(2E / mω²) = √(2 × 0.020 / (0.32 × 15.7²)) ≈ 0.023 m')
          ])
        ]
      }
    ]
  };

  THEORY['C.2'] = {
    t: T('Долгионы загвар', 'Wave model'),
    intro: T(
      'Тархах долгион нь орчны бодисыг зөөхгүйгээр энерги дамжуулдаг. Энэ бүлэгт хөндлөн ба тууш долгион, долгионыг тодорхойлох хэмжигдэхүүн, дуу ба цахилгаан соронзон долгионы шинжийг судална.',
      'A travelling wave transfers energy without transferring matter. This unit covers transverse and longitudinal waves, the quantities that describe a wave, and the nature of sound and electromagnetic waves.'
    ),
    know: [
      T('хөндлөн ба тууш тархах долгион', 'transverse and longitudinal travelling waves'),
      T('долгионы урт, давтамж, үе, долгионы хурд', 'wavelength, frequency, period and wave speed'),
      T('дууны долгион ба цахилгаан соронзон долгионы мөн чанар', 'the nature of sound waves and electromagnetic waves'),
      T('механик ба цахилгаан соронзон долгионы ялгаа', 'the differences between mechanical and electromagnetic waves')
    ],
    skills: [
      T('шилжилт–зай ба шилжилт–хугацааны графикийг тайлбарлах', 'interpret displacement–distance and displacement–time graphs'),
      T('v = fλ-аар бодлого бодох', 'solve problems with v = fλ'),
      T('цахилгаан соронзон спектрийн мужуудыг эрэмбэлэх, хэрэглээг нэрлэх', 'order the regions of the electromagnetic spectrum and name a use for each')
    ],
    sections: [
      {
        id: 'travelling',
        t: T('Тархах долгион', 'Travelling waves'),
        blocks: [
          D(T('Хөндлөн долгион', 'Transverse wave'), 'Орчны бөөмс долгион тархах чиглэлд перпендикуляр хэлбэлзэнэ (утас дээрх долгион, усны гадаргын долгион, цахилгаан соронзон долгион). Гүдгэр ба хонхор хэсэгтэй.', 'The particles oscillate at right angles to the direction of travel (waves on a string, water ripples, electromagnetic waves). It has crests and troughs.'),
          D(T('Тууш долгион', 'Longitudinal wave'), 'Орчны бөөмс долгион тархах чиглэлийн дагуу хэлбэлзэнэ (дуу). Нягтрал ба сийрэгжилттэй.', 'The particles oscillate along the direction of travel (sound). It has compressions and rarefactions.'),
          D(T('Долгионы урт λ', 'Wavelength λ'), 'Ижил фазтай хамгийн ойрын хоёр цэгийн хоорондох зай.', 'The distance between the two nearest points with the same phase.'),
          E([T('Долгионы тэгшитгэл', 'Wave equation'), 'v = fλ = λ / T']),
          P('Гаргалгаа: долгион нэг үе T хугацаанд нэг долгионы урт λ зайд тарна, тэгэхээр v = λ/T = fλ. Давтамжийг үүсгэвэр тодорхойлдог; долгион өөр орчинд ороход давтамж өөрчлөгдөхгүй, харин хурд ба долгионы урт өөрчлөгдөнө.',
            'Derivation: in one period T the wave moves one wavelength λ, so v = λ/T = fλ. The source sets the frequency; when a wave enters a new medium the frequency stays the same but the speed and wavelength change.'),
          TIP('Шилжилт–зайн график нь нэг агшин дахь долгионы «зураг» (λ-г уншина). Шилжилт–хугацааны график нь нэг цэгийн хэлбэлзэл (T-г уншина). Тэнхлэгийг сайн шалга.',
            'A displacement–distance graph is a snapshot of the wave at one instant (read off λ). A displacement–time graph shows one point oscillating (read off T). Check the axis carefully.'),
          EX(T('Долгион дээр π/3 фазын ялгавартай хамгийн ойрын хоёр цэг 0.050 м зайтай. Давтамж 500 Гц. Долгионы хурдыг ол.', 'Two nearest points on a wave with a phase difference of π/3 are 0.050 m apart. The frequency is 500 Hz. Find the wave speed.'), [
            T('π/3 нь циклийн 1/6 тул λ = 6 × 0.050 = 0.30 м', 'π/3 is 1/6 of a cycle, so λ = 6 × 0.050 = 0.30 m'),
            T('v = fλ = 500 × 0.30 = 150 м/с', 'v = fλ = 500 × 0.30 = 150 m s⁻¹')
          ])
        ]
      },
      {
        id: 'sound',
        t: T('Дууны долгион', 'Sound waves'),
        blocks: [
          P('Дуу хий, шингэн, хатуу биед тууш механик долгион хэлбэрээр тарна; вакуумд тархахгүй. Орчны молекулууд долгион тархах чиглэлийн дагуу хэлбэлзэж, өндөр даралттай нягтрал ба нам даралттай сийрэгжилтийн мужууд үүсгэнэ.',
            'Sound travels through gases, liquids and solids as a longitudinal mechanical wave; it cannot travel through a vacuum. The molecules oscillate along the direction of travel, making high-pressure compressions and low-pressure rarefactions.'),
          L(
            T('Агаарт дууны хурд ≈ 340 м/с; шингэн, хатуу биед илүү хурдан.', 'The speed of sound in air is about 340 m s⁻¹; it is faster in liquids and solids.'),
            T('Давтамж дууны өндрийг, далайц чангаралыг тодорхойлно.', 'Frequency sets the pitch; amplitude sets the loudness.'),
            T('Шилжилт тэг байх цэгт даралтын өөрчлөлт хамгийн их (нягтрал эсвэл сийрэгжилтийн төв).', 'Where the displacement is zero the pressure change is greatest (the centre of a compression or rarefaction).')
          )
        ]
      },
      {
        id: 'em',
        t: T('Цахилгаан соронзон долгион', 'Electromagnetic waves'),
        blocks: [
          L(
            T('Орчин шаардахгүй, вакуумд тарна.', 'They need no medium and can travel through a vacuum.'),
            T('Вакуумд давтамжаас үл хамааран ижил хурдтай: c = 3.00 × 10⁸ м/с.', 'In a vacuum they all travel at the same speed, whatever the frequency: c = 3.00 × 10⁸ m s⁻¹.'),
            T('Бодис дотор хурд нь буурах ба давтамжаас хамаарна.', 'In matter they slow down, by an amount that depends on frequency.'),
            T('Хөндлөн долгион: цахилгаан ба соронзон орон тархах чиглэлд болон бие биедээ перпендикуляр хэлбэлзэнэ.', 'They are transverse: the electric and magnetic fields oscillate at right angles to each other and to the direction of travel.')
          ),
          TB([T('Муж', 'Region'), T('Ойролцоо долгионы урт', 'Typical wavelength'), T('Хэрэглээ', 'A use')], [
            [T('Радио долгион', 'Radio waves'), '> 0.1 m', T('радио, телевизийн нэвтрүүлэг', 'broadcasting')],
            [T('Богино долгион', 'Microwaves'), '10⁻³ – 10⁻¹ m', T('гар утас, радар, зуух', 'mobile phones, radar, ovens')],
            [T('Хэт улаан туяа', 'Infrared'), '7 × 10⁻⁷ – 10⁻³ m', T('дулааны зураг, алсын удирдлага', 'thermal imaging, remote controls')],
            [T('Үзэгдэх гэрэл', 'Visible light'), '4 × 10⁻⁷ – 7 × 10⁻⁷ m', T('хараа, гэрэл зураг', 'vision, photography')],
            [T('Хэт ягаан туяа', 'Ultraviolet'), '10⁻⁸ – 4 × 10⁻⁷ m', T('ариутгал, мөнгөн дэвсгэрт шалгах', 'sterilising, security marking')],
            [T('Рентген туяа', 'X-rays'), '10⁻¹¹ – 10⁻⁸ m', T('эмнэлгийн зураг', 'medical imaging')],
            [T('Гамма цацраг', 'Gamma rays'), '< 10⁻¹¹ m', T('хавдрын эмчилгээ', 'cancer treatment')]
          ]),
          TIP('Дарааллыг цээжил: радио → богино долгион → хэт улаан → үзэгдэх → хэт ягаан → рентген → гамма. Энэ чиглэлд долгионы урт багасаж, давтамж ба фотоны энерги ихэснэ.',
            'Learn the order: radio → microwave → infrared → visible → ultraviolet → X-ray → gamma. Along it the wavelength falls and the frequency and photon energy rise.')
        ]
      },
      {
        id: 'compare',
        t: T('Механик ба цахилгаан соронзон долгионы ялгаа', 'Mechanical versus electromagnetic waves'),
        blocks: [
          TB(['', T('Механик долгион', 'Mechanical waves'), T('Цахилгаан соронзон долгион', 'Electromagnetic waves')], [
            [T('Орчин', 'Medium'), T('шаардана', 'needed'), T('шаардахгүй', 'not needed')],
            [T('Юу хэлбэлздэг вэ', 'What oscillates'), T('орчны бөөмс', 'particles of the medium'), T('цахилгаан ба соронзон орон', 'electric and magnetic fields')],
            [T('Төрөл', 'Type'), T('хөндлөн эсвэл тууш', 'transverse or longitudinal'), T('зөвхөн хөндлөн', 'transverse only')],
            [T('Хурд', 'Speed'), T('орчны шинжээс хамаарна', 'depends on the medium'), T('вакуумд c', 'c in a vacuum')]
          ])
        ]
      }
    ]
  };
})(window.TH);
