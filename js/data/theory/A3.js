/* A.3 Work, energy and power – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['A.3'] = {
    t: T('Ажил, энерги ба чадал', 'Work, energy and power'),
    intro: T(
      'Энерги хадгалагдана: нэг нөөцөөс нөгөө рүү шилжих боловч үүсэж, устахгүй. Энэ бүлэгт хүчний хийх ажил, механик энергийн хэлбэрүүд, энергийн хадгалалт, чадал, ашигт үйлийн коэффициент, түлшний энергийн нягт ба Санкейн диаграмыг судална.',
      'Energy is conserved: it moves between stores but is never created or destroyed. This unit covers work done by a force, the forms of mechanical energy, energy conservation, power, efficiency, the energy density of fuels and Sankey diagrams.'
    ),
    know: [
      T('энерги хадгалагдах ба нөөц хооронд шилжинэ', 'energy is conserved and transfers between stores'),
      T('хүчний хийсэн ажил нь энергийн шилжилттэй тэнцүү', 'work done by a force is an energy transfer'),
      T('механик энерги = кинетик + гравитацын потенциал + уян харимхайн потенциал; эсэргүүцэлгүй үед хадгалагдана', 'mechanical energy = kinetic + gravitational potential + elastic potential; it is conserved without resistive forces'),
      T('чадал нь энергийн шилжилтийн хурд; АҮК = ашигтай ажил / нийт зарцуулсан ажил', 'power is the rate of energy transfer; efficiency = useful work out / total work in')
    ],
    skills: [
      T('W = Fs cos θ-ээр ажил тооцох, хүч–зайн графикийг тайлбарлах', 'calculate work with W = Fs cos θ and interpret force–distance graphs'),
      T('E_k, E_p, E_H-тай энергийн шилжилт тооцох, эсэргүүцлийн хүчийг оруулах', 'calculate transfers with E_k, E_p and E_H, including resistive forces'),
      T('АҮК, түлшний энергийн нягт тооцох; Санкейн диаграм зурах, унших', 'calculate efficiency and fuel energy density; draw and read Sankey diagrams')
    ],
    sections: [
      {
        id: 'stores',
        t: T('Энергийн нөөц ба шилжилт', 'Energy stores and transfers'),
        blocks: [
          P('Энерги нэг нөөцөөс нөгөө нөөц рүү тодорхой замаар шилжинэ. Энергийн хадгалалтын хууль хэзээ ч зөрчигддөггүй, гэхдээ энерги хаашаа очсоныг заримдаа сайн хайх хэрэгтэй болдог.',
            'Energy moves from one store to another through a pathway. Conservation of energy is never broken, though you sometimes have to look carefully to find where the energy went.'),
          L(
            T('Нөөц: химийн, кинетик, цахилгаан соронзон, цөмийн, гравитацын, уян харимхайн, дулааны', 'Stores: chemical, kinetic, electromagnetic, nuclear, gravitational, elastic, thermal'),
            T('Шилжих зам: цахилгаан (цэнэг потенциалын ялгавраар хөдлөх), механик (хүч зай туулах), халаалт (температурын ялгавар), цацраг', 'Pathways: electrical (charge moving through a p.d.), mechanical (a force acting through a distance), heating (a temperature difference), radiation')
          ),
          P('Механик системд нэг нөөцөөс нөгөөд (жишээ нь гравитацынхаас кинетик рүү) шилжсэн энерги нь хийгдсэн ажилтай тэнцүү. Эсэргүүцлийн хүч үйлчлэхгүй бол системийн нийт механик энерги тогтмол.',
            'In a mechanical system the energy transferred between stores (such as gravitational to kinetic) equals the work done. With no resistive forces, the total mechanical energy of the system is constant.'),
          TIP('Хадгалалтын хуулиуд (энерги, импульс, цэнэг) физикийн бүх хэсэгт давтагддаг. Сэдвүүдийн хоорондын холбоосыг байнга хайж байвал танил бус нөхцөлд ч хэрэглэж чадна.',
            'Conservation laws (energy, momentum, charge) recur throughout physics. Look for links between topics so you can apply them in unfamiliar situations.')
        ]
      },
      {
        id: 'work',
        t: T('Хүчний хийх ажил', 'Work done by a force'),
        blocks: [
          D(T('Ажил', 'Work done'),
            'Тогтмол хүч F ба хүчний чиглэл дэх шилжилт s-ийн үржвэр. Хүч ба шилжилтийн хооронд θ өнцөг байвал W = Fs cos θ. Нэгж нь жоуль (1 Ж = 1 Н·м = 1 кг·м²·с⁻²).',
            'The product of a constant force F and the displacement s in its direction. If there is an angle θ between force and displacement, W = Fs cos θ. The unit is the joule (1 J = 1 N m = 1 kg m² s⁻²).'),
          E([T('Ажил', 'Work'), 'W = Fs cos θ']),
          P('Хүч тогтмол биш бол ажлыг хүч–зайн графикийн доорх талбайгаар олно. Хүч шилжилттэй перпендикуляр (θ = 90°) бол ажил хийгдэхгүй; жишээ нь тойрог хөдөлгөөний төв рүү тэмүүлэх хүч.',
            'If the force varies, the work is the area under the force–distance graph. A force at right angles to the motion (θ = 90°) does no work – for example, a centripetal force.'),
          EX(T('Хүү хайрцгийг хэвтээ барзгар гадаргуу дээгүүр хэвтээгээс 25° өнцгөөр дээш чиглэсэн олсоор тогтмол хурдтай чирч байна. Үрэлтийн хүч 470 Н. Олсны таталт F-ийг ол. Хайрцгийг 250 м чирэхэд F хэдэн ажил хийх вэ?',
               'A boy drags a box at constant speed across rough ground with a rope at 25° above the horizontal. Friction is 470 N. Find the tension F, and the work F does over 250 m.'), [
            T('Тогтмол хурд → хэвтээ хүчний нийлбэр тэг: F cos 25° = 470 → F ≈ 520 Н', 'Constant speed → no resultant horizontal force: F cos 25° = 470 → F ≈ 520 N'),
            T('W = Fs cos 25° = 470 × 250 ≈ 1.2 × 10⁵ Ж', 'W = Fs cos 25° = 470 × 250 ≈ 1.2 × 10⁵ J'),
            T('Үрэлтийн хийсэн ажил −1.2 × 10⁵ Ж: энэ энерги дулаан болж хувирна', 'Friction does −1.2 × 10⁵ J: this energy becomes thermal energy')
          ])
        ]
      },
      {
        id: 'mechanical',
        t: T('Механик энергийн хэлбэрүүд', 'Forms of mechanical energy'),
        blocks: [
          E(
            [T('Кинетик энерги', 'Kinetic energy'), 'E_k = ½mv²'],
            [T('Кинетик энергийн өөрчлөлт', 'Change in kinetic energy'), 'ΔE_k = ½m(v² − u²)'],
            [T('Гравитацын потенциал энерги', 'Gravitational potential energy'), 'ΔE_p = mgΔh'],
            [T('Уян харимхайн потенциал энерги', 'Elastic potential energy'), 'E_H = ½k(Δx)²']
          ),
          P('Хөдөлж буй бие кинетик энергитэй. Гравитацын оронд биеийг Δh өндөрт өргөхөд потенциал энерги нь mgΔh-аар ихэснэ (Дэлхийн гадаргын ойролцоо g тогтмол гэж үзнэ). Пүршийг сунгах, шахахад ажил хийгдэж, уян харимхайн потенциал энерги болж хуримтлагдана.',
            'A moving body has kinetic energy. Raising a mass through Δh in a gravitational field increases its potential energy by mgΔh (near the Earth\'s surface, where g is constant). Stretching or compressing a spring takes work, which is stored as elastic potential energy.'),
          P('Эсэргүүцэлгүй үед: ½mv² + mgh + ½kx² = тогтмол. Жишээ нь h өндрөөс тайван байдлаас унасан бие v = √(2gh) хурдтай газардана, массаасаа үл хамаарна.',
            'Without resistive forces: ½mv² + mgh + ½kx² = constant. An object dropped from rest from height h lands at v = √(2gh), whatever its mass.'),
          P('Эсэргүүцлийн хүч байвал: хөдөлгөгч хүчний ажил = кинетик энергийн өсөлт + эсэргүүцлийн эсрэг хийсэн ажил (дулаан болж алдагдсан энерги).',
            'With resistive forces: work by the driving force = gain in kinetic energy + work done against resistance (energy lost as heat).'),
          EX(T('1500 кг машин тайван байдлаас 100 м явахад хөдөлгүүрийн хүчний хийсэн ажил (хүч–зайн графикийн талбай) 375 кЖ. Эцсийн хурд 20 м/с. Тогтмол эсэргүүцлийн хүчийг ол.',
               'A 1500 kg car starts from rest; over 100 m the engine force does 375 kJ of work (area under the force–distance graph). Its final speed is 20 m s⁻¹. Find the constant resistive force.'), [
            T('E_k = ½ × 1500 × 20² = 300 кЖ', 'E_k = ½ × 1500 × 20² = 300 kJ'),
            T('Эсэргүүцлийн эсрэг ажил = 375 − 300 = 75 кЖ', 'Work against resistance = 375 − 300 = 75 kJ'),
            T('F = 75 000 / 100 = 750 Н', 'F = 75 000 / 100 = 750 N')
          ])
        ]
      },
      {
        id: 'power',
        t: T('Чадал ба ашигт үйлийн коэффициент', 'Power and efficiency'),
        blocks: [
          D(T('Чадал', 'Power'),
            'Энерги шилжих хурд буюу нэгж хугацаанд хийх ажил. Нэгж нь ватт (1 Вт = 1 Ж/с = 1 кг·м²·с⁻³).',
            'The rate of energy transfer, or work done per unit time. The unit is the watt (1 W = 1 J s⁻¹ = 1 kg m² s⁻³).'),
          E(
            [T('Чадал', 'Power'), 'P = ΔE / Δt = W / t'],
            [T('Хүч ба хурдаар', 'From force and speed'), 'P = Fv'],
            [T('Ашигт үйлийн коэффициент', 'Efficiency'), T('η = E_гарах / E_орох = P_гарах / P_орох', 'η = E_out / E_in = P_out / P_in')]
          ),
          P('Ажил = хүч × зай тул чадал = хүч × зай / хугацаа = хүч × хурд. Хоёр ижил жинтэй хүн толгод өөд гүйхэд илүү хурдан нь ижил энергийг богино хугацаанд шилжүүлдэг тул чадал ихтэй.',
            'Since work = force × distance, power = force × distance / time = force × speed. Of two people of equal weight running up a hill, the quicker one transfers the same energy in less time, so has more power.'),
          P('Бодит шилжилтэд энергийн нэг хэсэг үрэлт зэргээр ашиггүй хэлбэрт (ихэвчлэн дулаан) шилждэг. АҮК 0-ээс 1-ийн хооронд (эсвэл 0–100%) байна.',
            'In real transfers some energy goes into useless forms, usually thermal, through friction and similar effects. Efficiency lies between 0 and 1 (or 0–100%).'),
          EX(T('Салхин турбины далбааны нийт талбай 65 м², салхины хурд 15 м/с, агаарын нягт 1.3 кг/м³. Салхины кинетик энергийн 40%-ийг цахилгаан болгодог бол гаралтын чадлыг ол.',
               'A wind turbine has a blade area of 65 m², the wind speed is 15 m s⁻¹ and air density is 1.3 kg m⁻³. If 40% of the wind\'s kinetic energy becomes electrical, find the output power.'), [
            T('Секундэд ирэх агаарын масс = ρAv = 1.3 × 65 × 15 ≈ 1270 кг', 'Mass of air per second = ρAv = 1.3 × 65 × 15 ≈ 1270 kg'),
            T('Секундэд ирэх E_k = ½ × 1270 × 15² ≈ 1.4 × 10⁵ Вт', 'Kinetic energy per second = ½ × 1270 × 15² ≈ 1.4 × 10⁵ W'),
            T('P_гарах = 0.40 × 1.4 × 10⁵ ≈ 57 кВт', 'P_out = 0.40 × 1.4 × 10⁵ ≈ 57 kW')
          ])
        ]
      },
      {
        id: 'density',
        t: T('Энергийн нягт ба Санкейн диаграм', 'Energy density and Sankey diagrams'),
        blocks: [
          D(T('Энергийн нягт', 'Energy density'),
            'Түлшний нэгж эзэлхүүнээс (1 м³) гаргаж авч болох энерги. Нэгж нь Ж/м³. (Нэгж массаас гарах энергийг хувийн энерги, Ж/кг гэнэ.)',
            'The energy that can be released from unit volume (1 m³) of a fuel, in J m⁻³. (Energy per unit mass, in J kg⁻¹, is the specific energy.)'),
          P('Дулааны цахилгаан станц энергийг олон шатаар шилжүүлдэг: түлш (чулуун нүүрс, цөмийн, газрын гүний дулаан) усыг уур болгож (B.1), уур турбиныг эргүүлж (A.4), турбин генераторыг соронзон оронд эргүүлж (D.4), цахилгаан энерги сүлжээгээр хэрэглэгчид хүрнэ (B.5).',
            'A thermal power station transfers energy in stages: fuel (coal, nuclear, geothermal) boils water into steam (B.1), the steam turns a turbine (A.4), the turbine turns a generator in a magnetic field (D.4) and the electrical energy reaches users through the grid (B.5).'),
          EX(T('P гаралтын чадалтай, η АҮК-тэй станц секунд тутамд ρ нягттай M масстай нүүрс шатаадаг. Нүүрсний энергийн нягтын илэрхийллийг гарга.',
               'A power station of output P and efficiency η burns a mass M of coal of density ρ every second. Derive the energy density of the coal.'), [
            T('Секундэд шатах эзэлхүүн V = M / ρ', 'Volume burned per second V = M / ρ'),
            T('Оролтын чадал = P / η', 'Input power = P / η'),
            T('Энергийн нягт = (P / η) / (M / ρ) = Pρ / ηM', 'Energy density = (P / η) / (M / ρ) = Pρ / ηM')
          ]),
          D(T('Санкейн диаграм', 'Sankey diagram'),
            'Систем дэх энергийн урсгалыг харуулах диаграм. Сумны өргөн нь тухайн энергийн хэмжээтэй пропорциональ. Ашигтай гаралт шулуун үргэлжилж, алдагдал хажуу тийш салаалж гарна.',
            'A flow diagram of the energy transfers in a system. The width of each arrow is proportional to the amount of energy. The useful output carries straight on and the losses branch off to the side.'),
          F('sankey', T('Бензин хөдөлгүүрийн Санкейн диаграмын жишээ', 'Example Sankey diagram for a petrol car engine')),
          TIP('Санкейн диаграм зурахдаа оролтын сумны өргөн нь бүх гаралтын сумны өргөний нийлбэртэй тэнцүү байх ёстой: энэ бол энергийн хадгалалт.',
            'When drawing a Sankey diagram, the width of the input arrow must equal the sum of all the output widths – that is energy conservation.')
        ]
      }
    ]
  };
})(window.TH);
