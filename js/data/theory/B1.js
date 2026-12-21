/* B.1 Thermal energy transfers – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['B.1'] = {
    t: T('Дулааны энергийн шилжилт', 'Thermal energy transfers'),
    intro: T(
      'Бодис атом, молекулуудаас тогтдог бөгөөд тэдгээрийн хөдөлгөөн, харилцан үйлчлэлээр температур, дотоод энерги, фазын шилжилтийг тайлбарлана. Мөн дулаан дамжуулалт, конвекц, цацраг гэсэн дулаан шилжих гурван арга, хар биеийн цацрагийн хуулиудыг судална.',
      'Matter is made of atoms and molecules, and their motion and interactions explain temperature, internal energy and changes of phase. The unit also covers the three ways thermal energy moves – conduction, convection and radiation – and the laws of black-body radiation.'
    ),
    know: [
      T('хатуу, шингэн, хийн молекулын онол; фазын шилжилт; нягт ρ = m/V', 'the molecular theory of solids, liquids and gases; phase changes; density ρ = m/V'),
      T('температурын шкал, үнэмлэхүй температур, дотоод энерги', 'temperature scales, absolute temperature and internal energy'),
      T('хувийн дулаан багтаамж ба хувийн далд дулаан', 'specific heat capacity and specific latent heat'),
      T('дулаан дамжуулалт, конвекц, цацраг; хар биеийн цацраг, гэрэлтэлт, харагдах тод байдал', 'conduction, convection and radiation; black-body radiation, luminosity and apparent brightness')
    ],
    skills: [
      T('Цельс ба Кельвины шкалыг хооронд нь хөрвүүлэх', 'convert between the Celsius and Kelvin scales'),
      T('температур–хугацаа (энерги) графикийг зурах, тайлбарлах', 'sketch and interpret temperature–time (energy) graphs'),
      T('дулаан дамжуулалтын коэффициентоор бодлого бодох', 'solve conduction problems with thermal conductivity'),
      T('Виний шилжилтийн хууль ба Стефан–Больцманы хуулиар бодлого бодох', 'solve problems with Wien\'s displacement law and the Stefan–Boltzmann law')
    ],
    sections: [
      {
        id: 'states',
        t: T('Бодисын төлөв ба фазын шилжилт', 'States of matter and phase changes'),
        blocks: [
          P('Бүх бодис атом, молекулуудаас тогтоно. Тэдгээрийг хэмжээ, хэлбэргүй цэгэн «бөөм» гэж загварчилна. Төлвүүдийн ялгаа нь бөөмсийн хоорондын холбоосын шинж чанараас үүдэлтэй. (Дөрөв дэх төлөв болох плазм нь маш өндөр температурт л оршдог бөгөөд IB хөтөлбөрт ордоггүй.)',
            'All matter is made of atoms and molecules, modelled as point-like "particles". The states differ because of the bonding between the particles. (The fourth state, plasma, only exists at very high temperatures and is not in the IB course.)'),
          L(
            T('Хатуу: бөөмс тогтсон байрлалын орчим хэлбэлзэнэ, хүчтэй холбоостой; тодорхой хэлбэр, эзэлхүүнтэй.', 'Solid: particles vibrate about fixed positions with strong bonds; fixed shape and volume.'),
            T('Шингэн: бөөмс ойрхон боловч бие биеэ тойрон хөдөлж чадна; эзэлхүүн тогтмол, хэлбэр савныхаа хэлбэрийг авна.', 'Liquid: particles are close but can move past each other; fixed volume, takes the shape of its container.'),
            T('Хий: бөөмс бие биеэсээ хол, бараг харилцан үйлчлэлгүй, чөлөөтэй хөдөлнө; савыг бүхэлд нь дүүргэнэ.', 'Gas: particles are far apart, hardly interact and move freely; fills its container.')
          ),
          E([T('Нягт', 'Density'), 'ρ = m / V']),
          P('Фазын шилжилт: хайлах ба хөлдөх (хатуу ↔ шингэн), буцлах ба конденсацлах (шингэн ↔ хий). Бодист тогтмол хурдаар энерги өгөхөд фаз өөрчлөгдөх үед температур тогтмол байна: энерги нь бөөмсийн хоорондын холбоосыг таслахад (потенциал энерги ихэсгэхэд) зарцуулагдана.',
            'Phase changes are melting and freezing (solid ↔ liquid) and boiling and condensing (liquid ↔ gas). If energy is supplied at a steady rate, the temperature stays constant during a phase change: the energy goes into breaking bonds (raising potential energy).'),
          F('heating', T('Хатуу бодист энерги өгөхөд температур хэрхэн өөрчлөгдөх вэ. Хэвтээ хэсэгт фаз өөрчлөгдөж, температур тогтмол.', 'How the temperature of a solid changes as energy is supplied. On the flat parts the phase changes and the temperature is constant.'))
        ]
      },
      {
        id: 'temperature',
        t: T('Температур ба дотоод энерги', 'Temperature and internal energy'),
        blocks: [
          D(T('Температур', 'Temperature'),
            'Бөөмсийн эмх замбараагүй хөдөлгөөний дундаж кинетик энергийн хэмжүүр. Нэг бүлэг бөөмсийн дундаж кинетик энерги нөгөөгөөсөө их бол температур нь өндөр байна.',
            'A measure of the average kinetic energy of the randomly moving particles. A group of particles with greater average kinetic energy has a higher temperature.'),
          P('Кельвины (үнэмлэхүй) шкалын хоёр тогтмол цэг нь үнэмлэхүй тэг (0 K, бөөмсийн кинетик энерги хамгийн бага) ба усны гурвалсан цэг (273.16 K = 0.01 °C) юм. Нэг градусын хэмжээ Кельвин ба Цельсийн шкалд ижил.',
            'The two fixed points of the Kelvin (absolute) scale are absolute zero (0 K, minimum particle kinetic energy) and the triple point of water (273.16 K = 0.01 °C). One degree is the same size on the Kelvin and Celsius scales.'),
          E(
            [T('Шкал хөрвүүлэх', 'Converting scales'), 'T(K) = θ(°C) + 273'],
            [T('Бөөмсийн дундаж кинетик энерги', 'Average kinetic energy of a particle'), 'E_k = (3/2) k_B T'],
            [T('Больцманы тогтмол', 'Boltzmann constant'), 'k_B = 1.38 × 10⁻²³ J K⁻¹']
          ),
          D(T('Дотоод энерги', 'Internal energy'),
            'Бөөмсийн эмх замбараагүй кинетик энерги ба молекул хоорондын хүчнээс үүдэх потенциал энергийн нийлбэр. Бөөмсийг салгахад энерги нэмэх шаардлагатай тул потенциал энерги сөрөг байна.',
            'The total random kinetic energy of the particles plus the potential energy from intermolecular forces. The potential energy is negative because energy must be added to pull the particles apart.'),
          P('Идеал хийн бөөмс хоорондоо харилцан үйлчлэлгүй гэж үздэг тул түүний дотоод энерги нь зөвхөн кинетик энерги бөгөөд үнэмлэхүй температуртай шууд пропорциональ.',
            'Particles of an ideal gas are assumed not to interact, so its internal energy is kinetic only and is directly proportional to the absolute temperature.'),
          TIP('Цельсийн температурыг °C-ээр, кельвиныг «°» тэмдэггүйгээр K гэж бичнэ. Температурын ӨӨРЧЛӨЛТИЙГ K-ээр илэрхийлнэ; хувийн дулаан багтаамжийн нэгж J kg⁻¹ K⁻¹.',
            'Write Celsius temperatures in °C and kelvin as K (no ° sign). Give temperature CHANGES in K; the unit of specific heat capacity is J kg⁻¹ K⁻¹.')
        ]
      },
      {
        id: 'heat',
        t: T('Хувийн дулаан багтаамж ба далд дулаан', 'Specific heat capacity and latent heat'),
        blocks: [
          P('Фаз өөрчлөгдөхгүйгээр энерги өгвөл бөөмсийн кинетик энерги ихсэж, температур өснө. Фаз өөрчлөгдөж байх үед температур тогтмол, энерги потенциал хэлбэрт шилжинэ.',
            'Without a change of phase, added energy raises the particles\' kinetic energy and the temperature rises. During a phase change the temperature is constant and the energy goes into potential energy.'),
          D(T('Хувийн дулаан багтаамж c', 'Specific heat capacity c'),
            '1 кг бодисын температурыг 1 K-ээр өөрчлөхөд шаардагдах энерги. Нэгж J kg⁻¹ K⁻¹.',
            'The energy needed to change the temperature of 1 kg of a substance by 1 K. Unit: J kg⁻¹ K⁻¹.'),
          D(T('Хувийн далд дулаан L', 'Specific latent heat L'),
            'Тогтмол температурт 1 кг бодисын фазыг өөрчлөхөд шаардагдах энерги. Хайлах (L_f) ба уурших (L_v) далд дулаан гэж ялгана. Нэгж J kg⁻¹.',
            'The energy needed to change the phase of 1 kg of a substance at constant temperature – latent heat of fusion (L_f) or of vaporization (L_v). Unit: J kg⁻¹.'),
          E(
            [T('Температур өөрчлөгдөх үед', 'Temperature change'), 'Q = mcΔT'],
            [T('Фаз өөрчлөгдөх үед', 'Phase change'), 'Q = mL']
          ),
          TIP('Холих бодлогод: халуун биеийн алдсан энерги = хүйтэн биеийн авсан энерги (хүрээлэн буй орчинд алдагдал байхгүй гэж үзвэл). Мөс хайлах, ус халах зэрэг шат бүрийг тусад нь бич.',
            'In mixing problems: energy lost by the hot body = energy gained by the cold body (assuming no losses to the surroundings). Write each stage – melting ice, warming water – separately.'),
          EX(T('0 °C-ийн 0.050 кг мөсийг 30 °C-ийн 0.40 кг усанд хийв. Эцсийн температурыг ол. (c_ус = 4200 J kg⁻¹ K⁻¹, L_f = 3.3 × 10⁵ J kg⁻¹)',
               '0.050 kg of ice at 0 °C is added to 0.40 kg of water at 30 °C. Find the final temperature. (c_water = 4200 J kg⁻¹ K⁻¹, L_f = 3.3 × 10⁵ J kg⁻¹)'), [
            T('Мөс хайлах: 0.050 × 3.3 × 10⁵ = 16 500 J', 'Melting the ice: 0.050 × 3.3 × 10⁵ = 16 500 J'),
            T('Алдсан = авсан: 0.40 × 4200 × (30 − T) = 16 500 + 0.050 × 4200 × T', 'Lost = gained: 0.40 × 4200 × (30 − T) = 16 500 + 0.050 × 4200 × T'),
            T('50 400 − 1680T = 16 500 + 210T → T ≈ 18 °C', '50 400 − 1680T = 16 500 + 210T → T ≈ 18 °C')
          ])
        ]
      },
      {
        id: 'transfer',
        t: T('Дулаан дамжуулалт ба конвекц', 'Conduction and convection'),
        blocks: [
          D(T('Дулаан дамжуулалт', 'Conduction'),
            'Халуун хэсгийн илүү их энергитэй атомууд хөршүүддээ мөргөлдөж энерги дамжуулна. Металлд чөлөөт электронууд энергийг маш хурдан зөөдөг тул металл сайн дамжуулагч.',
            'Atoms in the hot region, with more energy, pass it to their neighbours through collisions. In metals, free electrons carry energy quickly, so metals conduct well.'),
          E([T('Дулаан дамжуулалтын тэгшитгэл', 'Conduction equation'), 'ΔQ/Δt = −kA ΔT/Δx']),
          P('Энд ΔQ/Δt – энерги шилжих хурд (W), A – огтлолын талбай, ΔT/Δx – температурын градиент, k – дулаан дамжуулалтын коэффициент (W m⁻¹ K⁻¹). Хасах тэмдэг нь энерги өндөр температураас нам руу, градиентын эсрэг урсдагийг заана.',
            'Here ΔQ/Δt is the rate of energy transfer (W), A the cross-sectional area, ΔT/Δx the temperature gradient and k the thermal conductivity (W m⁻¹ K⁻¹). The minus sign shows that energy flows from hot to cold, against the gradient.'),
          D(T('Конвекц', 'Convection'),
            'Шингэн ба хийд халсан хэсэг тэлж, нягт нь багасаад дээш хөөрч, хүйтэн нягт хэсэг доош орно. Ингэж урсгал үүсч энерги бодисын хамт зөөгдөнө. Хатуу биед конвекц явагдахгүй.',
            'In liquids and gases, warmed fluid expands, becomes less dense and rises while cooler, denser fluid sinks. The resulting current carries energy with the moving material. Convection cannot happen in solids.'),
          TIP('Хөөс (foam) муу дамжуулагч: хий нь хатуу бүтцэд түгжигдсэн тул конвекц үүсэхгүй, хий ба хатуу хэсэг хоёулаа муу дамжуулагч.',
            'Foam insulates well: the gas is trapped in the solid so it cannot convect, and both the gas and the solid conduct poorly.'),
          EX(T('50 см урт, 1.5 см диаметртэй, хажуугаараа тусгаарлагдсан металл саваа үзүүрүүдийн хооронд 150 K температурын ялгавартай. Дулаан шилжих хурд 21 W. k-г ол.',
               'A metal rod 50 cm long and 1.5 cm in diameter, insulated along its sides, has a 150 K difference between its ends. Energy flows at 21 W. Find k.'), [
            T('A = π(0.0075)² = 1.77 × 10⁻⁴ m²', 'A = π(0.0075)² = 1.77 × 10⁻⁴ m²'),
            T('k = (ΔQ/Δt) · Δx / (AΔT) = 21 × 0.50 / (1.77 × 10⁻⁴ × 150)', 'k = (ΔQ/Δt) · Δx / (AΔT) = 21 × 0.50 / (1.77 × 10⁻⁴ × 150)'),
            T('k ≈ 400 W m⁻¹ K⁻¹ (зэстэй ойролцоо)', 'k ≈ 400 W m⁻¹ K⁻¹ (close to copper)')
          ])
        ]
      },
      {
        id: 'radiation',
        t: T('Дулааны цацраг ба хар бие', 'Thermal radiation and black bodies'),
        blocks: [
          P('0 K-ээс дээш температуртай бүх бие цахилгаан соронзон долгион цацруулж, мөн өөр дээрээ ирсэн цацрагийг шингээдэг. Цахилгаан соронзон долгион вакуумаар дамжина.',
            'Every object above 0 K emits electromagnetic radiation and absorbs radiation that falls on it. Electromagnetic waves can travel through a vacuum.'),
          D(T('Хар бие', 'Black body'),
            'Өөр дээрээ ирсэн бүх цацрагийг шингээдэг төгс шингээгч. Түүний цацруулах спектр нь зөвхөн температураас хамаарна.',
            'A perfect absorber of all radiation that falls on it. The spectrum it emits depends only on its temperature.'),
          F('blackbody', T('Хар биеийн цацрагийн спектр: температур өсөхөд оргил богино долгион руу шилжинэ', 'Black-body spectra: the peak moves to shorter wavelengths as the temperature rises')),
          E(
            [T('Стефан–Больцманы хууль', 'Stefan–Boltzmann law'), 'L = σAT⁴'],
            [T('Виний шилжилтийн хууль', 'Wien\'s displacement law'), 'λ_max T = 2.9 × 10⁻³ m K'],
            [T('Харагдах тод байдал', 'Apparent brightness'), 'b = L / 4πd²'],
            [T('Стефан–Больцманы тогтмол', 'Stefan–Boltzmann constant'), 'σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴']
          ),
          D(T('Гэрэлтэлт L', 'Luminosity L'), 'Биеийн бүх гадаргуугаас нэгж хугацаанд цацруулах нийт чадал (W).', 'The total power radiated by a body from its whole surface (W).'),
          D(T('Харагдах тод байдал b', 'Apparent brightness b'),
            'Үүсгэврээс d зайд, цацрагт перпендикуляр нэгж талбайд ирэх чадал (W m⁻²). Жишээ нь Нарны харагдах тод байдал буюу нарны тогтмол ≈ 1360 W m⁻².',
            'The power arriving per unit area, at right angles to the radiation, at distance d from the source (W m⁻²). The Sun\'s apparent brightness at Earth, the solar constant, is about 1360 W m⁻².'),
          TIP('Виний хуульд долгионы уртыг метрээр, температурыг кельвинээр орлуул. Температурыг 2 дахин ихэсгэхэд цацруулах чадал 2⁴ = 16 дахин ихэснэ.',
            'In Wien\'s law use the wavelength in metres and the temperature in kelvin. Doubling the temperature multiplies the radiated power by 2⁴ = 16.'),
          EX(T('Галоген чийдэнгийн утас 1.5 × 10⁻⁵ m² гадаргуутай бөгөөд 80 W цацруулна. Хар бие гэж үзээд утасны температур ба цацрагийн оргил долгионы уртыг ол.',
               'A halogen lamp filament of surface area 1.5 × 10⁻⁵ m² radiates 80 W. Treating it as a black body, find its temperature and peak wavelength.'), [
            T('T = (L / σA)^¼ = (80 / (5.67 × 10⁻⁸ × 1.5 × 10⁻⁵))^¼ ≈ 3100 K', 'T = (L / σA)^¼ = (80 / (5.67 × 10⁻⁸ × 1.5 × 10⁻⁵))^¼ ≈ 3100 K'),
            T('λ_max = 2.9 × 10⁻³ / 3100 ≈ 9.4 × 10⁻⁷ m (хэт улаан туяа)', 'λ_max = 2.9 × 10⁻³ / 3100 ≈ 9.4 × 10⁻⁷ m (infrared)')
          ])
        ]
      }
    ]
  };
})(window.TH);
