/* B.3 Gas laws – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['B.3'] = {
    t: T('Хийн хуулиуд', 'Gas laws'),
    intro: T(
      'Хийн төлвийг даралт, эзэлхүүн, температур гэсэн гурван хэмжигдэхүүнээр тодорхойлно. Туршлагаас гарсан хийн хуулиуд (макро түвшин) ба бөөмсийн хөдөлгөөнд суурилсан кинетик загвар (микро түвшин) хоёр бие биеэ баталдаг.',
      'The state of a gas is described by pressure, volume and temperature. The experimental gas laws (the macroscopic view) and the kinetic model based on particle motion (the microscopic view) support each other.'
    ),
    know: [
      T('даралт, моль, молийн масс, Авогадрогийн тогтмол', 'pressure, the mole, molar mass and the Avogadro constant'),
      T('идеал хий; тогтмол эзэлхүүн, даралт, температурт хийн хуулиуд', 'what an ideal gas is; the gas laws at constant volume, pressure and temperature'),
      T('идеал хийн төлвийн тэгшитгэл', 'the ideal gas equation of state'),
      T('идеал ба бодит хийн ялгаа, бодит хийг идеал гэж үзэх нөхцөл', 'the differences between ideal and real gases, and when a real gas behaves ideally')
    ],
    skills: [
      T('P–V, P–T, V–T графикийг зурах, тайлбарлах', 'sketch and interpret P–V, P–T and V–T graphs'),
      T('PV/T = тогтмол ба PV = Nk_BT = nRT-ээр бодлого бодох', 'solve problems with PV/T = constant and PV = Nk_BT = nRT'),
      T('кинетик загварын таамаглалыг санах; даралтыг импульсийн өөрчлөлтөөр тайлбарлах', 'recall the kinetic model assumptions; relate pressure to momentum change at the walls')
    ],
    sections: [
      {
        id: 'pressure',
        t: T('Даралт ба моль', 'Pressure and the mole'),
        blocks: [
          D(T('Даралт', 'Pressure'),
            'Гадаргуутай перпендикуляр үйлчлэх хүчийг талбайд харьцуулсан харьцаа: P = F/A. Нэгж нь паскаль (1 Pa = 1 N m⁻² = 1 kg m⁻¹ s⁻²).',
            'The force acting at right angles to a surface per unit area: P = F/A. Unit: the pascal (1 Pa = 1 N m⁻² = 1 kg m⁻¹ s⁻²).'),
          E(
            [T('Даралт', 'Pressure'), 'P = F / A'],
            [T('Шингэний гүн дэх даралт', 'Pressure at depth in a liquid'), 'P = ρgh'],
            [T('Молийн тоо', 'Number of moles'), 'n = N / N_A'],
            [T('Авогадрогийн тогтмол', 'Avogadro constant'), 'N_A = 6.02 × 10²³ mol⁻¹']
          ),
          D(T('Моль', 'Mole'),
            'Бодисын хэмжээний SI нэгж. 1 моль нь яг 6.022 140 76 × 10²³ элементар бүтэц (атом, молекул, ион …) агуулна (2019 оноос хойшх тодорхойлолт).',
            'The SI unit of amount of substance. One mole contains exactly 6.022 140 76 × 10²³ elementary entities (atoms, molecules, ions …) – the definition used since 2019.'),
          D(T('Молийн масс', 'Molar mass'),
            'Бодисын 1 молийн масс. Граммаар илэрхийлбэл ойролцоогоор атомын массын тоотой тэнцүү (жишээ нь ¹²C: 12 g mol⁻¹).',
            'The mass of one mole of a substance. In grams it is roughly the mass number (for example ¹²C: 12 g mol⁻¹).')
        ]
      },
      {
        id: 'laws',
        t: T('Хийн хуулиуд', 'The gas laws'),
        blocks: [
          P('Тогтмол хэмжээний хийн хувьд 18-р зуунд туршлагаар (эмпирик) олсон гурван хууль байдаг. Бүгдэд нь температурыг кельвинээр авна.',
            'For a fixed amount of gas there are three laws found by experiment (empirically) in the 18th century. In all of them the temperature is in kelvin.'),
          E(
            [T('Бойлийн хууль (T тогтмол)', 'Boyle\'s law (constant T)'), T('PV = тогтмол', 'PV = constant')],
            [T('Шарлийн хууль (P тогтмол)', 'Charles\'s law (constant P)'), T('V / T = тогтмол', 'V / T = constant')],
            [T('Даралтын хууль (V тогтмол)', 'Pressure law (constant V)'), T('P / T = тогтмол', 'P / T = constant')],
            [T('Нэгдсэн хийн хууль', 'Combined gas law'), 'P₁V₁ / T₁ = P₂V₂ / T₂']
          ),
          F('gaslaws', T('Хийн хуулиудын график: P–V изотерм, V–T ба P–T шугам 0 K руу чиглэнэ', 'Gas-law graphs: P–V isotherms; V–T and P–T lines point back to 0 K')),
          P('V–T ба P–T графикийг Цельсээр зурвал шулуун −273 °C-д тэнхлэгтэй огтлолцоно: энэ бол үнэмлэхүй тэг. P–V графикийн муруйнууд (изотерм) температур өндөр байх тусам эх цэгээс хол байрлана.',
            'If V–T and P–T are plotted in °C, the straight lines meet the axis at −273 °C – absolute zero. On a P–V graph the curves (isotherms) lie further from the origin at higher temperatures.')
        ]
      },
      {
        id: 'ideal',
        t: T('Идеал хийн тэгшитгэл', 'The ideal gas equation'),
        blocks: [
          E(
            [T('Молиор', 'In moles'), 'PV = nRT'],
            [T('Бөөмсийн тоогоор', 'In particles'), 'PV = Nk_BT'],
            [T('Хийн тогтмол', 'Gas constant'), 'R = 8.31 J K⁻¹ mol⁻¹'],
            [T('Холбоо', 'Link'), 'R = N_A k_B']
          ),
          D(T('Идеал хий', 'Ideal gas'),
            'Бүх нөхцөлд PV = nRT тэгшитгэлийг яг биелүүлдэг онолын загвар хий.',
            'A model gas that obeys PV = nRT exactly under all conditions.'),
          P('Бодит хий бага даралт, бага нягт, дунд зэргийн (хэт нам биш) температурт л идеал хийтэй ойр ажилладаг. Шалгалтад өөрөөр заагаагүй бол хийг идеал гэж үз.',
            'Real gases behave nearly ideally only at low pressure, low density and moderate (not very low) temperature. In exams treat gases as ideal unless told otherwise.'),
          EX(T('1.2 × 10⁻³ m³ саванд 300 K температуртай, 1.0 × 10⁵ Pa даралттай идеал хий байна. Молийн тоо ба бөөмсийн тоог ол. Температурыг 450 K болгоход (V тогтмол) даралт хэд болох вэ?',
               'A 1.2 × 10⁻³ m³ container holds an ideal gas at 300 K and 1.0 × 10⁵ Pa. Find the number of moles and of particles. What is the pressure at 450 K (constant V)?'), [
            T('n = PV / RT = (1.0 × 10⁵ × 1.2 × 10⁻³) / (8.31 × 300) ≈ 0.048 mol', 'n = PV / RT = (1.0 × 10⁵ × 1.2 × 10⁻³) / (8.31 × 300) ≈ 0.048 mol'),
            T('N = nN_A ≈ 0.048 × 6.02 × 10²³ ≈ 2.9 × 10²² бөөм', 'N = nN_A ≈ 0.048 × 6.02 × 10²³ ≈ 2.9 × 10²² particles'),
            T('P₂ = P₁ × T₂/T₁ = 1.0 × 10⁵ × 450/300 = 1.5 × 10⁵ Pa', 'P₂ = P₁ × T₂/T₁ = 1.0 × 10⁵ × 450/300 = 1.5 × 10⁵ Pa')
          ])
        ]
      },
      {
        id: 'kinetic',
        t: T('Хийн кинетик загвар', 'The kinetic model of a gas'),
        blocks: [
          P('Хийн хуулиуд туршлагаас гарсан бол кинетик загвар нь онолын таамаглалаас эхэлдэг. Хоёр хандлага ижил үр дүнд хүрдэг нь хийн талаарх бидний ойлголтыг баталдаг. Энэ загвар A сэдвийн механикт (импульс, Ньютоны хууль) тулгуурладаг.',
            'The gas laws come from experiment; the kinetic model starts from theoretical assumptions. That both give the same results confirms our picture of gases. The model is built on Theme A mechanics (momentum and Newton\'s laws).'),
          L(
            T('Хий маш олон адилхан бөөмсөөс тогтоно.', 'A gas contains a very large number of identical particles.'),
            T('Бөөмс эмх замбараагүй, тасралтгүй хөдөлнө.', 'The particles move randomly and continuously.'),
            T('Бөөмсийн эзэлхүүн савныхаас хавьгүй бага (цэгэн бөөм).', 'The volume of the particles is negligible compared with the container (point particles).'),
            T('Мөргөлдөөнөөс бусад үед бөөмсийн хооронд хүч үйлчлэхгүй.', 'There are no forces between particles except during collisions.'),
            T('Бөөм хоорондын болон хананы мөргөлдөөн уян, мөргөлдөөний хугацаа маш богино.', 'Collisions with each other and with the walls are elastic and last a very short time.'),
            T('Бөөмс мөргөлдөөний хооронд жигд шулуун хөдөлнө.', 'Between collisions the particles move in straight lines at constant speed.')
          ),
          P('Даралтын гарал: m масстай бөөм u хурдтай хананд перпендикуляр мөргөлдөж буцахад импульс нь 2mu-гаар өөрчлөгдөнө. Хананд нэгж хугацаанд олон бөөм мөргөлдөхөд F = Δp/Δt хүч, тиймээс P = F/A даралт үүснэ. Бүх бөөмс, бүх чиглэлээр дундажлавал:',
            'Where pressure comes from: a particle of mass m hitting a wall at right angles with speed u and bouncing back changes its momentum by 2mu. Many such collisions per second give a force F = Δp/Δt on the wall, and so a pressure P = F/A. Averaging over all particles and directions gives:'),
          E(
            [T('Кинетик загварын даралт', 'Pressure from the kinetic model'), 'P = ⅓ρ⟨c²⟩'],
            [T('Бөөмсийн дундаж кинетик энерги', 'Mean kinetic energy of a particle'), '½m⟨c²⟩ = (3/2)k_BT'],
            [T('Идеал хийн дотоод энерги', 'Internal energy of an ideal gas'), 'U = (3/2)Nk_BT = (3/2)nRT']
          ),
          P('⟨c²⟩ нь бөөмсийн хурдны квадратын дундаж, √⟨c²⟩ нь дундаж квадрат хурд (rms). P = ⅓ρ⟨c²⟩-г PV = Nk_BT-тэй харьцуулбал температур нь бөөмсийн дундаж кинетик энергитэй шууд пропорциональ гэдэг гарна.',
            '⟨c²⟩ is the mean of the squared particle speeds, and √⟨c²⟩ is the root-mean-square (rms) speed. Comparing P = ⅓ρ⟨c²⟩ with PV = Nk_BT shows that temperature is proportional to the mean kinetic energy of the particles.'),
          D(T('Бодит хий идеалаас зөрөх шалтгаан', 'Why real gases are not ideal'),
            'Өндөр даралт, нягтад бөөмс ихэнх хугацаандаа бие биедээ ойрхон байж, тэдгээрийн эзэлхүүн ба хоорондын хүч мэдэгдэхүйц болно. Үнэмлэхүй тэгийн ойролцоо хий шингэрнэ. Энэ үед загварын таамаглалууд зөрчигдөнө.',
            'At high pressure or density the particles are close together much of the time, so their volume and the forces between them matter. Near absolute zero the gas liquefies. The model\'s assumptions then fail.'),
          TIP('«Харуул» (show that) асуултад алхам бүрийг, эцсийн үр дүнг ч оруулан тодорхой бич. Кинетик загварын гарлыг бүхэлд нь асуухгүй байж болох ч алхам бүр хаанаас гарсныг тайлбарлаж чаддаг бай.',
            'In "show that" questions, make every step clear, including the final result. You may not be asked for the whole derivation, but be able to explain where each step comes from.')
        ]
      }
    ]
  };
})(window.TH);
