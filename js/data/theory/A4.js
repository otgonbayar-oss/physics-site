/* A.4 Rigid body mechanics (HL) – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['A.4'] = {
    t: T('Хатуу биеийн механик', 'Rigid body mechanics'),
    hl: true,
    intro: T(
      'A.1–A.3-т биеийг цэг гэж үзсэн бол энд хэмжээ, хэлбэртэй хатуу биеийн эргэх хөдөлгөөнийг судална. Эргэх хөдөлгөөний бараг бүх хэмжигдэхүүн шугаман хөдөлгөөнд яг тохирох хостой тул тэдгээрийн холбоосыг сайн ойлгох нь гол түлхүүр.',
      'A.1–A.3 treated objects as points; here we study the rotation of rigid bodies that have size and shape. Almost every rotational quantity has a direct linear partner, so learning the links between them is the key.'
    ),
    know: [
      T('өнцөг шилжилт, өнцөг хурд, өнцөг хурдац; тогтмол өнцөг хурдацтай үеийн тэгшитгэлүүд', 'angular displacement, velocity and acceleration; the equations for constant angular acceleration'),
      T('инерцийн момент, хүчний момент, эргэх тэнцвэр, импульсийн момент, импульсийн моментын импульс', 'moment of inertia, torque, rotational equilibrium, angular momentum and angular impulse'),
      T('импульсийн момент хадгалагдана; Ньютоны 2-р хуулийн эргэх хэлбэр', 'angular momentum is conserved; the rotational form of Newton\'s second law'),
      T('өнхрөх ба гулсах хөдөлгөөний ялгаа', 'the difference between rolling and slipping')
    ],
    skills: [
      T('нэг хүчний моментыг тооцох', 'calculate the torque of a single force'),
      T('θ–t, ω–t, τ–t графикийг тайлбарлах', 'interpret θ–t, ω–t and τ–t graphs'),
      T('τ = Iα-тай, эргэх ба/эсвэл шилжих тэнцвэртэй бодлого бодох', 'solve problems with τ = Iα and with rotational and/or translational equilibrium'),
      T('эргэх хэмжигдэхүүнийг шугаман хэмжигдэхүүний аналогиор ашиглах', 'use rotational quantities as analogues of linear ones')
    ],
    sections: [
      {
        id: 'angular',
        t: T('Өнцөг хурд ба өнцөг хурдац', 'Angular velocity and acceleration'),
        blocks: [
          P('Тэнхлэгийг тойрон эргэх бие Δt хугацаанд Δθ өнцгөөр эргэвэл өнцөг хурд нь ω = Δθ/Δt. Өнцөг хурд ω₁-ээс ω₂ болж өөрчлөгдвөл өнцөг хурдац α = (ω₂ − ω₁)/Δt. Мөн ω = 2π/T = 2πf.',
            'If a body turns through Δθ in time Δt, its angular velocity is ω = Δθ/Δt. If ω changes from ω₁ to ω₂, the angular acceleration is α = (ω₂ − ω₁)/Δt. Also ω = 2π/T = 2πf.'),
          TB([T('Шугаман', 'Linear'), T('Эргэх', 'Rotational')], [
            ['v = u + at', 'ω_f = ω_i + αt'],
            ['v² = u² + 2as', 'ω_f² = ω_i² + 2αΔθ'],
            ['s = ut + ½at²', 'Δθ = ω_i t + ½αt²'],
            ['s = (u + v)t / 2', 'Δθ = (ω_i + ω_f)t / 2']
          ]),
          P('Нэгж: өнцөг хурд рад/с, өнцөг хурдац рад/с². Эргэлтийг радиан руу хөрвүүлэхдээ 1 эргэлт = 2π рад гэдгийг ашиглана. Тэнхлэгээс r зайд орших цэгийн шугаман хурд v = ωr, тангенциал хурдац a = αr.',
            'Units: angular velocity rad s⁻¹, angular acceleration rad s⁻². Convert revolutions with 1 rev = 2π rad. A point at distance r from the axis has linear speed v = ωr and tangential acceleration a = αr.'),
          P('Графикийн утга нь шугаман хөдөлгөөнийхтэй адил: θ–t-ийн налуу = ω, ω–t-ийн налуу = α, ω–t-ийн доорх талбай = Δθ.',
            'Graphs work as in linear motion: the gradient of θ–t is ω, the gradient of ω–t is α, and the area under ω–t is Δθ.'),
          EX(T('Лабораторийн центрифуг тайван байдлаас 4.0 с-д 1000 рад/с хүрэв. Өнцөг хурдац ба хийсэн эргэлтийн тоог ол.',
               'A centrifuge reaches 1000 rad s⁻¹ from rest in 4.0 s. Find its angular acceleration and the number of revolutions made.'), [
            T('α = 1000 / 4.0 = 250 рад/с²', 'α = 1000 / 4.0 = 250 rad s⁻²'),
            T('Δθ = (0 + 1000) × 4.0 / 2 = 2000 рад', 'Δθ = (0 + 1000) × 4.0 / 2 = 2000 rad'),
            T('Эргэлт = 2000 / 2π ≈ 320', 'Revolutions = 2000 / 2π ≈ 320')
          ])
        ]
      },
      {
        id: 'inertia',
        t: T('Инерцийн момент', 'Moment of inertia'),
        blocks: [
          D(T('Инерцийн момент I', 'Moment of inertia I'),
            'Биеийн эргэх хөдөлгөөний өөрчлөлтийг эсэргүүцэх чанар; шугаман хөдөлгөөний массын аналог. Цэгэн массуудын системд I = Σmr², энд r нь масс бүрээс эргэх тэнхлэг хүртэлх зай. Нэгж кг·м².',
            'A body\'s resistance to changes in its rotation – the rotational analogue of mass. For point masses I = Σmr², where r is each mass\'s distance from the axis. Unit: kg m².'),
          P('I нь зөвхөн массаас бус, масс тэнхлэгээс хэр хол тархсанаас хамаарна. Нэг биеийн I-г өөр тэнхлэгийн хувьд тооцвол өөр утгатай гарна.',
            'I depends not only on the mass but on how far the mass is spread from the axis, so the same body has different I about different axes.'),
          TIP('Цилиндр, бөмбөлөг зэрэг тасралтгүй биеийн I-ийн томьёог гаргах шаардлагагүй; томьёог нь өгнө. Харин түүнийг хэрэглэж тоон утга олох, эсвэл цэгэн массуудын I-г тооцохыг шаардана.',
            'You will not derive I for continuous shapes such as cylinders; the formula is given. You may have to use it, or calculate I for a set of point masses.'),
          EX(T('m масстай дөрвөн цэгэн масс L талтай квадратын оройд байрлана. Квадратын хавтгайд перпендикуляр, (a) төвийг дайрсан, (b) нэг массыг дайрсан тэнхлэгийн хувьд I-г ол.',
               'Four point masses m sit at the corners of a square of side L. Find I about an axis perpendicular to the square through (a) its centre, (b) one of the masses.'), [
            T('(a) Масс бүр төвөөс L/√2 зайд: I = 4m(L/√2)² = 2mL²', '(a) Each mass is L/√2 from the centre: I = 4m(L/√2)² = 2mL²'),
            T('(b) Зайнууд 0, L, L, √2L: I = 0 + mL² + mL² + 2mL² = 4mL²', '(b) Distances 0, L, L, √2L: I = 0 + mL² + mL² + 2mL² = 4mL²')
          ])
        ]
      },
      {
        id: 'torque',
        t: T('Хүчний момент ба эргэх тэнцвэр', 'Torque and rotational equilibrium'),
        blocks: [
          D(T('Хүчний момент τ', 'Torque τ'),
            'Хүчний эргүүлэх үйлчлэл; шугаман хүчний эргэх аналог. Эргэх тэнхлэгээс r зайд F хүч үйлчилж, хүч ба тэнхлэгийг хүчний үйлчлэх цэгтэй холбосон шулууны хооронд θ өнцөг байвал τ = Fr sin θ. Нэгж Н·м.',
            'The turning effect of a force – the rotational analogue of force. A force F applied at distance r from the axis, at angle θ to the line joining the axis to that point, gives τ = Fr sin θ. Unit: N m.'),
          E(
            [T('Хүчний момент', 'Torque'), 'τ = Fr sin θ'],
            [T('Ньютоны 2-р хууль (эргэх)', 'Newton\'s second law (rotation)'), 'τ = Iα']
          ),
          L(
            T('N1 (эргэх): гаднаас момент үйлчлэхгүй бол бие тогтмол өнцөг хурдтайгаар эргэлтээ үргэлжлүүлнэ.', 'N1 (rotation): a body keeps rotating at constant angular velocity unless an external torque acts.'),
            T('N2 (эргэх): τ = Iα (I тогтмол үед).', 'N2 (rotation): τ = Iα (for constant I).'),
            T('N3 (эргэх): хоёр биеийн хооронд үйлчлэх үйлчлэл ба эсрэг үйлчлэлийн моментууд тэнцүү, эсрэг.', 'N3 (rotation): the action and reaction torques between two bodies are equal and opposite.')
          ),
          D(T('Тэнцвэр', 'Equilibrium'),
            'Хатуу бие бүрэн тэнцвэртэй байхын тулд (1) үйлчлэх хүчний нийлбэр тэг (шилжих тэнцвэр), (2) дурын цэгийн хувьд моментын нийлбэр тэг (эргэх тэнцвэр) байх ёстой.',
            'A rigid body is in full equilibrium when (1) the resultant force is zero (translational equilibrium) and (2) the resultant torque about any point is zero (rotational equilibrium).'),
          P('Хос хүч (couple): хэмжээгээр тэнцүү, эсрэг чиглэлтэй, нэг шулуун дээр оршдоггүй хоёр хүч. Тэнцүү үйлчлэгч хүч нь тэг боловч момент үүсгэж эргүүлдэг.',
            'A couple is two equal, opposite forces that do not act along the same line. The resultant force is zero but there is a torque, so the body turns.'),
          TIP('Момент тооцохдоо тэнхлэгээ тодорхой сонго: үл мэдэгдэх хүч үйлчилж буй цэгийг тэнхлэг болговол тэр хүч тэгшитгэлээс алга болно. Тооны машин радиан эсвэл градусын аль горимд байгааг шалга.',
            'Choose your pivot carefully: taking moments about the point where an unknown force acts removes it from the equation. Check your calculator is in the right mode (degrees or radians).')
        ]
      },
      {
        id: 'angmom',
        t: T('Импульсийн момент ба түүний хадгалалт', 'Angular momentum and its conservation'),
        blocks: [
          E(
            [T('Импульсийн момент', 'Angular momentum'), 'L = Iω'],
            [T('Импульсийн моментын импульс', 'Angular impulse'), 'ΔL = τΔt = Δ(Iω)']
          ),
          P('Импульсийн моментын нэгж кг·м²·с⁻¹. Момент–хугацааны графикийн доорх талбай нь импульсийн моментын өөрчлөлттэй тэнцүү.',
            'Angular momentum is measured in kg m² s⁻¹. The area under a torque–time graph equals the change in angular momentum.'),
          D(T('Импульсийн момент хадгалагдах хууль', 'Conservation of angular momentum'),
            'Системд гаднаас момент үйлчлэхгүй бол түүний нийт импульсийн момент тогтмол байна.',
            'The total angular momentum of a system stays constant unless an external torque acts on it.'),
          P('Тэшүүрчин гараа биедээ ойртуулахад инерцийн момент нь багасаж, L = Iω тогтмол байхын тулд эргэлт хурдасна. Гарын хөдөлгөөн зөвхөн дотоод момент үүсгэдэг тул гаднын момент байхгүй. Нэмэгдсэн кинетик энергийг тэшүүрчин өөрөө (булчингаараа) хийсэн ажлаас авна.',
            'A skater who pulls in their arms reduces their moment of inertia, so the spin speeds up to keep L = Iω constant. Moving the arms produces only internal torques, so no external torque acts. The extra kinetic energy comes from work done by the skater\'s muscles.'),
          EX(T('Хиймэл дагуул 16 рад/с хурдтай эргэж буй датчиктай маш бага хурдтай ойртож холбогдов. Датчикийн I = 1.44 × 10⁴ кг·м², дагуулын I = 4.80 × 10³ кг·м² (дагуул эхэндээ эргээгүй). Холбогдсоны дараах өнцөг хурдыг ол.',
               'A non-rotating satellite docks slowly with a probe spinning at 16 rad s⁻¹. I(probe) = 1.44 × 10⁴ kg m², I(satellite) = 4.80 × 10³ kg m². Find the final angular speed.'), [
            T('Гаднын момент байхгүй → I₁ω₁ = (I₁ + I₂)ω', 'No external torque → I₁ω₁ = (I₁ + I₂)ω'),
            T('1.44 × 10⁴ × 16 = (1.44 × 10⁴ + 4.80 × 10³)ω', '1.44 × 10⁴ × 16 = (1.44 × 10⁴ + 4.80 × 10³)ω'),
            T('ω = 230 400 / 19 200 = 12 рад/с', 'ω = 230 400 / 19 200 = 12 rad s⁻¹')
          ])
        ]
      },
      {
        id: 'rotke',
        t: T('Эргэх кинетик энерги, өнхрөх ба гулсах', 'Rotational kinetic energy, rolling and slipping'),
        blocks: [
          E(
            [T('Эргэх кинетик энерги', 'Rotational kinetic energy'), 'E_k = ½Iω²'],
            [T('Өнхрөх нөхцөл (гулсахгүй)', 'Rolling without slipping'), 'v = ωr'],
            [T('Өнхрөх биеийн нийт E_k', 'Total E_k of a rolling body'), 'E_k = ½mv² + ½Iω²']
          ),
          P('Эргэх кинетик энергийн нэгж нь жоуль. Шугаман хөдөлгөөний нэгэн адил энергийн өөрчлөлт уян, уян бус эсвэл гаднаас энерги нэмэгдэх байдлаар явагдаж болно.',
            'Rotational kinetic energy is measured in joules. As with linear motion, changes can be elastic, inelastic or have energy added from outside.'),
          D(T('Өнхрөх ба гулсах', 'Rolling and slipping'),
            'Бие гулсалгүй өнхрөхөд гадаргуутай шүргэлцэж буй цэг агшин зуур тайван байх ба төвийн хурд v = ωr. v ≠ ωr бол бие гулсаж (тэгээд үрэлтээр энерги алдаж) байна.',
            'When a body rolls without slipping, the point in contact with the surface is momentarily at rest and the centre moves at v = ωr. If v ≠ ωr the body is slipping (and loses energy to friction).'),
          P('h өндөр налуугаар гулсалгүй өнхрөх биеийн хувьд mgh = ½mv² + ½Iω² = ½(I/r² + m)v². Потенциал энергийн нэг хэсэг эргэлтэд зарцуулагдах тул I их байх тусам налуугийн доод цэгт шугаман хурд бага байна.',
            'For a body rolling without slipping down a height h: mgh = ½mv² + ½Iω² = ½(I/r² + m)v². Part of the energy goes into rotation, so the larger I is, the slower the body at the bottom.'),
          EX(T('R радиустай, M масстай бөмбөлөг (I = ⅖MR²) h өндөр налуугаар тайван байдлаас гулсалгүй өнхөрнө. Доод цэг дэх хурд ба шилжих E_k / нийт E_k харьцааг ол.',
               'A solid sphere (I = ⅖MR²) rolls from rest without slipping down a height h. Find its speed at the bottom and the ratio translational E_k / total E_k.'), [
            T('Mgh = ½Mv² + ½(⅖MR²)(v/R)² = (7/10)Mv²', 'Mgh = ½Mv² + ½(⅖MR²)(v/R)² = (7/10)Mv²'),
            T('v = √(10gh / 7)', 'v = √(10gh / 7)'),
            T('Харьцаа = ½Mv² / Mgh = 5/7', 'Ratio = ½Mv² / Mgh = 5/7')
          ]),
          EX(T('I = 250 кг·м² маховик тайван байдлаас 8.0 с-д 90 эргэлт/мин хүрэв. Өнцөг хурдац, дундаж момент, эцсийн эргэх кинетик энергийг ол.',
               'A flywheel (I = 250 kg m²) reaches 90 rev min⁻¹ from rest in 8.0 s. Find α, the average torque and the final rotational kinetic energy.'), [
            T('ω = 90 × 2π / 60 = 9.42 рад/с; α = 9.42 / 8.0 ≈ 1.2 рад/с²', 'ω = 90 × 2π / 60 = 9.42 rad s⁻¹; α = 9.42 / 8.0 ≈ 1.2 rad s⁻²'),
            T('τ = Iα = 250 × 1.18 ≈ 290 Н·м', 'τ = Iα = 250 × 1.18 ≈ 290 N m'),
            T('E_k = ½ × 250 × 9.42² ≈ 1.1 × 10⁴ Ж', 'E_k = ½ × 250 × 9.42² ≈ 1.1 × 10⁴ J')
          ])
        ]
      },
      {
        id: 'analogy',
        t: T('Шугаман ба эргэх хөдөлгөөний аналоги', 'Linear–rotational analogies'),
        blocks: [
          TB([T('Шугаман', 'Linear'), T('Эргэх', 'Rotational')], [
            [T('шилжилт s', 'displacement s'), T('өнцөг шилжилт θ', 'angular displacement θ')],
            [T('хурд v', 'velocity v'), T('өнцөг хурд ω', 'angular velocity ω')],
            [T('хурдац a', 'acceleration a'), T('өнцөг хурдац α', 'angular acceleration α')],
            [T('масс m', 'mass m'), T('инерцийн момент I', 'moment of inertia I')],
            [T('хүч F = ma', 'force F = ma'), T('хүчний момент τ = Iα', 'torque τ = Iα')],
            [T('импульс p = mv', 'momentum p = mv'), T('импульсийн момент L = Iω', 'angular momentum L = Iω')],
            [T('хүчний импульс FΔt', 'impulse FΔt'), T('моментын импульс τΔt', 'angular impulse τΔt')],
            [T('кинетик энерги ½mv²', 'kinetic energy ½mv²'), T('эргэх кинетик энерги ½Iω²', 'rotational kinetic energy ½Iω²')]
          ]),
          TIP('IB-д эргэх хэмжигдэхүүнийг вектор гэж авч үзэх шаардлагагүй; тэдгээрийг скаляр байдлаар, харин эргэлтийн чиглэлийг (цагийн зүүний дагуу эсвэл эсрэг) тодорхой зааж ашиглана.',
            'In IB you do not treat rotational quantities as vectors; use them as scalars, but state the sense of rotation (clockwise or anticlockwise).')
        ]
      }
    ]
  };
})(window.TH);
