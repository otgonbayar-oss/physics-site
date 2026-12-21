/* A.1 Kinematics – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['A.1'] = {
    t: T('Кинематик', 'Kinematics'),
    intro: T(
      'Кинематик нь биеийн хөдөлгөөнийг шалтгааныг нь (хүчийг) авч үзэлгүйгээр байрлал, шилжилт, хурд, хурдацаар тодорхойлдог. Энэ бүлэгт хөдөлгөөний график, жигд хурдсах хөдөлгөөний suvat тэгшитгэл, шидэгдсэн биеийн хөдөлгөөн болон агаарын эсэргүүцлийн нөлөөг судална.',
      'Kinematics describes motion in terms of position, displacement, velocity and acceleration, without asking what causes it. This unit covers motion graphs, the suvat equations for uniform acceleration, projectile motion and the effect of air resistance.'
    ),
    know: [
      T('зам, шилжилт, хурдны хэмжээ, хурд, хурдацын утга', 'the meaning of distance, displacement, speed, velocity and acceleration'),
      T('агшин зуурын ба дундаж утгын ялгаа', 'the difference between instantaneous and average values'),
      T('шингэн, хийн эсэргүүцэл шидэгдсэн биед чанарын хувьд хэрхэн нөлөөлөх, эцсийн хурд', 'the qualitative effect of fluid resistance on projectiles, and terminal speed')
    ],
    skills: [
      T('жигд хурдсах хөдөлгөөнд suvat тэгшитгэл хэрэглэх', 'use the suvat equations for uniform acceleration'),
      T('s–t, v–t, a–t графикийг байгуулж, тайлбарлах', 'draw and interpret s–t, v–t and a–t graphs'),
      T('шидэгдсэн биеийн хөдөлгөөнийг тоон аргаар шинжлэх', 'analyse projectile motion quantitatively')
    ],
    sections: [
      {
        id: 'quantities',
        t: T('Хөдөлгөөнийг тодорхойлох хэмжигдэхүүнүүд', 'Quantities that describe motion'),
        blocks: [
          P('Хөдөлгөөнийг вектор хэмжигдэхүүнүүд болох шилжилт, хурд, хурдацаар тодорхойлно. Тэдгээрийн скаляр хос нь зам ба хурдны хэмжээ (speed) юм. Вектор хэмжигдэхүүнийг бүрэн өгөхийн тулд хэмжээ ба чиглэл хоёуланг нь заана.',
            'Motion is described by the vector quantities displacement, velocity and acceleration. Their scalar partners are distance and speed. A vector is only fully stated when both its size and its direction are given.'),
          D(T('Зам', 'Distance'), 'Хоёр цэгийн хооронд бие туулсан замын урт. Скаляр.', 'The length of the path travelled between two points. A scalar.'),
          D(T('Шилжилт', 'Displacement'), 'Эхний байрлалаас эцсийн байрлал руу татсан вектор. Скаляр замаас ялгаатай нь чиглэлтэй.', 'The vector from the initial position to the final position. Unlike distance, it has a direction.'),
          D(T('Байрлал', 'Position'), 'Бие орон зайн аль цэгт байгааг заана. Ихэвчлэн сонгосон эх цэгээс хэмжсэн шилжилтээр илэрхийлнэ.', 'Where an object is in space, usually given as a displacement from a chosen origin.'),
          E(
            [T('Дундаж хурдны хэмжээ (скаляр)', 'Average speed (scalar)'), T('нийт зам / нийт хугацаа', 'total distance / total time')],
            [T('Дундаж хурд (вектор)', 'Average velocity (vector)'), 'v = Δs / Δt'],
            [T('Хурдац (вектор)', 'Acceleration (vector)'), 'a = Δv / Δt']
          ),
          P('Агшин зуурын утга нь маш богино хугацааны интервал дахь утга юм. Графикаас агшин зуурын хурдыг s–t графикийн тухайн цэгт татсан шүргэгчийн налуугаар олно. Дундаж утга нь бүх интервалын турш авсан утга.',
            'An instantaneous value is the value over a vanishingly short time interval. On an s–t graph the instantaneous velocity is the gradient of the tangent at that point. An average value is taken over the whole interval.'),
          L(
            T('Зам, шилжилт: м, км, гэрлийн жил (ly), одон орны нэгж (AU)', 'Distance, displacement: m, km, light year (ly), astronomical unit (AU)'),
            T('Хурд: м/с (m s⁻¹), км/ц', 'Speed, velocity: m s⁻¹, km h⁻¹'),
            T('Хурдац: м/с² (m s⁻²)', 'Acceleration: m s⁻²')
          ),
          TIP('Хурд, шилжилт зэрэг вектор хэмжигдэхүүнийг асуувал хэмжээ болон чиглэлийг хоёуланг нь бичиж байж бүтэн оноо авна.',
            'When a question asks for a vector such as velocity or displacement, give both the magnitude and the direction to earn full marks.'),
          EX(T('Гүйгч 400 м-ийн дугуй замыг 80 с-д нэг тойроод эхэлсэн цэгтээ ирэв. Дундаж хурдны хэмжээ ба дундаж хурдыг ол.',
               'A runner completes one 400 m lap in 80 s and finishes at the start. Find the average speed and the average velocity.'), [
            T('Дундаж хурдны хэмжээ = 400 / 80 = 5.0 м/с', 'Average speed = 400 / 80 = 5.0 m s⁻¹'),
            T('Шилжилт = 0 (эхэлсэн цэгтээ ирсэн) тул дундаж хурд = 0', 'Displacement = 0 (back at the start), so average velocity = 0')
          ])
        ]
      },
      {
        id: 'graphs',
        t: T('Хөдөлгөөний график', 'Motion graphs'),
        blocks: [
          P('Хөдөлгөөнийг зам–хугацаа, хурдны хэмжээ–хугацаа графикаар, вектор хэлбэрээр бол шилжилт–хугацаа, хурд–хугацаа, хурдац–хугацаа графикаар дүрсэлнэ. Вектор графикт тэнхлэг, налуу, талбайн тэмдэг нь чиглэлийг заадаг тул анхааралтай хандана.',
            'Motion can be shown on distance–time and speed–time graphs, or, as vectors, on displacement–time, velocity–time and acceleration–time graphs. On vector graphs the signs of the axes, gradients and areas show direction, so treat them with care.'),
          F('graphs', T('Графикийн налуу ба доорх талбайн утга', 'What the gradient and the area of each graph mean')),
          E(
            [T('s–t графикийн налуу', 'Gradient of s–t'), T('хурд', 'velocity')],
            [T('v–t графикийн налуу', 'Gradient of v–t'), T('хурдац', 'acceleration')],
            [T('v–t графикийн доорх талбай', 'Area under v–t'), T('шилжилт', 'displacement')],
            [T('a–t графикийн доорх талбай', 'Area under a–t'), T('хурдны өөрчлөлт', 'change in velocity')]
          ),
          P('Муруй графикийн тухайн агшин дахь налуу олохдоо тэр цэгт шүргэгч татаж, шүргэгч дээрээс аль болох хол зайтай хоёр цэг (шугамын уртын хагасаас багагүй) уншина. Муруйн доорх талбайг нүд тоолж, нэг нүдний талбайгаар үржүүлж ойролцоогоор олно.',
            'To find the gradient of a curve at an instant, draw a tangent there and read two points on it as far apart as possible (at least half the line). Estimate the area under a curve by counting squares and multiplying by the value of one square.'),
          EX(T('Тайван байдлаас унасан бөмбөгийн v–t график муруй бөгөөд t = 0-ээс 8.0 с хүртэл доор нь ойролцоогоор 28 нүд байна. Нэг нүд нь 1 с × 5 м/с. Бөмбөг хэдэн метр унасан бэ?',
               'A ball falls from rest; its v–t graph is curved and from t = 0 to 8.0 s about 28 squares lie under it. One square is 1 s × 5 m s⁻¹. How far does the ball fall?'), [
            T('Нэг нүд = 1 × 5 = 5 м', 'One square = 1 × 5 = 5 m'),
            T('Зам ≈ 28 × 5 = 140 м', 'Distance ≈ 28 × 5 = 140 m')
          ])
        ]
      },
      {
        id: 'suvat',
        t: T('Жигд хурдсах хөдөлгөөн: suvat тэгшитгэл', 'Uniform acceleration: the suvat equations'),
        blocks: [
          P('Хурдац тогтмол (жигд) үед дөрвөн кинематикийн тэгшитгэл хэрэглэнэ. «Жигд» гэдэг нь тогтмол гэсэн үг: v–t график шулуун байх ёстой. Хурдац өөрчлөгддөг (жишээ нь налуу нь өөрчлөгддөг гулгуур) үед энергийн хадгалалтыг ашиглах хэрэгтэй.',
            'When the acceleration is constant (uniform), four kinematic equations apply. "Uniform" means constant: the v–t graph must be a straight line. If the acceleration changes (for example, a slope of changing angle) use energy conservation instead.'),
          L(
            T('s – шилжилт', 's – displacement'),
            T('u – анхны хурд', 'u – initial velocity'),
            T('v – эцсийн хурд', 'v – final velocity'),
            T('a – хурдац', 'a – acceleration'),
            T('t – хугацаа', 't – time taken')
          ),
          E(
            [T('Хурд', 'Velocity'), 'v = u + at'],
            [T('Шилжилт', 'Displacement'), 's = ut + ½at²'],
            [T('Хугацаагүй', 'No time'), 'v² = u² + 2as'],
            [T('Хурдацгүй', 'No acceleration'), 's = (u + v)t / 2']
          ),
          P('Дэлхийн гадаргын ойролцоо тайван байдлаас унасан, эсвэл босоо дээш/доош шидсэн бие чөлөөт уналтад байна. Агаарын эсэргүүцлийг үл тоовол хурдац нь g ≈ 9.81 м/с², доош чиглэлтэй. g нь гравитацын орны хүчлэгтэй (D.1) холбоотой.',
            'An object dropped from rest, or thrown straight up or down, near the Earth\'s surface is in free fall. Ignoring air resistance its acceleration is g ≈ 9.81 m s⁻² downwards. g is linked to gravitational field strength (D.1).'),
          TIP('Мэдэгдэж байгаа хэмжигдэхүүнээ s, u, v, a, t гэж нэгжтэй нь жагсааж бичээд, хэрэггүй нэг хэмжигдэхүүнгүй тэгшитгэлийг сонго. Эерэг чиглэлээ эхэнд нь тогтоо: удааширч буй бие сөрөг хурдацтай байна.',
            'List what you know as s, u, v, a, t with units, then pick the equation that leaves out the quantity you do not need. Fix a positive direction first: a body that slows down has a negative acceleration.'),
          EX(T('Машин 8.0 с-ийн дотор хурдаа 30 м/с-ээс 14 м/с болтол жигд бууруулав. Хурдац ба туулсан замыг ол.',
               'A car slows uniformly from 30 m s⁻¹ to 14 m s⁻¹ in 8.0 s. Find its acceleration and the distance travelled.'), [
            T('v = u + at → 14 = 30 + 8.0a → a = −2.0 м/с² (сөрөг тул удааширч байна)', 'v = u + at → 14 = 30 + 8.0a → a = −2.0 m s⁻² (negative: slowing down)'),
            T('s = ut + ½at² = 30·8 + ½(−2.0)(8)² = 240 − 64 = 176 м ≈ 180 м', 's = ut + ½at² = 30·8 + ½(−2.0)(8)² = 240 − 64 = 176 m ≈ 180 m')
          ]),
          P('suvat загвар нь хязгаартай: биеийг цэг гэж, хурдацыг тогтмол гэж үздэг. Бодит хөдөлгөөнд эдгээр таамаглал ойролцоо л биелнэ.',
            'The suvat model has limits: it treats the object as a point and the acceleration as constant. In real motion these assumptions are only approximately true.')
        ]
      },
      {
        id: 'projectile',
        t: T('Шидэгдсэн биеийн хөдөлгөөн', 'Projectile motion'),
        blocks: [
          P('Хоёр хэмжээст хөдөлгөөнийг шидэгдсэн биеийн хөдөлгөөн гэнэ. Агаарын эсэргүүцэлгүй үед хэвтээ ба босоо хөдөлгөөн бие биеэсээ үл хамааран явагдах ба траектор нь парабол хэлбэртэй.',
            'Motion in two dimensions is called projectile motion. Without air resistance the horizontal and vertical motions are independent and the path is a parabola.'),
          L(
            T('Анхны хурдыг хэвтээ (u cos θ) ба босоо (u sin θ) бүрэлдэхүүнд задал.', 'Resolve the initial velocity into horizontal (u cos θ) and vertical (u sin θ) components.'),
            T('Чөлөөт уналтын хурдац g зөвхөн босоо бүрэлдэхүүнд үйлчилнэ: босоо чиглэлд suvat хэрэглэнэ.', 'Free-fall acceleration g acts on the vertical component only: use suvat vertically.'),
            T('Хэвтээ хурд өөрчлөгдөхгүй: хэвтээ чиглэлд x = uₓt (тогтмол хурд).', 'The horizontal velocity does not change: use x = uₓt horizontally.'),
            T('Эцэст нь хоёр бүрэлдэхүүнийг векторын нийлбэрээр нэгтгэ: v = √(vₓ² + v_y²), tan α = v_y / vₓ.', 'Finally combine the components as vectors: v = √(vₓ² + v_y²), tan α = v_y / vₓ.')
          ),
          E(
            [T('Оргил цэг', 'At the top'), T('v_y = 0, зөвхөн хэвтээ хурд үлдэнэ', 'v_y = 0, only horizontal velocity remains')],
            [T('Нислэгийн хугацаа (ижил түвшин)', 'Time of flight (same level)'), 't = 2u sin θ / g'],
            [T('Дээд өндөр', 'Maximum height'), 'h = u² sin²θ / 2g'],
            [T('Алс зай (ижил түвшин)', 'Range (same level)'), 'R = u² sin 2θ / g']
          ),
          TIP('Ихэвчлэн дээш чиглэлийг эерэг гэж авдаг тул анхны босоо хурд эерэг, харин g сөрөг (−9.81 м/с²) болно. Олон алхамтай бодлогод завсрын хариуг эрт бүү тойм; зөвхөн эцсийн хариуг зохих оронгийн тоогоор бич.',
            'Up is usually taken as positive, so the initial vertical velocity is positive and g is negative (−9.81 m s⁻²). In multi-step problems do not round intermediate answers; round only the final answer to suitable significant figures.'),
          EX(T('Хөлбөмбөгийг 30 м-ийн зайтай хана давуулан өшиглөв. Бөмбөг 1.5 с-ийн дараа ханын яг дээгүүр, хамгийн өндөр цэгтээ хүрэв. Анхны хурд ба өнцгийг ол (агаарын эсэргүүцэлгүй, g = 9.8 м/с²).',
               'A football is kicked over a wall 30 m away. After 1.5 s it is directly above the wall at its highest point. Find the launch speed and angle (no air resistance, g = 9.8 m s⁻²).'), [
            T('Хэвтээ: uₓ = 30 / 1.5 = 20 м/с (тогтмол)', 'Horizontal: uₓ = 30 / 1.5 = 20 m s⁻¹ (constant)'),
            T('Оргилд v_y = 0: 0 = u_y − 9.8 × 1.5 → u_y = 14.7 м/с', 'At the top v_y = 0: 0 = u_y − 9.8 × 1.5 → u_y = 14.7 m s⁻¹'),
            T('u = √(20² + 14.7²) ≈ 25 м/с', 'u = √(20² + 14.7²) ≈ 25 m s⁻¹'),
            T('θ = tan⁻¹(14.7 / 20) ≈ 36°', 'θ = tan⁻¹(14.7 / 20) ≈ 36°')
          ]),
          P('Шидэгдсэн биеийн хурдтай холбоотой (хугацаа биш) бодлогыг энергийн хадгалалтаар (A.3) бодох нь ихэвчлэн хялбар. Мөн жигд цахилгаан оронд цэнэгтэй бөөм яг ийм параболоор хөдөлдөг (D.3).',
            'Problems about the speed of a projectile (rather than its time of flight) are often easier with energy conservation (A.3). A charged particle in a uniform electric field follows the same kind of parabola (D.3).')
        ]
      },
      {
        id: 'drag',
        t: T('Агаар (шингэн)-ын эсэргүүцлийн нөлөө', 'Effect of air (fluid) resistance'),
        blocks: [
          P('Бие шингэн эсвэл хийгээр хөдлөхөд түүний энерги орчинд шилжиж, хөдөлгөөний эсрэг эсэргүүцлийн (drag) хүч үйлчилнэ. Хурд их байх тусам энэ хүч ихэснэ.',
            'When an object moves through a fluid (liquid or gas), energy is transferred to the fluid and a drag force acts against the motion. The faster the object, the larger the drag.'),
          D(T('Эцсийн (тогтворжсон) хурд', 'Terminal speed'),
            'Доош унаж буй биед дээш чиглэсэн эсэргүүцлийн хүч жинтэйгээ тэнцэх үед тогтох хурд. Энэ үед үйлчлэх хүчний нийлбэр тэг, хурдац тэг болно.',
            'The speed reached when the upward drag on a falling object equals its weight. The resultant force and the acceleration are then zero.'),
          L(
            T('Тодорхой өндрөөс унах хугацаа уртасна.', 'The time to fall a given height increases.'),
            T('Хурдац g-ээс эхлээд тэг хүртэл буурна (эцсийн хурдад хүрэхэд).', 'The acceleration falls from g to zero (when terminal speed is reached).'),
            T('Эцсийн хурд нь биеийн хэмжээ, хэлбэрээс хамаарна.', 'The terminal speed depends on the size and shape of the object.')
          ),
          F('drag', T('45°-д шидсэн биеийн траектор: вакуум ба агаарт', 'Path of a projectile launched at 45°: in a vacuum and in air')),
          P('Агаарын эсэргүүцэлтэй үед шидэгдсэн биеийн:',
            'With air resistance, a projectile has:'),
          L(
            T('алс зай богино, хурд бага болно', 'a shorter range and lower speeds'),
            T('дээд өндөр нам болно', 'a lower maximum height'),
            T('босоо хурдац тогтмол биш болж, хэвтээ чиглэлд удаашрал үүснэ', 'a vertical acceleration that is not constant, and a horizontal deceleration'),
            T('траектор парабол байхаа больж, буух хэсэг нь илүү эгц болно', 'a path that is no longer a parabola – the descent is steeper')
          ),
          TIP('«Агаарын эсэргүүцлийг үл тооцно» гэсэн өгүүлбэрийг хай. IB шалгалтад агаарын эсэргүүцэлтэй тооцоо гардаггүй, харин түүний нөлөөг чанарын хувьд (тоогүйгээр) тайлбарлахыг шаардаж болно.',
            'Look for "assume that air resistance is negligible". You will not calculate with air resistance in the IB exam, but you may be asked to explain its effect qualitatively.')
        ]
      }
    ]
  };
})(window.TH);
