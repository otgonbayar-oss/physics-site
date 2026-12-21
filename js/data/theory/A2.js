/* A.2 Forces and momentum – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['A.2'] = {
    t: T('Хүч ба импульс', 'Forces and momentum'),
    intro: T(
      'Хүч бол биеийн хоорондын харилцан үйлчлэл. Энэ бүлэгт хүчийг вектороор дүрслэх, хүчний диаграм зурах, Ньютоны гурван хууль, контакт хүчнүүд, импульс ба түүний хадгалалт, мөн тойргоор жигд хөдлөх хөдөлгөөнийг судална.',
      'A force is an interaction between bodies. This unit covers forces as vectors, free-body diagrams, Newton\'s three laws, contact forces, momentum and its conservation, and motion in a circle at constant speed.'
    ),
    know: [
      T('бодит биеийг орон зайн цэгээр төлөөлүүлж болно', 'real objects can be represented as points in space'),
      T('хүч бол биеийн хоорондын харилцан үйлчлэл; орны хүч (гравитацын, цахилгаан, соронзон)', 'forces are interactions between bodies; field forces (gravitational, electric, magnetic)'),
      T('шилжих тэнцвэр, Ньютоны гурван хууль, жин', 'translational equilibrium, Newton\'s three laws, weight'),
      T('импульс, хүчний импульс, импульс хадгалагдах хууль (дэлбэрэлт, уян ба уян бус мөргөлдөөн)', 'momentum, impulse and conservation of momentum (explosions, elastic and inelastic collisions)'),
      T('өнцөг хурд, төв рүү тэмүүлэх хурдац ба хүч', 'angular velocity, centripetal acceleration and centripetal force')
    ],
    skills: [
      T('хүчний диаграм (free-body diagram) зурах', 'draw free-body diagrams'),
      T('N2-аар хүчийг хурдацтай холбох, N3-аар үйлчлэл–эсрэг үйлчлэлийн хосыг тодорхойлох', 'relate force to acceleration with N2 and identify action–reaction pairs with N3'),
      T('нормаль, үрэлт, уян харимхай, зуурамтгайн эсэргүүцэл, түлхэх хүчтэй бодлого бодох', 'solve problems with normal, friction, elastic, viscous drag and buoyancy forces'),
      T('импульс хадгалагдах хуулийг нэг хэмжээст (HL: хоёр хэмжээст) бодлогод хэрэглэх', 'apply conservation of momentum in one dimension (HL: two dimensions)')
    ],
    sections: [
      {
        id: 'fbd',
        t: T('Хүч ба хүчний диаграм', 'Forces and free-body diagrams'),
        blocks: [
          P('Хүчийг түлхэх эсвэл татах үйлчлэл гэж ойлгодог. Энэ нь хоёр биеийн шүргэлцээнээр (контакт хүч) эсвэл орны харилцан үйлчлэлээр (жишээ нь масс гравитацын оронтой) үүснэ. Бие дээр үйлчлэх хүчний векторын нийлбэрийг тэнцүү үйлчлэгч (resultant) хүч гэнэ.',
            'Forces are pushes or pulls. They arise from contact between bodies or from field interactions (for example, a mass in a gravitational field). The vector sum of all forces on a body is the resultant force.'),
          D(T('Хүчний диаграм (free-body diagram)', 'Free-body diagram'),
            'Нэг бие дээр үйлчлэх бүх хүчийг харуулсан зураг. Биеийг ихэвчлэн масс төвөөр нь цэг болгож зурна. Хүч бүрийг масштабтай сумаар зурж, тодорхой нэрлэнэ.',
            'A diagram of all the forces acting on one body. The body is usually drawn as a dot at its centre of mass, and each force is drawn to scale as a labelled arrow.'),
          TIP('Хүчний диаграм зурахдаа: (1) сумын урт хүчний харьцангуй хэмжээг илэрхийлэх, (2) хүч бүрийг хоёрдмол утгагүй нэрлэх, (3) зөвхөн тухайн бие ДЭЭР үйлчлэх хүчийг зурах.',
            'In a free-body diagram: (1) arrow lengths show relative sizes, (2) every force is labelled clearly, (3) only forces acting ON that body are drawn.'),
          P('Чөлөөт унаж буй бөмбөгөнд зөвхөн гравитацын хүч (жин) үйлчилнэ. Дээш хурдсаж буй лифтэн доторх биед дээшээ лифтийн шалны хүч, доошоо жин үйлчлэх ба дээш хүч нь илүү урт байна.',
            'A freely falling ball has only its weight acting on it. An object in a lift accelerating upwards has the floor\'s upward force and its weight; the upward arrow is longer.'),
          TIP('«Дээш хурдсаж байна» гэдэг нь хоёр утгатай: тайван байдлаас дээш хурдаа нэмж буй лифт, эсвэл доош хөдөлж байгаад удааширч буй лифт.',
            '"Accelerating upwards" can mean a lift speeding up while moving up, or a lift slowing down while moving down.')
        ]
      },
      {
        id: 'newton',
        t: T('Ньютоны хуулиуд', 'Newton\'s laws of motion'),
        blocks: [
          D(T('Ньютоны 1-р хууль (N1)', 'Newton\'s first law (N1)'),
            'Гаднаас үйлчлэх хүчний нийлбэр тэг бол бие тайван байдлаа эсвэл жигд шулуун хөдөлгөөнөө хадгална.',
            'An object stays at rest or keeps moving with uniform velocity unless a net external force acts on it.'),
          D(T('Ньютоны 2-р хууль (N2)', 'Newton\'s second law (N2)'),
            'Тэнцүү үйлчлэгч хүч нь масс ба хурдацын үржвэртэй тэнцүү: F = ma. Хүч ба хурдац ижил чиглэлтэй. Ерөнхий хэлбэр нь F = Δp / Δt: хүч нь импульсийн өөрчлөлтийн хурд.',
            'The resultant force equals mass × acceleration: F = ma, with force and acceleration in the same direction. The general form is F = Δp / Δt: force is the rate of change of momentum.'),
          D(T('Ньютоны 3-р хууль (N3)', 'Newton\'s third law (N3)'),
            'А бие Б биед хүчээр үйлчилбэл Б бие А биед хэмжээгээр тэнцүү, эсрэг чиглэлтэй хүчээр үйлчилнэ.',
            'If body A exerts a force on body B, then B exerts a force on A that is equal in size and opposite in direction.'),
          P('Хүчний нийлбэр тэг бол бие шилжих тэнцвэрт байна. 1 Н нь 1 кг масстай биед 1 м/с² хурдац олгох хүч (1 Н = 1 кг·м·с⁻²).',
            'When the forces cancel, the body is in translational equilibrium. One newton gives a 1 kg mass an acceleration of 1 m s⁻² (1 N = 1 kg m s⁻²).'),
          L(
            T('Үйлчлэл–эсрэг үйлчлэлийн хос нь хэмжээгээр тэнцүү, эсрэг чиглэлтэй.', 'Action–reaction pairs are equal in size and opposite in direction.'),
            T('Хоёр ӨӨР биед үйлчилнэ (тиймээс бие биеэ «устгадаггүй»).', 'They act on two DIFFERENT bodies (so they never cancel each other).'),
            T('Нэг төрлийн хүч байна (хоёулаа гравитацын, хоёулаа цахилгаан статик г.м.).', 'They are the same type of force (both gravitational, both electrostatic, …).')
          ),
          P('Жишээ: Дэлхий бөмбөгийг доош татахад бөмбөг Дэлхийг ижил хэмжээний хүчээр дээш татна. Ширээн дээр байгаа бөмбөгний жин ба ширээний түлхэх хүч нь N3-ын хос БИШ: хоёулаа нэг бие дээр үйлчилж, өөр төрлийн хүч юм.',
            'Example: the Earth pulls a ball down and the ball pulls the Earth up with an equal force. The weight of a ball on a table and the table\'s push are NOT an N3 pair: they act on the same body and are different types of force.'),
          TIP('Хуулийг хэрэглэхдээ эхлээд хуулиа бичээд, дараа нь тухайн нөхцөлд хэрхэн хамаарахыг тайлбарла. Жишээ нь тогтмол хурдтай машин: «N1 ёсоор хурд тогтмол тул хүчний нийлбэр тэг, түлхэх хүч эсэргүүцлийн хүчтэй тэнцүү».',
            'When you use a law, state it, then link it to the situation. For a car at constant velocity: "By N1, the velocity is constant so the resultant force is zero; the driving force equals the resistive force."'),
          EX(T('750 кг масстай машин 0.40 м/с² хурдацтай хөдөлж байна. Эсэргүүцлийн хүч 500 Н. Тэнцүү үйлчлэгч хүч ба хөдөлгүүрийн хүчийг ол.',
               'A 750 kg car accelerates at 0.40 m s⁻². The resistive force is 500 N. Find the resultant force and the engine force.'), [
            T('F = ma = 750 × 0.40 = 300 Н', 'F = ma = 750 × 0.40 = 300 N'),
            T('Хөдөлгүүрийн хүч = 300 + 500 = 800 Н', 'Engine force = 300 + 500 = 800 N')
          ])
        ]
      },
      {
        id: 'contact',
        t: T('Контакт хүчнүүд', 'Contact forces'),
        blocks: [
          D(T('Нормаль (тулгуурын урвал) хүч F_N', 'Normal force F_N'),
            'Гадаргуу дээр байгаа биед гадаргуутай перпендикуляр үйлчлэх хүч. Лифтэнд: тайван буюу тогтмол хурдтай үед F_N = mg, дээш a хурдацтай үед F_N = mg + ma, доош a хурдацтай үед F_N = mg − ma.',
            'The force from a surface, at right angles to it. In a lift: at rest or constant velocity F_N = mg; accelerating up at a, F_N = mg + ma; accelerating down at a, F_N = mg − ma.'),
          D(T('Үрэлтийн хүч F_f', 'Surface friction F_f'),
            'Гадаргуу хоорондоо харьцангуй хөдлөхгүй бол статик үрэлт, хөдөлж байвал динамик (гулсах) үрэлт үйлчилнэ. Хоёулаа нормаль хүчнээс хамаарна.',
            'With no relative motion between the surfaces the friction is static; with sliding it is dynamic. Both depend on the normal force.'),
          E(
            [T('Статик үрэлт (хамгийн их)', 'Static friction (maximum)'), 'F_f ≤ μ_s F_N'],
            [T('Динамик үрэлт', 'Dynamic friction'), 'F_f = μ_d F_N'],
            [T('Хукийн хууль', 'Hooke\'s law'), 'F_H = −kx'],
            [T('Түлхэх хүч (Архимед)', 'Buoyancy (Archimedes)'), 'F_b = ρVg'],
            [T('Стоксын хууль', 'Stokes\' law'), 'F_d = 6πηrv']
          ),
          P('Ерөнхийдөө μ_s > μ_d тул гадаргуу гулсаж эхлэхэд үрэлтийн хүч буурдаг.',
            'In general μ_s > μ_d, so friction drops once the surfaces start to slide.'),
          D(T('Уян харимхайн хүч F_H', 'Elastic restoring force F_H'),
            'Хэлбэр нь өөрчлөгдсөн хатуу бие анхны хэлбэр, хэмжээндээ буцахыг оролдох хүч. Пүршний хувьд суналт x хүчинтэй пропорциональ (k – пүршний хатуулаг, Н/м). Энэ бол туршлагаас гаргасан (эмпирик) хамаарал бөгөөд их суналтад биелэхгүй.',
            'The force by which a deformed solid tries to return to its original shape. For a spring the extension x is proportional to the force (k is the spring constant, N m⁻¹). It is an empirical rule that fails at large extensions.'),
          D(T('Түлхэх хүч F_b (Архимедийн зарчим)', 'Buoyancy F_b (Archimedes\' principle)'),
            'Шингэнд бүтэн эсвэл хэсэгчлэн дүрэгдсэн биед, түүний шахаж гаргасан шингэний жинтэй тэнцүү дээш чиглэсэн хүч үйлчилнэ. ρ – шингэний нягт, V – шахагдсан шингэний эзэлхүүн.',
            'A body wholly or partly in a fluid feels an upward force equal to the weight of fluid it displaces. ρ is the fluid density, V the displaced volume.'),
          P('σ нягттай биеийг ρ нягттай шингэнд тавихад: ρ > σ бол хөвнө, ρ < σ бол живнэ, ρ = σ бол дунд нь тэнцвэртэй хөвнө.',
            'For a body of density σ in a fluid of density ρ: if ρ > σ it floats, if ρ < σ it sinks, if ρ = σ it is neutrally buoyant.'),
          D(T('Зуурамтгайн эсэргүүцэл F_d (Стокс)', 'Viscous drag F_d (Stokes)'),
            'r радиустай бөмбөлөг η зуурамтгай шингэнд v хурдтай ламинар (эргүүлэггүй) урсгалд хөдлөхөд үйлчлэх эсэргүүцлийн хүч. η-ийн нэгж Па·с.',
            'The drag on a sphere of radius r moving at speed v through a fluid of viscosity η in streamline (non-turbulent) flow. η is measured in Pa s.'),
          P('Шингэнд унаж буй бөмбөлөг эцсийн хурдад хүрэхэд жин = эсэргүүцэл + түлхэх хүч. Үүнээс эцсийн хурд v_t = 2r²g(σ − ρ) / 9η.',
            'At terminal speed a falling sphere has weight = drag + buoyancy, which gives v_t = 2r²g(σ − ρ) / 9η.')
        ]
      },
      {
        id: 'momentum',
        t: T('Импульс ба хүчний импульс', 'Momentum and impulse'),
        blocks: [
          E(
            [T('Импульс (вектор)', 'Momentum (vector)'), 'p = mv'],
            [T('N2-ын ерөнхий хэлбэр', 'General form of N2'), 'F = Δp / Δt'],
            [T('Хүчний импульс', 'Impulse'), 'J = FΔt = Δp'],
            [T('Кинетик энерги ба импульс', 'Kinetic energy and momentum'), 'E_k = p² / 2m']
          ),
          P('Импульс вектор тул хэмжээ болон чиглэлийг нь заана. Нэгж нь кг·м/с буюу Н·с. F = ma нь масс тогтмол үед, F = Δp/Δt нь масс өөрчлөгдөх үед (жишээ нь түлшээ шатааж буй пуужин) ч хүчинтэй.',
            'Momentum is a vector, so give its size and direction. Its unit is kg m s⁻¹, the same as N s. F = ma assumes constant mass; F = Δp/Δt also works when the mass changes (for example, a rocket burning fuel).'),
          D(T('Хүчний импульс', 'Impulse'),
            'Биеийн импульсийн өөрчлөлт. Хүч ба түүний үйлчилсэн хугацааны үржвэртэй тэнцүү. Хүч–хугацааны графикийн доорх талбай нь хүчний импульс юм.',
            'The change in momentum of a body, equal to force × the time it acts. The area under a force–time graph is the impulse.'),
          TIP('Хамгаалалтын бүс, аюулгүйн дэр, дуулга зэрэг нь мөргөлдөөний хугацааг уртасгадаг. Импульсийн өөрчлөлт ижил байхад Δt ихсэх тусам F = Δp/Δt хүч багасна.',
            'Seat belts, airbags and helmets make the collision last longer. For the same change in momentum, a larger Δt gives a smaller force F = Δp/Δt.'),
          EX(T('0.075 кг масстай бөмбөг 2.0 м/с хурдтай баруун тийш хөдөлж, хананд цохигдоод 1.6 м/с хурдтай буцав. Хүчний импульсийн хэмжээ ба чиглэлийг ол.',
               'A 0.075 kg ball moving right at 2.0 m s⁻¹ hits a wall and rebounds at 1.6 m s⁻¹. Find the size and direction of the impulse on the ball.'), [
            T('Баруун тийш эерэг: u = +2.0, v = −1.6 м/с', 'Right is positive: u = +2.0, v = −1.6 m s⁻¹'),
            T('Δp = m(v − u) = 0.075 × (−1.6 − 2.0) = −0.27 Н·с', 'Δp = m(v − u) = 0.075 × (−1.6 − 2.0) = −0.27 N s'),
            T('Хүчний импульс 0.27 Н·с, зүүн тийш (хананаас холдох чиглэлд)', 'Impulse = 0.27 N s to the left (away from the wall)')
          ])
        ]
      },
      {
        id: 'conservation',
        t: T('Импульс хадгалагдах хууль', 'Conservation of momentum'),
        blocks: [
          D(T('Импульс хадгалагдах хууль', 'Law of conservation of momentum'),
            'Системд гадны хүч үйлчлэхгүй бол мөргөлдөөний өмнөх импульсийн векторын нийлбэр мөргөлдөөний дараахтай тэнцүү.',
            'When no external force acts on a system, the total (vector) momentum before a collision equals the total momentum after it.'),
          E([T('Хадгалалт', 'Conservation'), 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂']),
          P('Дотоод хүчнүүд N3 ёсоор хосоороо тэнцүү, эсрэг тул системийн нийт импульсийг өөрчилдөггүй. Жишээ нь унаж буй алим ба Дэлхий: хоорондын хүч тэнцүү, эсрэг тул импульсийн өөрчлөлтүүд нь тэнцүү, эсрэг, нийт импульс хадгалагдана.',
            'Internal forces come in equal and opposite N3 pairs, so they do not change the total momentum. For a falling apple and the Earth the forces are equal and opposite, so their momentum changes are too and the total is conserved.'),
          L(
            T('Уян мөргөлдөөн: кинетик энерги хадгалагдана.', 'Elastic collision: kinetic energy is conserved.'),
            T('Уян бус мөргөлдөөн: кинетик энергийн хэсэг дулаан, дуу, хэв гажилт болж хувирна. Наалдаж хамт хөдөлбөл бүрэн уян бус.', 'Inelastic collision: some kinetic energy becomes thermal energy, sound and deformation. If the bodies stick together it is totally inelastic.'),
            T('Дэлбэрэлт (буу буудах, шахагдсан пүрш суллах): эхэнд тайван байсан ч кинетик энерги үүснэ, харин нийт импульс тэг хэвээр.', 'Explosions (a gun firing, a compressed spring released): kinetic energy appears, but the total momentum stays zero.')
          ),
          TIP('Хуулийг бичихдээ хоёр хэсгийг нь дурд: (1) мөргөлдөөнд нийт импульс өөрчлөгдөхгүй, (2) гадны хүч үйлчлэхгүй байх нөхцөлд. Эерэг чиглэлээ зураг дээр тэмдэглэ; сөрөг хариу нь чиглэл өөрчлөгдсөнийг заана.',
            'State both parts of the law: (1) total momentum does not change, (2) provided no external force acts. Mark a positive direction on a diagram; a negative answer means the direction is reversed.'),
          EX(T('2.0 г масстай сум хөдөлгөөнгүй 58 г модон блокт орж гацав. Мөргөлдөөний дараа блок 4.5 м/с хурдтай хөдөлсөн. Сумны хурдыг ол. Мөргөлдөөн уян уу?',
               'A 2.0 g pellet embeds itself in a stationary 58 g wooden block. Just after, the block moves at 4.5 m s⁻¹. Find the pellet\'s speed. Is the collision elastic?'), [
            T('0.002u = (0.002 + 0.058) × 4.5 → u = 135 м/с', '0.002u = (0.002 + 0.058) × 4.5 → u = 135 m s⁻¹'),
            T('Өмнөх E_k = ½ × 0.002 × 135² ≈ 18 Ж; дараах E_k = ½ × 0.060 × 4.5² ≈ 0.61 Ж', 'E_k before = ½ × 0.002 × 135² ≈ 18 J; after = ½ × 0.060 × 4.5² ≈ 0.61 J'),
            T('Кинетик энергийн ~97% хувирсан тул уян бус (наалдсан тул бүрэн уян бус)', 'About 97% of the kinetic energy is transferred, so it is inelastic (totally, since they stick)')
          ]),
          P('HL: Хоёр хэмжээст мөргөлдөөнд импульсийг хоорондоо перпендикуляр хоёр чиглэлд (x ба y) задалж, чиглэл тус бүрд хадгалалтын тэгшитгэл бичнэ. Ижил масстай хоёр бөмбөгний уян мөргөлдөөнд (нэг нь тайван байсан) дараах хурдуудын хоорондын өнцөг 90° байна. Дэлбэрсэн салютын хэлтэрхийнүүдийн масс төв дэлбэрээгүй юм шиг хөдөлгөөнөө үргэлжлүүлнэ.',
            'HL: In two dimensions, resolve momentum into two perpendicular directions (x and y) and conserve it in each. For an elastic collision between equal masses, one initially at rest, the two velocities afterwards are at 90°. The centre of mass of an exploding firework carries on as if it had not exploded.'),
          EX(T('HL: 0.40 кг бөмбөг P x тэнхлэгийн дагуу 3.0 м/с хурдтай хөдөлж, тайван байсан 0.20 кг бөмбөг Q-тэй мөргөлдөв. Дараа нь P-ийн хурдны бүрэлдэхүүн vₓ = 2.0 м/с, v_y = 1.0 м/с. Q-ийн хурдыг ол.',
               'HL: Ball P (0.40 kg) moves along x at 3.0 m s⁻¹ and hits ball Q (0.20 kg) at rest. Afterwards P has components vₓ = 2.0 m s⁻¹, v_y = 1.0 m s⁻¹. Find Q\'s velocity.'), [
            T('x: 0.40 × 3.0 = 0.40 × 2.0 + 0.20vₓ → vₓ = 2.0 м/с', 'x: 0.40 × 3.0 = 0.40 × 2.0 + 0.20vₓ → vₓ = 2.0 m s⁻¹'),
            T('y: 0 = 0.40 × 1.0 + 0.20v_y → v_y = −2.0 м/с', 'y: 0 = 0.40 × 1.0 + 0.20v_y → v_y = −2.0 m s⁻¹'),
            T('v = √(2.0² + 2.0²) ≈ 2.8 м/с, x тэнхлэгээс доош 45°', 'v = √(2.0² + 2.0²) ≈ 2.8 m s⁻¹ at 45° below the x-axis')
          ])
        ]
      },
      {
        id: 'circular',
        t: T('Тойргоор хөдлөх хөдөлгөөн', 'Motion in a circle'),
        blocks: [
          D(T('Үе T', 'Period T'), 'Бие тойргийг нэг бүтэн тойрох хугацаа.', 'The time for one complete revolution.'),
          D(T('Өнцөг шилжилт θ', 'Angular displacement θ'), 'Бие эргэлдэх төвөөс харахад эргэсэн өнцөг. Радианаар хэмжинэ; нэг бүтэн тойрог 2π рад.', 'The angle turned through, measured in radians; a full circle is 2π rad.'),
          D(T('Өнцөг хурд ω', 'Angular velocity ω'), 'Нэгж хугацаанд эргэх өнцөг: ω = Δθ/Δt = 2π/T. Нэгж рад/с.', 'The angle turned per unit time: ω = Δθ/Δt = 2π/T, in rad s⁻¹.'),
          E(
            [T('Шугаман хурд', 'Linear speed'), 'v = ωr'],
            [T('Төв рүү тэмүүлэх хурдац', 'Centripetal acceleration'), 'a = v²/r = ω²r = 4π²r / T²'],
            [T('Төв рүү тэмүүлэх хүч', 'Centripetal force'), 'F = mv²/r = mω²r']
          ),
          P('Тогтмол хурдны хэмжээтэй тойрог хөдөлгөөнд хурдны чиглэл байнга өөрчлөгддөг тул хурд өөрчлөгдөж, бие хурдацтай байна. N1 ёсоор үүнд хүч хэрэгтэй: энэ хүч тойргийн төв рүү чиглэнэ.',
            'In circular motion at constant speed the direction keeps changing, so the velocity changes and the body accelerates. By N1 this needs a force, directed towards the centre of the circle.'),
          TIP('Төв рүү тэмүүлэх хүч нь шинэ төрлийн хүч биш: төв рүү чиглэсэн бүх хүчний (таталт, үрэлт, жин, нормаль хүчний бүрэлдэхүүн …) тэнцүү үйлчлэгч юм. «Төвөөс зугтах хүч» гэсэн нэр томьёог шалгалтад бүү ашигла: энэ нь зөвхөн эргэлдэх тооллын системд гарч ирдэг.',
            'Centripetal force is not a new kind of force: it is the resultant of all forces towards the centre (tension, friction, weight, a component of the normal force …). Do not use "centrifugal force" in exams; it only appears in a rotating frame.'),
          L(
            T('Хэвтээ дугуй зам: дугуй ба замын үрэлт төв рүү тэмүүлэх хүчийг өгнө. Хүрэлцэхгүй бол машин шулуун явах гэж гулсана (N1).', 'Flat bend: friction between tyres and road provides the centripetal force. If it is not enough, the car skids and tries to go straight (N1).'),
            T('Налуу (banked) зам ба онгоцны эргэлт: нормаль (эсвэл өргөх) хүчний хэвтээ бүрэлдэхүүн төв рүү тэмүүлэх хүч болно.', 'Banked track and banking aircraft: the horizontal component of the normal (or lift) force provides the centripetal force.'),
            T('Босоо тойрог: дээд цэгт T + mg = mv²/r, доод цэгт T − mg = mv²/r. Дээд цэгт v < √(gr) бол бие тойргоо гүйцээж чадахгүй.', 'Vertical circle: at the top T + mg = mv²/r, at the bottom T − mg = mv²/r. If v < √(gr) at the top, the body cannot complete the circle.')
          ),
          P('Тойрог хөдөлгөөн бусад сэдэвт ч гарна: гариг ба хиймэл дагуулын тойрог зам (D.1), устөрөгчийн атомын Борын загвар (E.1), соронзон оронд хөдлөх цэнэг (D.3).',
            'Circular motion appears elsewhere: orbits of planets and satellites (D.1), the Bohr model of hydrogen (E.1) and charges moving in magnetic fields (D.3).'),
          EX(T('Сансрын нисгэгчийг 20 м радиустай хэвтээ тойргоор эргүүлж, 4.5g-тэй тэнцэх төв рүү тэмүүлэх хүч үйлчлүүлэв. Шугаман хурдыг ол.',
               'An astronaut is spun in a horizontal circle of radius 20 m so the centripetal force is 4.5 times their weight. Find the linear speed.'), [
            T('mv²/r = 4.5mg → v = √(4.5gr)', 'mv²/r = 4.5mg → v = √(4.5gr)'),
            T('v = √(4.5 × 9.8 × 20) ≈ 30 м/с', 'v = √(4.5 × 9.8 × 20) ≈ 30 m s⁻¹')
          ])
        ]
      }
    ]
  };
})(window.TH);
