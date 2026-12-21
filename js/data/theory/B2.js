/* B.2 Greenhouse effect – theory notes. */
(function (h) {
  var T = h.T, P = h.P, D = h.D, E = h.E, L = h.L, TIP = h.TIP, EX = h.EX, F = h.F;

  THEORY['B.2'] = {
    t: T('Хүлэмжийн нөлөө', 'Greenhouse effect'),
    intro: T(
      'Дэлхийн уур амьсгал нь Нарнаас ирэх цацраг, Дэлхийн буцааж цацруулах цацраг, агаар мандлын найрлагаас хамаарна. Энэ бүлэгт энергийн тэнцвэр, альбедо, цацруулах чадвар, хүлэмжийн нөлөө ба түүний хүчжилтийг судална.',
      'Earth\'s climate depends on the radiation arriving from the Sun, the radiation Earth sends back out, and the make-up of the atmosphere. This unit covers energy balance, albedo, emissivity, the greenhouse effect and the enhanced greenhouse effect.'
    ),
    know: [
      T('Дэлхийн уур амьсгалын хүрээнд энерги хадгалагдана', 'energy is conserved in the context of Earth\'s climate'),
      T('цацруулах чадвар (emissivity) ба альбедо', 'what emissivity and albedo mean'),
      T('хүлэмжийн нөлөө ба хүчжүүлсэн хүлэмжийн нөлөө', 'the greenhouse effect and the enhanced greenhouse effect'),
      T('гол хүлэмжийн хийнүүд ба тэдгээрийн эх үүсвэр', 'the main greenhouse gases and their origins')
    ],
    skills: [
      T('альбедо, цацруулах чадвар, нарны тогтмол, Дэлхийн дундаж температуртай бодлого бодох', 'solve problems with albedo, emissivity, the solar constant and Earth\'s mean temperature'),
      T('хүлэмжийн нөлөөг резонанс ба молекулын энергийн түвшингээр тайлбарлах', 'explain the greenhouse effect using resonance and molecular energy levels')
    ],
    sections: [
      {
        id: 'solar',
        t: T('Нарны тогтмол ба Дэлхийд ирэх энерги', 'The solar constant and incoming energy'),
        blocks: [
          P('Нарны цацрагийн спектр нь түүний фотосферийн температураар (≈ 5800 K) тодорхойлогдох хар биеийн спектр юм. Нарны цацраг хамгийн их долгионы урт нь ≈ 500 нм (үзэгдэх гэрэл) бөгөөд агаар мандал энэ гэрлийг бараг саадгүй нэвтрүүлдэг.',
            'The Sun\'s spectrum is a black-body spectrum set by the temperature of its photosphere (≈ 5800 K). Its peak is at about 500 nm (visible light), which the atmosphere lets through almost freely.'),
          D(T('Нарны тогтмол S', 'Solar constant S'),
            'Дэлхийн агаар мандлын дээд хилд, цацрагт перпендикуляр 1 м² талбайд ирэх Нарны цацрагийн чадал: S ≈ 1360 W m⁻².',
            'The power of solar radiation arriving per square metre, at right angles to the rays, at the top of Earth\'s atmosphere: S ≈ 1360 W m⁻².'),
          P('Дэлхий цацрагийг πR² талбайтай дискээр «барьж», харин түүнийг 4πR² талбайтай бөмбөрцөг гадаргуу даяар тараана. Тиймээс гадаргын 1 м²-т ногдох дундаж чадал нь S/4 ≈ 340 W m⁻².',
            'Earth intercepts sunlight through a disc of area πR² but spreads it over a sphere of area 4πR². So the average power per square metre of surface is S/4 ≈ 340 W m⁻².'),
          E(
            [T('Дундаж ирэх эрчим', 'Mean incoming intensity'), 'S / 4 ≈ 340 W m⁻²'],
            [T('Нарнаас d зайд', 'At distance d from the Sun'), 'I = L☉ / 4πd²']
          ),
          L(
            T('Шөнө ба өдрийн ээлжлэл, улирлын өөрчлөлт (Дэлхийн тэнхлэгийн хазайлт) нөлөөлнө.', 'Day and night, and the seasons (from the tilt of Earth\'s axis), change the intensity.'),
            T('Агаар мандал цацрагийн нэг хэсгийг шингээж, сарниулна.', 'The atmosphere absorbs and scatters some of the radiation.'),
            T('Үүр, бүрэнхийд цацраг агаар мандлын зузаан давхаргыг туулдаг тул илүү их сарнина.', 'At dawn and dusk the rays cross more atmosphere, so more is scattered and absorbed.')
          ),
          TIP('Нарны фотосферийн температурын утга эх сурвалжаас хамаарч өөр өөр байдаг. Асуултад өгсөн утгыг ашигла.',
            'Values for the Sun\'s surface temperature vary between sources. Always use the value given in the question.')
        ]
      },
      {
        id: 'albedo',
        t: T('Альбедо ба цацруулах чадвар', 'Albedo and emissivity'),
        blocks: [
          D(T('Цацруулах чадвар e (emissivity)', 'Emissivity e'),
            'Биеийн гадаргуугаас цацруулах чадлыг ижил температуртай хар биеийнхтэй харьцуулсан харьцаа. Хар биед e = 1, бодит («саарал») биед 0 < e < 1. Нэгжгүй.',
            'The power radiated by a surface divided by the power a black body at the same temperature would radiate. A black body has e = 1; a real ("grey") body has 0 < e < 1. No unit.'),
          E(
            [T('Саарал биеийн цацраг', 'Radiation from a grey body'), 'L = eσAT⁴'],
            [T('Альбедо', 'Albedo'), T('α = сарнисан чадал / ирсэн чадал', 'α = scattered power / incident power')]
          ),
          D(T('Альбедо α', 'Albedo α'),
            'Гадаргуу эсвэл гаригийн буцааж сарниулсан (ойлгосон) цацрагийн нийт ирсэн цацрагт эзлэх хэсэг. Нэгжгүй, 0-ээс 1-ийн хооронд.',
            'The fraction of incoming radiation that a surface or planet scatters back (reflects). No unit; between 0 and 1.'),
          P('Дэлхийн жилийн дундаж альбедо ≈ 0.3: ирсэн цацрагийн 70% нь шингэж, 30% нь гадаргуу болон агаар мандлаас сарнина. Альбедо нь өргөрөг (Нарны өнцөг), үүлшил, гадаргуугийн төрлөөс (цас, мөс өндөр; ой, далай нам) хамаарна.',
            'Earth\'s annual mean albedo is about 0.3: 70% of the incoming radiation is absorbed and 30% is scattered back by the surface and atmosphere. Albedo depends on latitude (the Sun\'s angle), cloud cover and the type of surface (snow and ice high; forest and ocean low).'),
          EX(T('Гадаргын нэг хэсэгт 450 W m⁻² цацраг ирж, 180 W m⁻² ойж, 270 W m⁻² цацарч байна. Температур нь тогтмол 20 °C. Альбедо ба цацруулах чадварыг ол.',
               'A region of surface receives 450 W m⁻², reflects 180 W m⁻² and radiates 270 W m⁻². Its temperature is steady at 20 °C. Find the albedo and the emissivity.'), [
            T('Ирсэн = ойсон + цацарсан тул температур тогтмол (тэнцвэр)', 'Incoming = reflected + radiated, so the temperature is steady (equilibrium)'),
            T('α = 180 / 450 = 0.40', 'α = 180 / 450 = 0.40'),
            T('e = 270 / (σ × 293⁴) = 270 / 418 ≈ 0.65', 'e = 270 / (σ × 293⁴) = 270 / 418 ≈ 0.65')
          ])
        ]
      },
      {
        id: 'balance',
        t: T('Энергийн тэнцвэр', 'Energy balance'),
        blocks: [
          P('Гаригийн дундаж температур тогтмол байхын тулд шингээсэн чадал нь цацруулсан чадалтай тэнцүү байх ёстой (динамик тэнцвэр).',
            'For a planet\'s mean temperature to stay constant, the power it absorbs must equal the power it radiates (dynamic equilibrium).'),
          E([T('Энергийн тэнцвэрийн тэгшитгэл', 'Energy balance equation'), '(1 − α) · S/4 = eσT⁴']),
          P('Агаар мандалгүй (e = 1) гэж үзвэл: (1 − 0.30) × 340 = σT⁴ → T ≈ 255 K (−18 °C). Бодит дундаж температур ≈ 288 K (15 °C). Энэ 33 K-ийн зөрүүг хүлэмжийн нөлөө үүсгэдэг. e ≈ 0.61 гэж авбал T ≈ 288 K гарна.',
            'With no atmosphere (e = 1): (1 − 0.30) × 340 = σT⁴ → T ≈ 255 K (−18 °C). The real mean temperature is about 288 K (15 °C). The greenhouse effect makes up this 33 K difference; taking e ≈ 0.61 gives T ≈ 288 K.'),
          TIP('Нарны аймгийн өөр биеийн тэнцвэрийн температурыг олохдоо эрчмийг I = L☉/4πd² эсвэл I = (d_Дэлхий/d)² × S-ээр тооцоод, дараа нь мөн 1/4-өөр үржүүлнэ.',
            'For other bodies in the solar system, find the intensity from I = L☉/4πd² or I = (d_Earth/d)² × S, and still multiply by 1/4.'),
          EX(T('Веста гариг Нарнаас 3.5 × 10¹¹ m зайд, альбедо нь 0.42. Дундаж температурыг үнэл (d_Дэлхий = 1.5 × 10¹¹ m, S = 1360 W m⁻², e = 1).',
               'The minor planet Vesta orbits 3.5 × 10¹¹ m from the Sun and has albedo 0.42. Estimate its mean temperature (d_Earth = 1.5 × 10¹¹ m, S = 1360 W m⁻², e = 1).'), [
            T('I = (1.5 / 3.5)² × 1360 ≈ 250 W m⁻²; дундаж = 250 / 4 ≈ 62 W m⁻²', 'I = (1.5 / 3.5)² × 1360 ≈ 250 W m⁻²; mean = 250 / 4 ≈ 62 W m⁻²'),
            T('(1 − 0.42) × 62 = σT⁴', '(1 − 0.42) × 62 = σT⁴'),
            T('T = (36 / 5.67 × 10⁻⁸)^¼ ≈ 160 K', 'T = (36 / 5.67 × 10⁻⁸)^¼ ≈ 160 K')
          ])
        ]
      },
      {
        id: 'greenhouse',
        t: T('Хүлэмжийн нөлөө', 'The greenhouse effect'),
        blocks: [
          P('Дэлхийн температур Нарныхаас хамаагүй нам тул түүний цацрагийн оргил хэт улаан туяа (≈ 10 мкм) хэсэгт байна. Зарим хий энэ хэт улаан туяаг шингээж, энергийг Дэлхий–агаар мандлын системд «барьж» байдаг.',
            'Earth is much cooler than the Sun, so its radiation peaks in the infrared (≈ 10 μm). Some gases absorb this infrared radiation and trap the energy inside the Earth–atmosphere system.'),
          D(T('Хүлэмжийн нөлөө', 'Greenhouse effect'),
            'Агаар мандлын хүлэмжийн хийнүүд Дэлхийн гадаргаас цацарсан хэт улаан туяаг шингээж, бүх чиглэлд (гадарга руу ч) дахин цацруулснаар гадаргуугийн температурыг нэмэгдүүлэх үзэгдэл.',
            'The warming of Earth\'s surface because greenhouse gases absorb infrared radiation emitted by the surface and re-emit it in all directions, including back towards the surface.'),
          L(
            T('Усны уур H₂O – уурших (байгалийн)', 'Water vapour H₂O – evaporation (natural)'),
            T('Нүүрстөрөгчийн давхар исэл CO₂ – түлш шатаах, ой устгах, галт уул', 'Carbon dioxide CO₂ – burning fossil fuels, deforestation, volcanoes'),
            T('Метан CH₄ – мал аж ахуй, будаа тариалалт, хогийн цэг, байгалийн хийн алдагдал', 'Methane CH₄ – livestock, rice paddies, landfill, gas leaks'),
            T('Азотын дутуу исэл N₂O – бордоо, үйлдвэр', 'Dinitrogen monoxide N₂O – fertilisers, industry')
          ),
          D(T('Резонансын тайлбар', 'Resonance explanation'),
            'Хүлэмжийн хийн молекулууд хэт улаан туяаны мужид хэлбэлзлийн өөрийн (резонансын) давтамжтай. Дэлхийн цацрагийн давтамж эдгээртэй таарах тул молекулууд фотоныг резонансаар шингээж, өндөр энергийн түвшинд шилжинэ. Дараа нь энергийг санамсаргүй чиглэлд дахин цацруулна.',
            'Greenhouse-gas molecules have natural (resonant) vibration frequencies in the infrared. These match the frequencies of Earth\'s radiation, so the molecules absorb the photons by resonance and move to higher energy levels. They then re-emit the energy in random directions.'),
          D(T('Хүчжүүлсэн хүлэмжийн нөлөө', 'Enhanced greenhouse effect'),
            'Хүний үйл ажиллагаанаас болж хүлэмжийн хийн агууламж нэмэгдэх нь гарч буй хэт улаан туяаг улам их шингээж, Дэлхийн үр дүнт цацруулах чадварыг бууруулж, дундаж температурыг өсгөх үзэгдэл.',
            'Human activity raises greenhouse-gas concentrations, so more outgoing infrared is absorbed, Earth\'s effective emissivity falls and its mean temperature rises.'),
          L(
            T('Туйлын мөс, цас хайлснаар альбедо буурч, шингээх энерги нэмэгдэнэ (эерэг эргэх холбоо).', 'Polar ice and snow melt, lowering the albedo so more energy is absorbed (positive feedback).'),
            T('Далайн ус дулаарахад уусмал CO₂ ялгарч, агаар мандалд CO₂ улам нэмэгдэнэ (эерэг эргэх холбоо).', 'Warmer oceans release dissolved CO₂, adding more to the atmosphere (positive feedback).'),
            T('Далайн түвшин нэмэгдэж, уур амьсгалын хэв маяг өөрчлөгдөнө.', 'Sea levels rise and weather patterns change.')
          ),
          TIP('«Хүлэмжийн нөлөө» (байгалийн, амьдралд зайлшгүй) ба «хүчжүүлсэн хүлэмжийн нөлөө»-г (хүний үйл ажиллагаанаас үүдэлтэй нэмэлт дулаарал) ялгаж бич.',
            'Distinguish the greenhouse effect (natural and essential for life) from the enhanced greenhouse effect (the extra warming caused by human activity).')
        ]
      }
    ]
  };
})(window.TH);
