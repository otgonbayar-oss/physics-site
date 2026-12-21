/* Theme D Fields: D.1 Gravitational fields, D.2 Electric and magnetic fields,
   D.3 Motion in electromagnetic fields, D.4 Induction (HL) – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['D.1'] = {
    t: T('Гравитацын орон', 'Gravitational fields'),
    intro: T(
      'Масстай биес бие биеэ гравитацын орноор дамжуулан татдаг. Энэ бүлэгт Кеплерийн хуулиуд, Ньютоны бүх ертөнцийн таталцлын хууль, орны хүчлэг, тойрог замын хөдөлгөөнийг, HL түвшинд потенциал ба энергийг судална.',
      'Masses attract each other through gravitational fields. This unit covers Kepler\'s laws, Newton\'s law of gravitation, field strength and orbital motion, and at HL gravitational potential and energy.'
    ),
    know: [
      T('Кеплерийн гурван хууль', 'Kepler\'s three laws'),
      T('Ньютоны бүх ертөнцийн таталцлын хууль; цэгэн масс', 'Newton\'s universal law of gravitation; point masses'),
      T('гравитацын орны хүчлэг ба орны шугам', 'gravitational field strength and field lines'),
      T('HL: гравитацын потенциал, потенциал энерги, эквипотенциал гадарга', 'HL: gravitational potential, potential energy and equipotential surfaces'),
      T('HL: тойрог замын хурд, зугтах хурд, тойрог замын энерги', 'HL: orbital speed, escape speed and orbital energy')
    ],
    skills: [
      T('F = GMm / r² ба g = GM / r²-ээр бодлого бодох', 'solve problems with F = GMm / r² and g = GM / r²'),
      T('тойрог замын үе ба радиусын хамаарлыг гаргах (T² ∝ r³)', 'derive the link between orbital period and radius (T² ∝ r³)'),
      T('хоёр биеийн орны нийлбэр хүчлэгийг олох', 'find the resultant field of two masses'),
      T('HL: потенциалын ялгавраар ажил, энергийг тооцох', 'HL: use potential difference to find work done and energy changes')
    ],
    sections: [
      {
        id: 'kepler',
        t: T('Кеплерийн хуулиуд', 'Kepler\'s laws'),
        blocks: [
          L(
            T('1-р хууль: гараг бүр Нарыг нэг фокуст нь байрлуулсан эллипс замаар тойрно.', 'First law: each planet moves in an ellipse with the Sun at one focus.'),
            T('2-р хууль: Нар ба гарагийг холбосон шулуун тэнцүү хугацаанд тэнцүү талбай зурна (Наранд ойр үедээ хурдан).', 'Second law: the line from the Sun to a planet sweeps out equal areas in equal times (the planet is faster when closer).'),
            T('3-р хууль: тойрох үеийн квадрат замын дундаж радиусын кубтэй пропорциональ, T² ∝ r³.', 'Third law: the square of the orbital period is proportional to the cube of the mean orbital radius, T² ∝ r³.')
          ),
          P('Кеплер эдгээрийг ажиглалтын өгөгдлөөс гаргасан. Хожим Ньютон таталцлын хуулиараа яагаад ийм байдгийг тайлбарласан.',
            'Kepler found these laws from observations. Newton later explained them with his law of gravitation.')
        ]
      },
      {
        id: 'newton',
        t: T('Бүх ертөнцийн таталцлын хууль ба орны хүчлэг', 'Newton\'s law of gravitation and field strength'),
        blocks: [
          E(
            [T('Таталцлын хууль', 'Law of gravitation'), 'F = G m₁m₂ / r²'],
            [T('Орны хүчлэг', 'Field strength'), 'g = F / m = GM / r²'],
            [T('Таталцлын тогтмол', 'Gravitational constant'), 'G = 6.67 × 10⁻¹¹ N m² kg⁻²']
          ),
          D(T('Гравитацын орны хүчлэг g', 'Gravitational field strength g'), 'Орны тухайн цэгт байрлуулсан жижиг туршилтын биеийн нэгж масст үйлчлэх хүч. Нэгж: Н/кг (= м/с²). Вектор хэмжигдэхүүн.', 'The force per unit mass on a small test mass placed at that point. Unit: N kg⁻¹ (= m s⁻²). It is a vector.'),
          L(
            T('Хүч үргэлж татах; r нь биесийн ТӨВ хоорондын зай. Бөмбөрцөг биеийг төвдөө байрлах цэгэн масс гэж үзнэ.', 'The force is always attractive; r is the distance between CENTRES. A spherical body acts as a point mass at its centre.'),
            T('Урвуу квадратын хууль: зайг 2 дахин ихэсгэхэд хүч ба g 4 дахин багасна.', 'Inverse-square law: doubling the distance makes the force and g four times smaller.'),
            T('Орны шугам масс руу чиглэнэ; шугам шигүү бол орон хүчтэй. Дэлхийн гадарга орчимд орон бараг жигд.', 'Field lines point towards the mass; closer lines mean a stronger field. Near the Earth\'s surface the field is almost uniform.'),
            T('Хоёр биеийн орныг вектороор нэмнэ. Хоёр биеийн хооронд нийлбэр хүчлэг тэг болох цэг байна.', 'The fields of two bodies add as vectors. Between two masses there is a point where the resultant field is zero.')
          ),
          EX(T('Гарагийн масс 6.4 × 10²³ кг, радиус 3.4 × 10⁶ м. Гадарга дээрх орны хүчлэгийг ол.', 'A planet has mass 6.4 × 10²³ kg and radius 3.4 × 10⁶ m. Find the field strength at its surface.'), [
            T('g = GM / r² = (6.67 × 10⁻¹¹ × 6.4 × 10²³) / (3.4 × 10⁶)²', 'g = GM / r² = (6.67 × 10⁻¹¹ × 6.4 × 10²³) / (3.4 × 10⁶)²'),
            T('g ≈ 3.7 Н/кг', 'g ≈ 3.7 N kg⁻¹')
          ])
        ]
      },
      {
        id: 'orbits',
        t: T('Тойрог замын хөдөлгөөн', 'Orbital motion'),
        blocks: [
          P('Тойрог замаар эргэх хиймэл дагуулд таталцлын хүч төвд тэмүүлэх хүчний үүрэг гүйцэтгэнэ: GMm / r² = mv² / r. Эндээс хурд ба үеийг гаргана.',
            'For a satellite in a circular orbit gravity provides the centripetal force: GMm / r² = mv² / r. The speed and period follow from this.'),
          E(
            [T('Тойрог замын хурд', 'Orbital speed'), 'v = √(GM / r)'],
            [T('Кеплерийн 3-р хууль', 'Kepler\'s third law'), 'T² = 4π²r³ / GM']
          ),
          L(
            T('Хурд ба үе дагуулын массаас хамаарахгүй, зөвхөн төв биеийн масс ба радиусаас хамаарна.', 'Speed and period do not depend on the satellite\'s mass, only on the central mass and the radius.'),
            T('Радиус их байх тусам хурд бага, үе урт.', 'The larger the radius, the lower the speed and the longer the period.'),
            T('r-ийг төвөөс хэмжинэ: r = гарагийн радиус + өндөр.', 'Measure r from the centre: r = planet radius + height.')
          ),
          TIP('«Жингүйдэл» гэдэг нь таталцал байхгүй гэсэн үг биш. Тойрог замд сансрын нисэгч ба хөлөг хоёулаа ижил хурдацтай чөлөөт уналтад байгаа тул тулгуурын хүч мэдрэгдэхгүй.',
            '"Weightlessness" does not mean there is no gravity. In orbit the astronaut and the spacecraft are both in free fall with the same acceleration, so there is no contact force.')
        ]
      },
      {
        id: 'hl',
        t: T('HL: Потенциал ба энерги', 'HL: Potential and energy'),
        blocks: [
          D(T('Гравитацын потенциал V_g', 'Gravitational potential V_g'), 'Нэгж массыг хязгааргүй алсаас тухайн цэгт авчрахад гадны хүчний хийх ажил. Нэгж: Ж/кг. Скаляр, үргэлж сөрөг (хязгааргүйд тэг).', 'The work done per unit mass in bringing a small mass from infinity to that point. Unit: J kg⁻¹. It is a scalar and always negative (zero at infinity).'),
          E(
            [T('Потенциал', 'Potential'), 'V_g = −GM / r'],
            [T('Потенциал энерги', 'Potential energy'), 'E_p = −G m₁m₂ / r'],
            [T('Хүчлэг ба потенциал', 'Field and potential'), 'g = −ΔV_g / Δr'],
            [T('Ажил', 'Work done'), 'W = m ΔV_g'],
            [T('Зугтах хурд', 'Escape speed'), 'v_esc = √(2GM / r)']
          ),
          L(
            T('Эквипотенциал гадарга: потенциал ижил цэгүүд. Орны шугамд үргэлж перпендикуляр; түүний дагуу хөдлөхөд ажил хийгдэхгүй.', 'Equipotential surfaces join points at the same potential. They are always at right angles to field lines, and no work is done moving along one.'),
            T('Орны хүчлэг нь потенциал–зайн графикийн налуугийн сөрөг утга.', 'Field strength is minus the gradient of the potential–distance graph.'),
            T('Тойрог замын энерги: E_k = GMm / 2r, E_p = −GMm / r, нийт E = −GMm / 2r.', 'Orbital energy: E_k = GMm / 2r, E_p = −GMm / r, total E = −GMm / 2r.'),
            T('Агаарын эсэргүүцэл нийт энергийг бууруулна: дагуул нам зам руу шилжиж, хурд нь ИХЭСНЭ.', 'Atmospheric drag lowers the total energy: the satellite moves to a lower orbit and its speed INCREASES.'),
            T('Зугтах хурд: гадаргаас хязгааргүй алс хүртэл дөнгөж хүрэхэд шаардагдах хамгийн бага хурд (нийт энерги = 0).', 'Escape speed is the least speed needed at the surface to just reach infinity (total energy = 0).')
          ),
          EX(T('Дэлхийн (M = 6.0 × 10²⁴ кг, R = 6.4 × 10⁶ м) гадарга дээрх зугтах хурдыг ол.', 'Find the escape speed from the surface of the Earth (M = 6.0 × 10²⁴ kg, R = 6.4 × 10⁶ m).'), [
            T('v = √(2GM / R) = √(2 × 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ / 6.4 × 10⁶)', 'v = √(2GM / R) = √(2 × 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ / 6.4 × 10⁶)'),
            T('v ≈ 1.1 × 10⁴ м/с (≈ 11 км/с)', 'v ≈ 1.1 × 10⁴ m s⁻¹ (about 11 km s⁻¹)')
          ])
        ]
      }
    ]
  };

  THEORY['D.2'] = {
    t: T('Цахилгаан ба соронзон орон', 'Electric and magnetic fields'),
    intro: T(
      'Цэнэгүүд цахилгаан орноор, хөдөлж буй цэнэгүүд соронзон орноор харилцан үйлчилнэ. Энэ бүлэгт Кулоны хууль, цахилгаан орны хүчлэг, Милликаны туршилт, соронзон орны шугамыг, HL түвшинд цахилгаан потенциалыг судална.',
      'Charges interact through electric fields and moving charges through magnetic fields. This unit covers Coulomb\'s law, electric field strength, Millikan\'s experiment and magnetic field patterns, and at HL electric potential.'
    ),
    know: [
      T('цэнэгийн хоёр төрөл, цэнэг хадгалагдах хууль, цэнэглэх аргууд', 'the two types of charge, conservation of charge and ways of charging'),
      T('Кулоны хууль; цахилгаан орны хүчлэг; орны шугам', 'Coulomb\'s law; electric field strength; field lines'),
      T('зэрэгцээ ялтсын хоорондох жигд орон', 'the uniform field between parallel plates'),
      T('Милликаны туршилт ба цэнэгийн квантлалт', 'Millikan\'s experiment and the quantisation of charge'),
      T('соронзон орны шугам: соронз, шулуун гүйдэл, соленоид', 'magnetic field lines for magnets, straight wires and solenoids'),
      T('HL: цахилгаан потенциал, потенциал энерги, эквипотенциал', 'HL: electric potential, potential energy and equipotentials')
    ],
    skills: [
      T('F = kq₁q₂ / r², E = F / q, E = V / d-ээр бодлого бодох', 'solve problems with F = kq₁q₂ / r², E = F / q and E = V / d'),
      T('цахилгаан ба соронзон орны шугамыг зурах', 'draw electric and magnetic field patterns'),
      T('баруун гарын дүрмээр соронзон орны чиглэлийг олох', 'use the right-hand grip rule to find magnetic field directions'),
      T('HL: V = kQ / r ба W = qΔV-г хэрэглэх', 'HL: use V = kQ / r and W = qΔV')
    ],
    sections: [
      {
        id: 'charge',
        t: T('Цэнэг ба Кулоны хууль', 'Charge and Coulomb\'s law'),
        blocks: [
          L(
            T('Цэнэг эерэг ба сөрөг хоёр төрөлтэй; ижил цэнэг түлхэлцэж, эсрэг цэнэг таталцана.', 'Charge is positive or negative; like charges repel and unlike charges attract.'),
            T('Тусгаарлагдсан системийн нийт цэнэг хадгалагдана.', 'The total charge of an isolated system is conserved.'),
            T('Цэнэглэх аргууд: үрэлт (электрон шилжинэ), шүргэлт, индукц (цэнэгтэй биеийг ойртуулж газардуулах).', 'Charging methods: friction (electrons are transferred), contact, and induction (bring a charged object near, then earth).'),
            T('Дамжуулагчид чөлөөт электрон олон, тусгаарлагчид бараг байхгүй.', 'Conductors have many free electrons; insulators have almost none.')
          ),
          E(
            [T('Кулоны хууль', 'Coulomb\'s law'), 'F = k q₁q₂ / r²'],
            [T('Кулоны тогтмол', 'Coulomb constant'), 'k = 1 / 4πε₀ = 8.99 × 10⁹ N m² C⁻²']
          ),
          EX(T('+3.0 мкКл ба −2.0 мкКл цэгэн цэнэгүүд 0.15 м зайтай. Харилцан үйлчлэх хүчийг ол.', 'Point charges of +3.0 μC and −2.0 μC are 0.15 m apart. Find the force between them.'), [
            T('F = 8.99 × 10⁹ × 3.0 × 10⁻⁶ × 2.0 × 10⁻⁶ / 0.15²', 'F = 8.99 × 10⁹ × 3.0 × 10⁻⁶ × 2.0 × 10⁻⁶ / 0.15²'),
            T('F ≈ 2.4 Н, татах хүч (эсрэг тэмдэгтэй цэнэг)', 'F ≈ 2.4 N, attractive (the charges have opposite signs)')
          ])
        ]
      },
      {
        id: 'efield',
        t: T('Цахилгаан орон', 'Electric fields'),
        blocks: [
          D(T('Цахилгаан орны хүчлэг E', 'Electric field strength E'), 'Тухайн цэгт байрлуулсан жижиг ЭЕРЭГ туршилтын цэнэгийн нэгж цэнэгт үйлчлэх хүч. Нэгж: Н/Кл (= В/м). Вектор.', 'The force per unit charge on a small POSITIVE test charge at that point. Unit: N C⁻¹ (= V m⁻¹). It is a vector.'),
          E(
            [T('Тодорхойлолт', 'Definition'), 'E = F / q'],
            [T('Цэгэн цэнэгийн орон', 'Field of a point charge'), 'E = kQ / r²'],
            [T('Зэрэгцээ ялтас', 'Parallel plates'), 'E = V / d']
          ),
          L(
            T('Орны шугам эерэг цэнэгээс гарч сөрөг цэнэгт орно; хэзээ ч огтлолцохгүй; шигүү бол орон хүчтэй.', 'Field lines leave positive charges and end on negative ones; they never cross; closer lines mean a stronger field.'),
            T('Шугам дамжуулагчийн гадаргад перпендикуляр. Цэнэглэгдсэн дамжуулагч дотор орон тэг.', 'Lines meet a conductor at right angles. Inside a charged conductor the field is zero.'),
            T('Зэрэгцээ ялтсын хооронд орон жигд (шугамууд зэрэгцээ, тэнцүү зайтай), захад бага зэрэг муруйна.', 'Between parallel plates the field is uniform (parallel, evenly spaced lines), with slight curving at the edges.')
          ),
          P('Милликаны туршилт: цэнэгтэй тосны дуслыг зэрэгцээ ялтсын хооронд цахилгаан хүчээр жинг нь тэнцвэржүүлж (qE = mg) тогтоон барина. Олон дуслын цэнэгийг хэмжихэд бүгд 1.6 × 10⁻¹⁹ Кл-ын бүхэл үржвэр гарсан нь цэнэг квантлагддагийг харуулсан.',
            'Millikan\'s experiment: a charged oil drop is held still between parallel plates by balancing its weight with the electric force (qE = mg). The charges on many drops were all whole-number multiples of 1.6 × 10⁻¹⁹ C, which shows that charge is quantised.')
        ]
      },
      {
        id: 'bfield',
        t: T('Соронзон орон', 'Magnetic fields'),
        blocks: [
          L(
            T('Соронзон орны шугам соронзны гадна N туйлаас S туйл руу чиглэнэ; битүү гогцоо үүсгэнэ.', 'Magnetic field lines run from N to S outside a magnet and form closed loops.'),
            T('Шулуун гүйдэлтэй утас: утсыг тойрсон төвлөрсөн тойргууд. Баруун гарын эрхий хуруу гүйдлийн чиглэлд, атгасан хуруунууд орны чиглэлд.', 'Straight current-carrying wire: concentric circles around the wire. Right thumb along the current, curled fingers give the field direction.'),
            T('Соленоид: дотор талд жигд орон, гадна талд саваа соронзных шиг. Атгасан хуруунууд гүйдлийн дагуу бол эрхий хуруу N туйлыг заана.', 'Solenoid: uniform field inside, like a bar magnet outside. Fingers along the current, thumb points to the N pole.'),
            T('Соронзон орны хүчлэг B-ийн нэгж тесла (Тл). Зурагт ⊗ нь цааш орсон, ⊙ нь нааш гарсан орныг заана.', 'Magnetic field strength B is measured in tesla (T). In diagrams ⊗ means into the page and ⊙ out of the page.')
          )
        ]
      },
      {
        id: 'hl',
        t: T('HL: Цахилгаан потенциал', 'HL: Electric potential'),
        blocks: [
          D(T('Цахилгаан потенциал V_e', 'Electric potential V_e'), 'Нэгж эерэг цэнэгийг хязгааргүй алсаас тухайн цэгт авчрахад хийх ажил. Нэгж: В (= Ж/Кл). Скаляр; эерэг цэнэгийн орчимд эерэг, сөрөг цэнэгийн орчимд сөрөг.', 'The work done per unit charge in bringing a small positive charge from infinity to that point. Unit: V (= J C⁻¹). It is a scalar: positive near a positive charge and negative near a negative charge.'),
          E(
            [T('Потенциал', 'Potential'), 'V_e = kQ / r'],
            [T('Потенциал энерги', 'Potential energy'), 'E_p = k q₁q₂ / r'],
            [T('Хүчлэг ба потенциал', 'Field and potential'), 'E = −ΔV_e / Δr'],
            [T('Ажил', 'Work done'), 'W = q ΔV_e']
          ),
          TB(['', T('Гравитацын орон', 'Gravitational field'), T('Цахилгаан орон', 'Electric field')], [
            [T('Үүсгэгч', 'Source'), T('масс', 'mass'), T('цэнэг', 'charge')],
            [T('Хүч', 'Force'), T('F = GMm / r², зөвхөн татах', 'F = GMm / r², attractive only'), T('F = kQq / r², татах эсвэл түлхэх', 'F = kQq / r², attractive or repulsive')],
            [T('Хүчлэг', 'Field strength'), 'g = GM / r²', 'E = kQ / r²'],
            [T('Потенциал', 'Potential'), 'V = −GM / r', 'V = kQ / r']
          ]),
          TIP('Потенциал скаляр тул хэд хэдэн цэнэгийн потенциалыг тэмдэгтэй нь шууд нэмнэ. Хүчлэг вектор тул чиглэлийг тооцож нэмнэ.',
            'Potential is a scalar, so the potentials of several charges just add with their signs. Field strength is a vector, so directions must be taken into account.')
        ]
      }
    ]
  };

  THEORY['D.3'] = {
    t: T('Цахилгаан соронзон орон дахь хөдөлгөөн', 'Motion in electromagnetic fields'),
    intro: T(
      'Цэнэгтэй бөөм жигд цахилгаан оронд парабол, жигд соронзон оронд тойрог замаар хөдөлнө. Гүйдэлтэй дамжуулагчид соронзон орон хүчээр үйлчилдэг нь цахилгаан хөдөлгүүрийн үндэс юм.',
      'A charged particle follows a parabola in a uniform electric field and a circle in a uniform magnetic field. The force on a current-carrying conductor in a magnetic field is the basis of the electric motor.'
    ),
    know: [
      T('жигд цахилгаан орон дахь цэнэгийн хөдөлгөөн', 'the motion of a charge in a uniform electric field'),
      T('хөдөлж буй цэнэгт үйлчлэх соронзон хүч F = qvB sin θ', 'the magnetic force on a moving charge, F = qvB sin θ'),
      T('гүйдэлтэй дамжуулагчид үйлчлэх хүч F = BIL sin θ', 'the force on a current-carrying conductor, F = BIL sin θ'),
      T('зэрэгцээ хоёр гүйдэлтэй утасны харилцан үйлчлэл', 'the force between two parallel current-carrying wires'),
      T('перпендикуляр цахилгаан ба соронзон орон (хурд сонгогч)', 'perpendicular electric and magnetic fields (the velocity selector)')
    ],
    skills: [
      T('хүчний чиглэлийг зүүн гарын (эсвэл баруун гарын алганы) дүрмээр тодорхойлох', 'find the direction of the force with the left-hand rule (or right-hand palm rule)'),
      T('тойрог замын радиус r = mv / qB-г гаргах, хэрэглэх', 'derive and use the orbit radius r = mv / qB'),
      T('орон дахь бөөмийн замыг зурах', 'sketch the paths of particles in fields')
    ],
    sections: [
      {
        id: 'electric',
        t: T('Жигд цахилгаан орон дахь цэнэг', 'A charge in a uniform electric field'),
        blocks: [
          P('Жигд цахилгаан оронд цэнэгт тогтмол хүч F = qE үйлчилж, тогтмол хурдац a = qE / m олгоно. Оронд перпендикуляр орж ирсэн бөөмийн хөдөлгөөн нь хэвтээ шидэгдсэн биетэй адил: орны дагуу жигд хурдсах, перпендикуляр чиглэлд жигд хөдөлгөөн. Зам нь парабол.',
            'In a uniform electric field a charge feels a constant force F = qE and has a constant acceleration a = qE / m. A particle entering at right angles to the field behaves like a projectile: uniform acceleration along the field and constant velocity across it. The path is a parabola.'),
          E(
            [T('Хүч ба хурдац', 'Force and acceleration'), 'F = qE,  a = qE / m'],
            [T('Хурдасгах хүчдэл', 'Accelerating p.d.'), 'qV = ½mv²']
          ),
          EX(T('Тайван байсан электроныг 250 В хүчдэлээр хурдасгав. Хурдыг ол (e = 1.60 × 10⁻¹⁹ Кл, m = 9.11 × 10⁻³¹ кг).', 'An electron starts from rest and is accelerated through 250 V. Find its speed (e = 1.60 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg).'), [
            T('v = √(2eV / m) = √(2 × 1.60 × 10⁻¹⁹ × 250 / 9.11 × 10⁻³¹)', 'v = √(2eV / m) = √(2 × 1.60 × 10⁻¹⁹ × 250 / 9.11 × 10⁻³¹)'),
            T('v ≈ 9.4 × 10⁶ м/с', 'v ≈ 9.4 × 10⁶ m s⁻¹')
          ])
        ]
      },
      {
        id: 'magnetic',
        t: T('Соронзон орон дахь цэнэг', 'A charge in a magnetic field'),
        blocks: [
          E(
            [T('Соронзон хүч', 'Magnetic force'), 'F = qvB sin θ'],
            [T('Тойрог замын радиус', 'Radius of the path'), 'r = mv / qB'],
            [T('Эргэлтийн үе', 'Period'), 'T = 2πm / qB']
          ),
          L(
            T('θ нь хурд ба орны хоорондох өнцөг. Орны дагуу хөдөлж буй (θ = 0) эсвэл тайван цэнэгт хүч үйлчлэхгүй.', 'θ is the angle between the velocity and the field. There is no force on a charge moving along the field (θ = 0) or at rest.'),
            T('Хүч үргэлж хурданд перпендикуляр тул ажил хийхгүй: хурдны хэмжээ өөрчлөгдөхгүй, зөвхөн чиглэл өөрчлөгдөнө.', 'The force is always at right angles to the velocity, so it does no work: the speed stays the same and only the direction changes.'),
            T('Оронд перпендикуляр орсон бөөм тойргоор хөдөлнө (qvB = mv² / r). Ташуу орвол мушгиа (спираль) замаар.', 'A particle entering at right angles to the field moves in a circle (qvB = mv² / r). At another angle it follows a helix.'),
            T('Үе хурдаас хамаарахгүй.', 'The period does not depend on the speed.'),
            T('Чиглэл: Флемингийн зүүн гарын дүрэм (гүйдлийн хурууг эерэг цэнэгийн хурдны дагуу). Сөрөг цэнэгт хүч эсрэг чиглэнэ.', 'Direction: Fleming\'s left-hand rule (current finger along the velocity of a positive charge). For a negative charge the force is reversed.')
          ),
          EX(T('2.0 × 10⁷ м/с хурдтай электрон 4.0 мТл оронд перпендикуляр орж ирэв. Замын радиусыг ол.', 'An electron moving at 2.0 × 10⁷ m s⁻¹ enters a 4.0 mT field at right angles. Find the radius of its path.'), [
            T('r = mv / qB = (9.11 × 10⁻³¹ × 2.0 × 10⁷) / (1.60 × 10⁻¹⁹ × 4.0 × 10⁻³)', 'r = mv / qB = (9.11 × 10⁻³¹ × 2.0 × 10⁷) / (1.60 × 10⁻¹⁹ × 4.0 × 10⁻³)'),
            T('r ≈ 0.028 м = 2.8 см', 'r ≈ 0.028 m = 2.8 cm')
          ])
        ]
      },
      {
        id: 'wires',
        t: T('Гүйдэлтэй дамжуулагч ба огтлолцсон орон', 'Current-carrying conductors and crossed fields'),
        blocks: [
          E(
            [T('Дамжуулагчид үйлчлэх хүч', 'Force on a conductor'), 'F = BIL sin θ'],
            [T('Зэрэгцээ утас (нэгж уртад)', 'Parallel wires (per unit length)'), 'F / L = μ₀ I₁I₂ / 2πr'],
            [T('Хурд сонгогч', 'Velocity selector'), 'v = E / B']
          ),
          L(
            T('Гүйдэлтэй утасны хүч нь дотор нь хөдөлж буй цэнэгүүдэд үйлчлэх хүчний нийлбэр.', 'The force on a wire is the sum of the forces on the charges moving inside it.'),
            T('Зэрэгцээ хоёр утас: гүйдэл ижил чиглэлтэй бол таталцана, эсрэг чиглэлтэй бол түлхэлцэнэ. Утас тус бүр нөгөөгийнхөө соронзон оронд байна.', 'Two parallel wires attract if their currents are in the same direction and repel if opposite. Each wire sits in the magnetic field of the other.'),
            T('μ₀ = 4π × 10⁻⁷ Тл м/А нь вакуумын соронзон нэвтрүүлэх чадвар.', 'μ₀ = 4π × 10⁻⁷ T m A⁻¹ is the permeability of free space.'),
            T('Огтлолцсон (перпендикуляр) E ба B оронд qE = qvB нөхцөлийг хангасан v = E / B хурдтай бөөм л хазайлгүй шулуун өнгөрнө.', 'In crossed (perpendicular) E and B fields only particles with speed v = E / B, for which qE = qvB, pass straight through.')
          ),
          TIP('Хүчний чиглэлийг асуухад «баруун», «зүүн» гэхээс илүү «хуудас руу орсон», «хуудаснаас гарсан», «утас руу чиглэсэн» гэх мэт тодорхой бич.',
            'When asked for a force direction, be exact: "into the page", "out of the page" or "towards the wire" rather than a vague "left" or "right".')
        ]
      }
    ]
  };

  THEORY['D.4'] = {
    t: T('Индукц', 'Induction'), hl: true,
    intro: T(
      'Зөвхөн HL. Дамжуулагчийг нэвтрэх соронзон урсгал өөрчлөгдөхөд цахилгаан хөдөлгөгч хүч (ЦХХ) индукцлэгдэнэ. Генератор, трансформатор, утасгүй цэнэглэгч бүгд энэ үзэгдэл дээр ажилладаг.',
      'HL only. A changing magnetic flux through a conductor induces an electromotive force (emf). Generators, transformers and wireless chargers all rely on this.'
    ),
    know: [
      T('соронзон урсгал ба урсгалын холбоос', 'magnetic flux and flux linkage'),
      T('Фарадейн индукцийн хууль', 'Faraday\'s law of induction'),
      T('Ленцийн дүрэм ба энерги хадгалагдах хууль', 'Lenz\'s law and conservation of energy'),
      T('жигд оронд хөдөлж буй шулуун дамжуулагчийн ЦХХ', 'the emf across a straight conductor moving in a uniform field'),
      T('жигд оронд эргэх ороомгийн синусоид ЦХХ', 'the sinusoidal emf of a coil rotating in a uniform field')
    ],
    skills: [
      T('Φ = BA cos θ, ε = −N ΔΦ / Δt, ε = BvL-ээр бодлого бодох', 'solve problems with Φ = BA cos θ, ε = −N ΔΦ / Δt and ε = BvL'),
      T('индукцийн гүйдлийн чиглэлийг Ленцийн дүрмээр тодорхойлох', 'use Lenz\'s law to find the direction of an induced current'),
      T('эргэлтийн давтамж өөрчлөгдөхөд генераторын ЦХХ хэрхэн өөрчлөгдөхийг тайлбарлах', 'explain how a generator\'s emf changes when the rotation frequency changes')
    ],
    sections: [
      {
        id: 'flux',
        t: T('Соронзон урсгал', 'Magnetic flux'),
        blocks: [
          E(
            [T('Соронзон урсгал', 'Magnetic flux'), 'Φ = BA cos θ'],
            [T('Урсгалын холбоос', 'Flux linkage'), 'NΦ']
          ),
          P('A нь гогцооны талбай, θ нь орон ба талбайн нормалын хоорондох өнцөг. Нэгж: вебер (Вб = Тл м²). Орон гогцоонд перпендикуляр үед (θ = 0) урсгал хамгийн их, гогцооны хавтгайтай зэрэгцээ үед тэг. N ороодостой ороомгийн хувьд урсгалын холбоос NΦ.',
            'A is the area of the loop and θ the angle between the field and the normal to the area. Unit: weber (Wb = T m²). Flux is greatest when the field is perpendicular to the loop (θ = 0) and zero when it is parallel to the plane of the loop. A coil of N turns has flux linkage NΦ.')
        ]
      },
      {
        id: 'faraday',
        t: T('Фарадейн хууль ба Ленцийн дүрэм', 'Faraday\'s law and Lenz\'s law'),
        blocks: [
          D(T('Фарадейн хууль', 'Faraday\'s law'), 'Индукцийн ЦХХ нь урсгалын холбоосын өөрчлөгдөх хурдтай тэнцүү.', 'The induced emf equals the rate of change of flux linkage.'),
          D(T('Ленцийн дүрэм', 'Lenz\'s law'), 'Индукцийн гүйдлийн чиглэл нь өөрийг нь үүсгэсэн урсгалын өөрчлөлтийг эсэргүүцэхээр байна. Энэ нь энерги хадгалагдах хуулийн үр дагавар.', 'The induced current flows in the direction that opposes the change in flux that caused it. This follows from conservation of energy.'),
          E(
            [T('Фарадейн хууль', 'Faraday\'s law'), 'ε = −N ΔΦ / Δt'],
            [T('Хөдөлж буй дамжуулагч', 'Moving conductor'), 'ε = BvL']
          ),
          L(
            T('Урсгалыг гурван аргаар өөрчилнө: B-г, талбайг, эсвэл өнцгийг өөрчлөх.', 'Flux can change in three ways: change B, the area or the angle.'),
            T('Томьёоны хасах тэмдэг Ленцийн дүрмийг илэрхийлнэ.', 'The minus sign in the formula stands for Lenz\'s law.'),
            T('Соронзыг ороомог руу оруулахад ороомгийн ойрын үзүүр ижил туйл болж түлхэнэ; гаргахад эсрэг туйл болж татна. Аль ч тохиолдолд ажил хийх шаардлагатай.', 'Pushing a magnet into a coil makes the near end a like pole, which repels; pulling it out makes an unlike pole, which attracts. Either way work must be done.'),
            T('Урсгал–хугацааны графикийн налуу нь ЦХХ-ийг өгнө.', 'The gradient of a flux–time graph gives the emf.')
          ),
          EX(T('200 ороодостой, 4.0 × 10⁻³ м² талбайтай ороомгийг перпендикуляр нэвтрэх орон 0.25 с-д 0.10 Тл-аас 0.60 Тл болж өсөв. ЦХХ-ийн хэмжээг ол.', 'A coil of 200 turns and area 4.0 × 10⁻³ m² has a perpendicular field that rises from 0.10 T to 0.60 T in 0.25 s. Find the size of the emf.'), [
            T('ΔΦ = ΔB × A = 0.50 × 4.0 × 10⁻³ = 2.0 × 10⁻³ Вб', 'ΔΦ = ΔB × A = 0.50 × 4.0 × 10⁻³ = 2.0 × 10⁻³ Wb'),
            T('ε = N ΔΦ / Δt = 200 × 2.0 × 10⁻³ / 0.25 = 1.6 В', 'ε = N ΔΦ / Δt = 200 × 2.0 × 10⁻³ / 0.25 = 1.6 V')
          ])
        ]
      },
      {
        id: 'generator',
        t: T('Хувьсах гүйдлийн генератор', 'The a.c. generator'),
        blocks: [
          P('Жигд соронзон оронд тогтмол өнцөг хурдаар эргэх ороомгийг нэвтрэх урсгал косинусын хуулиар өөрчлөгдөх тул синусоид ЦХХ индукцлэгдэнэ. Ороомгийн хавтгай оронтой зэрэгцээ үед урсгал тэг боловч өөрчлөлтийн хурд, тэгэхээр ЦХХ хамгийн их.',
            'A coil turning at constant angular speed in a uniform field has a flux that varies as a cosine, so the induced emf is sinusoidal. When the plane of the coil is parallel to the field the flux is zero, but its rate of change, and so the emf, is greatest.'),
          E(
            [T('Генераторын ЦХХ', 'Generator emf'), 'ε = ε₀ sin ωt'],
            [T('Оргил утга', 'Peak value'), 'ε₀ = NBAω']
          ),
          TIP('Эргэлтийн давтамжийг 2 дахин ихэсгэвэл ЦХХ-ийн оргил утга 2 дахин ихсэж, үе 2 дахин багасна. Графикт хоёуланг нь харуул.',
            'Doubling the rotation frequency doubles the peak emf and halves the period. Show both changes on the graph.'),
          P('Харилцан индукц: нэг ороомгийн гүйдэл өөрчлөгдөхөд зэргэлдээ ороомогт ЦХХ үүснэ (трансформатор). Өөрийн индукц: ороомгийн өөрийн гүйдэл өөрчлөгдөхөд тэр өөрчлөлтийг эсэргүүцсэн ЦХХ өөрт нь үүснэ.',
            'Mutual induction: a changing current in one coil induces an emf in a nearby coil (the transformer). Self-induction: a changing current in a coil induces an emf in the same coil that opposes the change.')
        ]
      }
    ]
  };
})(window.TH);
