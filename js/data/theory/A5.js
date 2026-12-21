/* A.5 Galilean and special relativity (HL) – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F, TB = h.TB;

  THEORY['A.5'] = {
    t: T('Галилейн ба тусгай харьцангуй онол', 'Galilean and special relativity'),
    hl: true,
    intro: T(
      'Хөдөлгөөнийг хэн, ямар тооллын системээс ажиглаж байгаагаас хамааруулан тайлбарлана. Галилейн хувиргалт бага хурдад зөв ажилладаг ч гэрлийн хурдтай ойр хурдад Эйнштейний тусгай харьцангуй онол, Лоренцын хувиргалт хэрэгтэй болно. Үүний үр дүнд цаг хугацааны удаашрал, уртын богинсолт, нэгэн зэрэг байдлын харьцангуй шинж гарч ирнэ.',
      'Motion is described relative to an observer\'s reference frame. The Galilean transformation works at low speeds, but near the speed of light we need Einstein\'s special relativity and the Lorentz transformation. Time dilation, length contraction and the relativity of simultaneity follow.'
    ),
    know: [
      T('тооллын систем; инерциал систем хурдасдаггүй', 'what a reference frame is; an inertial frame does not accelerate'),
      T('Галилейн харьцангуй байдал ба хурд нэмэх дүрэм (v ≪ c үед)', 'Galilean relativity and its velocity addition (for v ≪ c)'),
      T('тусгай харьцангуй онолын хоёр постулат ба тэдгээрийн үр дагавар', 'the two postulates of special relativity and their consequences'),
      T('Лоренцын хувиргалт, харьцангуй хурд нэмэх, инвариант хэмжигдэхүүн', 'the Lorentz transformation, relativistic velocity addition and invariant quantities'),
      T('өөрийн хугацаа ба өөрийн урт, цаг хугацааны удаашрал, уртын богинсолт, интервал', 'proper time and proper length, time dilation, length contraction and the spacetime interval'),
      T('орон зай-цаг хугацааны диаграм, ертөнцийн шугам', 'spacetime diagrams and worldlines')
    ],
    skills: [
      T('Галилейн хувиргалтаар байрлал, хугацаа, хурд тооцох', 'use the Galilean transformation for position, time and velocity'),
      T('Лоренцын хувиргалтаар үзэгдлийн координатыг олох, нэгэн зэрэг байдлыг харьцуулах', 'use the Lorentz transformation to find event coordinates and compare simultaneity'),
      T('цаг хугацааны удаашрал, уртын богинсолтын бодлого бодох', 'solve time dilation and length contraction problems'),
      T('орон зай-цаг хугацааны диаграмд үзэгдэл, удаашрал, богинсолтыг дүрслэх; ертөнцийн шугамын өнцгийг олох', 'show events, dilation and contraction on a spacetime diagram; find the angle of a worldline'),
      T('мюоны задралын туршилтын үр дүнг тайлбарлах', 'explain the results of muon decay experiments')
    ],
    sections: [
      {
        id: 'frames',
        t: T('Тооллын систем ба Галилейн харьцангуй байдал', 'Reference frames and Galilean relativity'),
        blocks: [
          D(T('Тооллын систем', 'Reference frame'),
            'Биеийн хөдөлгөөнийг бусадтай харьцуулан тодорхойлох систем: эх цэг, тэнхлэгүүд, цагнуудаас бүрдэнэ.',
            'A system for describing motion relative to other objects: an origin, a set of axes and a set of clocks.'),
          D(T('Инерциал тооллын систем', 'Inertial reference frame'),
            'Ньютоны 1-р хууль биелэх систем: тайван буюу тогтмол хурдтай биед хүч үйлчлэхгүй. Ийм систем бусад инерциал системтэй харьцангуй хурдасдаггүй.',
            'A frame in which Newton\'s first law holds: bodies at rest or at constant velocity have no net force on them. It does not accelerate relative to other inertial frames.'),
          P('Галилей хөдөлж буй хөлөг онгоцны цонхгүй бүхээгт эрвээхэйнүүд яг л тайван үеийнх шиг санамсаргүй нисдэг тул тэднийг ажиглаад хөлөг хөдөлж байгааг мэдэх боломжгүй гэж үзсэн. Үүнээс чиглэл, байрлал харьцангуй бөгөөд «тайван» гэдэг нь үнэмлэхүй төлөв биш гэдэг нь гарна.',
            'Galileo argued that butterflies in a windowless cabin on a moving ship fly about just as they would at rest, so watching them cannot reveal the ship\'s motion. Direction and position are relative, and "at rest" is not an absolute state.'),
          E(
            [T('Байрлал', 'Position'), 'x′ = x − vt'],
            [T('Хугацаа (үнэмлэхүй)', 'Time (absolute)'), 't′ = t'],
            [T('Хурд нэмэх', 'Velocity addition'), 'u′ = u − v']
          ),
          P('Энд A′ систем A системтэй харьцангуй x тэнхлэгийн дагуу v хурдтай хөдөлж, t = 0 үед эх цэгүүд давхцаж байсан гэж үзнэ. Галилейн хувиргалтад хугацаа бүх ажиглагчид ижил.',
            'Here frame A′ moves at v along x relative to A, and the origins coincide at t = 0. In the Galilean transformation time is the same for every observer.'),
          P('Асуудал: Максвеллийн цахилгаан соронзон тэгшитгэлд гэрлийн хурд c орсон байдаг. Бүх инерциал ажиглагч физикийн хуулиудыг ижил гэж үзэх ёстой бол бүгд c-г ижил хэмжих ёстой. Харин u′ = u − v ёсоор хөдөлж буй ажиглагч c-г өөр хэмжих болно. Майкельсон, Морли (1887) гэрлийн хурд хэмжилтийн системээс хамаардаггүйг туршлагаар баталсан.',
            'The problem: Maxwell\'s equations of electromagnetism contain the speed of light c. If all inertial observers agree on the laws of physics, they must all measure the same c – but u′ = u − v says a moving observer would not. Michelson and Morley (1887) found that the speed of light does not depend on the frame.')
        ]
      },
      {
        id: 'postulates',
        t: T('Тусгай харьцангуй онолын постулатууд', 'The postulates of special relativity'),
        blocks: [
          D(T('1-р постулат', 'First postulate'),
            'Физикийн хуулиуд бүх инерциал тооллын системд ижил байна.',
            'The laws of physics are the same in all inertial reference frames.'),
          D(T('2-р постулат', 'Second postulate'),
            'Вакуум дахь гэрлийн хурд c нь бүх инерциал ажиглагчид ижил, гэрлийн үүсгэвэр эсвэл ажиглагчийн хөдөлгөөнөөс үл хамаарна.',
            'The speed of light in a vacuum, c, is the same for all inertial observers, whatever the motion of the source or the observer.'),
          P('Эдгээр постулатын үр дүнд хугацаа ба зай үнэмлэхүй байхаа больж, ажиглагчаас хамаардаг болно. Ямар ч бие, мэдээлэл гэрлийн хурдаас хурдан хөдлөх боломжгүй.',
            'As a result time and distance are no longer absolute – they depend on the observer. No object or signal can travel faster than light.')
        ]
      },
      {
        id: 'lorentz',
        t: T('Лоренцын хувиргалт', 'The Lorentz transformation'),
        blocks: [
          E(
            [T('Лоренцын хүчин зүйл', 'Lorentz factor'), 'γ = 1 / √(1 − v²/c²)'],
            [T('Байрлал', 'Position'), 'x′ = γ(x − vt)'],
            [T('Хугацаа', 'Time'), 't′ = γ(t − vx/c²)'],
            [T('Ялгавар хэлбэр', 'Differences'), 'Δx′ = γ(Δx − vΔt),  Δt′ = γ(Δt − vΔx/c²)']
          ),
          P('γ ≥ 1 байх ба v ≪ c үед γ ≈ 1 болж Лоренцын хувиргалт Галилейнх руу шилждэг. Урвуу хувиргалт: x = γ(x′ + vt′), t = γ(t′ + vx′/c²). ct-ээр бичвэл x′ = γ(x − (v/c)ct), ct′ = γ(ct − (v/c)x) гэж x ба ct тэгш хэмтэй харагдана.',
            'γ ≥ 1, and for v ≪ c, γ ≈ 1 so the Lorentz transformation reduces to the Galilean one. The inverse is x = γ(x′ + vt′), t = γ(t′ + vx′/c²). Written with ct, x′ = γ(x − (v/c)ct) and ct′ = γ(ct − (v/c)x), showing the symmetry between x and ct.'),
          D(T('Харьцангуй хурд нэмэх', 'Relativistic velocity addition'),
            'u′ = (u − v) / (1 − uv/c²). Энд u нь объектын нэг систем дэх хурд, v нь хоёр системийн харьцангуй хурд.',
            'u′ = (u − v) / (1 − uv/c²), where u is the object\'s velocity in one frame and v is the relative velocity of the frames.'),
          TIP('Data booklet-д томьёо u′ = (u − v)/(1 − uv/c²) хэлбэрээр өгөгдөнө. Тэмдгийг зөв тавихын тулд эхлээд Галилейн хувилбарт ямар тэмдэг гарахыг төсөөл; хүртвэр ба хуваарь дахь тэмдэг үргэлж ижил байна.',
            'The data booklet gives u′ = (u − v)/(1 − uv/c²). To get the signs right, picture the Galilean version first; the signs in the numerator and denominator always match.'),
          EX(T('A пуужин Дэлхийгээс 0.80c хурдтай холдож байна. B пуужин A-гаас ижил чиглэлд 0.60c хурдтай холдож байна. B-ийн Дэлхийтэй харьцангуй хурдыг (a) Галилейн, (b) тусгай харьцангуй онолоор ол.',
               'Rocket A moves away from Earth at 0.80c; rocket B moves away from A, in the same direction, at 0.60c. Find B\'s speed relative to Earth using (a) Galilean and (b) special relativity.'), [
            T('(a) 0.60c + 0.80c = 1.40c – c-ээс их тул боломжгүй', '(a) 0.60c + 0.80c = 1.40c – faster than light, impossible'),
            T('(b) u = (0.60 + 0.80)c / (1 + 0.60 × 0.80) = 1.40c / 1.48 ≈ 0.95c', '(b) u = (0.60 + 0.80)c / (1 + 0.60 × 0.80) = 1.40c / 1.48 ≈ 0.95c'),
            T('Галилейн харьцангуй байдал зөвхөн v ≪ c үед ойролцоо зөв', 'Galilean relativity is only an approximation for v ≪ c')
          ])
        ]
      },
      {
        id: 'invariant',
        t: T('Инвариант хэмжигдэхүүн, өөрийн хугацаа ба урт', 'Invariants, proper time and proper length'),
        blocks: [
          D(T('Инвариант хэмжигдэхүүн', 'Invariant quantity'),
            'Бүх инерциал ажиглагч ижил утгатай хэмждэг хэмжигдэхүүн. Жишээ нь гэрлийн хурд c, өөрийн хугацаа, өөрийн урт, орон зай-цаг хугацааны интервал.',
            'A quantity that all inertial observers measure to have the same value – for example c, proper time, proper length and the spacetime interval.'),
          E([T('Орон зай-цаг хугацааны интервал', 'Spacetime interval'), '(Δs)² = (cΔt)² − (Δx)² = (cΔt′)² − (Δx′)²']),
          D(T('Өөрийн хугацаа Δt₀', 'Proper time Δt₀'),
            'Хоёр үзэгдэл нэг цэгт болж буй системд (тухайн цагтай харьцангуй тайван ажиглагч) хэмжсэн хугацааны интервал. Хамгийн богино хугацааны интервал.',
            'The time between two events measured in the frame where they happen at the same place (by a clock at rest relative to them). It is the shortest time interval.'),
          D(T('Өөрийн урт L₀', 'Proper length L₀'),
            'Биетэй харьцангуй тайван байгаа ажиглагчийн хэмжсэн урт. Хамгийн их урт.',
            'The length of an object measured by an observer at rest relative to it. It is the longest length.')
        ]
      },
      {
        id: 'dilation',
        t: T('Цаг хугацааны удаашрал ба уртын богинсолт', 'Time dilation and length contraction'),
        blocks: [
          E(
            [T('Цаг хугацааны удаашрал', 'Time dilation'), 'Δt = γΔt₀'],
            [T('Уртын богинсолт', 'Length contraction'), 'L = L₀ / γ']
          ),
          P('Хөдөлж буй цаг удаан явдаг: тайван ажиглагчийн хэмжсэн хугацаа Δt нь өөрийн хугацаа Δt₀-ээс γ дахин урт. Хөдөлж буй бие хөдөлгөөний чиглэлдээ богиносно: хэмжсэн урт L нь өөрийн урт L₀-оос γ дахин богино. Хөдөлгөөнтэй перпендикуляр хэмжээс өөрчлөгдөхгүй.',
            'Moving clocks run slow: an observer who sees the clock moving measures Δt, which is γ times the proper time Δt₀. A moving object is shorter along its direction of motion: L is L₀ divided by γ. Dimensions perpendicular to the motion do not change.'),
          TIP('Эхлээд аль ажиглагч өөрийн хугацаа эсвэл өөрийн уртыг хэмждэгийг тодорхойл. Өөрийн хугацаа: хоёр үзэгдэл тухайн ажиглагчийн хувьд нэг цэгт болно. Өөрийн урт: бие тухайн ажиглагчийн хувьд тайван байна.',
            'First decide which observer measures the proper time or proper length. Proper time: the two events happen at the same place for that observer. Proper length: the object is at rest for that observer.'),
          D(T('Нэгэн зэрэг байдлын харьцангуй шинж', 'Relativity of simultaneity'),
            'Нэг системд нэгэн зэрэг (Δt = 0) боловч өөр цэгт (Δx ≠ 0) болсон хоёр үзэгдэл хөдөлж буй өөр системд Δt′ = −γvΔx/c² ≠ 0 тул нэгэн зэрэг биш болно.',
            'Two events that are simultaneous (Δt = 0) but at different places (Δx ≠ 0) in one frame are not simultaneous in another moving frame, because Δt′ = −γvΔx/c² ≠ 0.'),
          EX(T('Мюоны өөрийн дундаж амьдрах хугацаа 2.2 мкс. Агаар мандлын дээд давхаргад үүссэн мюон 0.995c хурдтай хөдөлнө. Дэлхийн ажиглагчийн хувьд мюоны амьдрах хугацаа ба туулах зайг ол.',
               'Muons have a proper mean lifetime of 2.2 μs. A muon made in the upper atmosphere moves at 0.995c. Find its lifetime and the distance it travels according to an Earth observer.'), [
            T('γ = 1 / √(1 − 0.995²) ≈ 10', 'γ = 1 / √(1 − 0.995²) ≈ 10'),
            T('Δt = γΔt₀ ≈ 10 × 2.2 ≈ 22 мкс', 'Δt = γΔt₀ ≈ 10 × 2.2 ≈ 22 μs'),
            T('Зай ≈ 0.995 × 3.0 × 10⁸ × 22 × 10⁻⁶ ≈ 6.6 км (удаашралгүй бол ердөө ≈ 0.66 км)', 'Distance ≈ 0.995 × 3.0 × 10⁸ × 22 × 10⁻⁶ ≈ 6.6 km (without dilation only ≈ 0.66 km)')
          ]),
          P('Мюоны туршилт: удаашралгүй тооцоогоор мюоны ихэнх нь газарт хүрэхээсээ өмнө задрах ёстой ч бодит байдал дээр олон мюон газрын гадаргад хүрдэг. Дэлхийн системд энэ нь цаг хугацааны удаашралаар, мюоны системд агаар мандлын зузаан богиноссоноор (уртын богинсолт) тайлбарлагдана. Хоёр тайлбар ижил үр дүн өгдөг.',
            'Muon experiment: without dilation most muons should decay before reaching the ground, yet many arrive. In the Earth frame this is explained by time dilation; in the muon frame, by the atmosphere being length-contracted. Both give the same result.')
        ]
      },
      {
        id: 'spacetime',
        t: T('Орон зай-цаг хугацааны диаграм', 'Spacetime diagrams'),
        blocks: [
          P('Орон зай-цаг хугацааны диаграм нь хэвтээ зайн тэнхлэг (x) ба босоо хугацааны тэнхлэг (ct)-ээс бүрдэнэ. Хоёр тэнхлэгийг ижил нэгжээр (жишээ нь гэрлийн секунд) авбал гэрлийн цацрагийн ертөнцийн шугам 45°-ийн шулуун болно.',
            'A spacetime diagram has a distance axis (x) horizontally and a time axis (ct) vertically. With both axes in the same units (for example light-seconds), a light ray\'s worldline is a straight line at 45°.'),
          D(T('Үзэгдэл', 'Event'), 'Орон зай ба цаг хугацааны тодорхой цэгт болох зүйл; диаграм дээр цэгээр (x, ct) дүрслэгдэнэ.', 'Something that happens at a particular place and time; a point (x, ct) on the diagram.'),
          D(T('Ертөнцийн шугам', 'Worldline'), 'Биеийн орон зай-цаг хугацаан дахь замнал. Тайван бие – босоо шулуун, тогтмол хурдтай бие – налуу шулуун, хурдасч буй бие – муруй.', 'The path of an object through spacetime. At rest: a vertical line; constant velocity: a sloping straight line; accelerating: a curve.'),
          F('spacetime', T('Орон зай-цаг хугацааны диаграм: S ба хөдөлж буй S′ систем, гэрлийн конус', 'Spacetime diagram: frame S, moving frame S′ and the light cone')),
          E(
            [T('Ертөнцийн шугамын ct тэнхлэгтэй үүсгэх өнцөг', 'Angle between worldline and ct axis'), 'θ = tan⁻¹(v / c)'],
            [T('S′-ийн тэнхлэгүүд', 'Axes of S′'), T('ct′ ба x′ тэнхлэг тус бүр θ өнцгөөр 45°-ийн шугам руу хазайна', 'the ct′ and x′ axes each tilt by θ towards the 45° line')]
          ),
          L(
            T('S′-ийн ct′ тэнхлэг нь S′-ийн эх цэгийн ертөнцийн шугам; ct тэнхлэгээс θ өнцгөөр хазайна.', 'The ct′ axis of S′ is the worldline of the origin of S′; it is tilted by θ from the ct axis.'),
            T('x′ тэнхлэг x тэнхлэгээс мөн θ өнцгөөр дээш хазайна (тэгш хэмтэй, 45°-ийн шугамыг тойрч).', 'The x′ axis is tilted up from the x axis by the same angle θ (symmetrical about the 45° line).'),
            T('Үзэгдлийн S′ дахь координатыг олохдоо S′-ийн тэнхлэгүүдтэй ПАРАЛЛЕЛ шулуун татна.', 'To read an event\'s coordinates in S′, draw lines PARALLEL to the S′ axes.'),
            T('S′-д нэгэн зэрэг болох үзэгдлүүд x′ тэнхлэгтэй параллель шулуун дээр оршино: S-д тэдгээр нэгэн зэрэг биш.', 'Events simultaneous in S′ lie on a line parallel to the x′ axis – in S they are not simultaneous.')
          ),
          P('Гэрлийн конус нь үзэгдлээс 45°-аар татсан хоёр шулуун юм. Конусын дотор талын үзэгдлүүд тухайн үзэгдэлтэй шалтгаан-үр дагаврын холбоотой байж болно; гадна талын үзэгдлүүд ямар ч дохиогоор холбогдох боломжгүй.',
            'The light cone is made of the two 45° lines through an event. Events inside the cone can be causally connected to it; events outside cannot be linked by any signal.'),
          TIP('S′ системийн тэнхлэг дээрх нэгж хуваарь S-ийнхээс урт харагддаг (масштаб өөр). Тиймээс диаграмаас утга уншихдаа зөвхөн чанарын дүгнэлт хий, эсвэл Лоренцын хувиргалтаар тоон утгыг шалга.',
            'Unit marks on the S′ axes look longer than those on the S axes (the scale differs). Use the diagram for qualitative reasoning, or check numbers with the Lorentz transformation.')
        ]
      }
    ]
  };
})(window.TH);
