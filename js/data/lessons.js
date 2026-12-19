/* Generated from the design canvas. */
window.LESSONS = {
 "themes": {
  "A": {
   "t": {
    "mn": "Орон зай, цаг хугацаа, хөдөлгөөн",
    "en": "Space, time and motion"
   },
   "ids": [
    "A.1",
    "A.2",
    "A.3",
    "A.4",
    "A.5"
   ]
  },
  "B": {
   "t": {
    "mn": "Бодисын бөөмлөг шинж",
    "en": "The particulate nature of matter"
   },
   "ids": [
    "B.1",
    "B.2",
    "B.3",
    "B.4",
    "B.5"
   ]
  },
  "C": {
   "t": {
    "mn": "Долгионы шинж",
    "en": "Wave behaviour"
   },
   "ids": [
    "C.1",
    "C.2",
    "C.3",
    "C.4",
    "C.5"
   ]
  },
  "D": {
   "t": {
    "mn": "Орон",
    "en": "Fields"
   },
   "ids": [
    "D.1",
    "D.2",
    "D.3",
    "D.4"
   ]
  },
  "E": {
   "t": {
    "mn": "Цөмийн ба квант физик",
    "en": "Nuclear and quantum physics"
   },
   "ids": [
    "E.1",
    "E.2",
    "E.3",
    "E.4",
    "E.5"
   ]
  }
 },
 "units": {
  "A.1": {
   "t": {
    "mn": "Кинематик",
    "en": "Kinematics"
   },
   "sim": true,
   "done": 7,
   "featn": 7,
   "quiz": true,
   "start": false,
   "det": {
    "7": {
     "cards": [
      {
       "l": {
        "mn": "Нислэгийн хугацаа",
        "en": "Time of flight"
       },
       "f": "t = 2u · sin θ / g"
      },
      {
       "l": {
        "mn": "Дээд өндөр",
        "en": "Maximum height"
       },
       "f": "h = u² · sin² θ / 2g"
      },
      {
       "l": {
        "mn": "Алс зай (ижил түвшинд)",
        "en": "Range (same level)"
       },
       "f": "R = u² · sin 2θ / g"
      }
     ],
     "exq": {
      "mn": "30 м/с хурдтай, 40° өнцгөөр шидсэн бөмбөгийн алс зай ба дээд өндрийг ол.",
      "en": "A ball is launched at 30 m s⁻¹ at 40° above the horizontal. Find its range and maximum height."
     },
     "exs": [
      {
       "mn": "R = 30² · sin 80° / 9.81 = 90.3 м",
       "en": "R = 30² × sin 80° / 9.81 = 90.3 m"
      },
      {
       "mn": "h = (30 · sin 40°)² / (2 · 9.81) = 19.0 м",
       "en": "h = (30 × sin 40°)² / (2 × 9.81) = 19.0 m"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.4, бодлого 6–12",
      "en": "Homework: Workbook Ch.1 §1.4, questions 6–12"
     },
     "intro": {
      "mn": "Нислэгийн хугацаа, дээд өндөр, алс зай; траекторын тэгш хэм",
      "en": "Time of flight, maximum height, range; symmetry of the trajectory"
     }
    },
    "0": {
     "intro": {
      "mn": "Хөдөлгөөнийг тодорхойлох үндсэн хэмжигдэхүүнүүд: байрлал, зам, шилжилт, хурд, хурдац. Скаляр ба векторыг ялгаж, дундаж ба агшин зуурын утгыг тооцно.",
      "en": "The basic quantities that describe motion: position, distance, displacement, velocity and acceleration. Distinguish scalars from vectors, and average from instantaneous values."
     },
     "cards": [
      {
       "l": {
        "mn": "Дундаж хурдны хэмжээ (speed)",
        "en": "Average speed"
       },
       "f": {
        "mn": "зам / хугацаа",
        "en": "distance / time"
       }
      },
      {
       "l": {
        "mn": "Хурдац",
        "en": "Acceleration"
       },
       "f": "a = Δv / Δt"
      },
      {
       "l": {
        "mn": "Дундаж хурд (velocity)",
        "en": "Average velocity"
       },
       "f": "v = Δs / Δt"
      }
     ],
     "exq": {
      "mn": "Гүйгч 400 м-ийн дугуй замыг 50 с-д бүтэн тойрч, эхэлсэн цэгтээ ирэв. Дундаж хурдны хэмжээ ба дундаж хурдыг ол.",
      "en": "A runner completes one lap of a 400 m track in 50 s and returns to the start. Find the average speed and the average velocity."
     },
     "exs": [
      {
       "mn": "Дундаж хурдны хэмжээ = 400 / 50 = 8 м/с",
       "en": "Average speed = 400 / 50 = 8 m s⁻¹"
      },
      {
       "mn": "Шилжилт = 0 тул дундаж хурд = 0 / 50 = 0 м/с",
       "en": "Displacement = 0, so average velocity = 0 / 50 = 0 m s⁻¹"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.1 (х.2–5) бүрэн",
      "en": "Homework: Workbook Ch.1 §1.1 (pp. 2–5), all questions"
     }
    },
    "1": {
     "cards": [
      {
       "l": {
        "mn": "s–t графикийн налуу",
        "en": "Gradient of s–t"
       },
       "f": "v = Δs / Δt"
      },
      {
       "l": {
        "mn": "v–t графикийн налуу",
        "en": "Gradient of v–t"
       },
       "f": "a = Δv / Δt"
      },
      {
       "l": {
        "mn": "v–t графикийн талбай",
        "en": "Area under v–t"
       },
       "f": "Δs"
      }
     ],
     "exq": {
      "mn": "v–t график: 0–4 с-д 0-ээс 12 м/с хүртэл жигд өсөөд, 4–10 с-д тогтмол. Хурдац ба нийт шилжилтийг ол.",
      "en": "A v–t graph rises uniformly from 0 to 12 m s⁻¹ in 4 s, then stays constant until 10 s. Find the acceleration and the total displacement."
     },
     "exs": [
      {
       "mn": "a = 12 / 4 = 3 м/с²",
       "en": "a = 12 / 4 = 3 m s⁻²"
      },
      {
       "mn": "Δs = ½ · 4 · 12 + 6 · 12 = 96 м",
       "en": "Δs = ½ × 4 × 12 + 6 × 12 = 96 m"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.3, бодлого 1–6",
      "en": "Homework: Workbook Ch.1 §1.3, questions 1–6"
     },
     "intro": {
      "mn": "s–t, v–t, a–t график: налуу ба доорх талбай",
      "en": "s–t, v–t and a–t graphs: gradient and area under the graph"
     }
    },
    "2": {
     "cards": [
      {
       "l": {
        "mn": "Агшин зуурын хурд",
        "en": "Instantaneous velocity"
       },
       "f": {
        "mn": "шүргэгчийн налуу",
        "en": "gradient of tangent"
       }
      },
      {
       "l": {
        "mn": "Налуугийн тодорхой бус байдал",
        "en": "Uncertainty in gradient"
       },
       "f": "Δm = (m_max − m_min) / 2"
      },
      {
       "l": {
        "mn": "Хариуны хэлбэр",
        "en": "Form of the answer"
       },
       "f": "v ± Δv"
      }
     ],
     "exq": {
      "mn": "s–t графикийн t = 3 с цэгт татсан шүргэгч (2 с; 1.5 м) ба (5 с; 10.5 м) цэгийг дайрна. Агшин зуурын хурдыг ол.",
      "en": "The tangent to an s–t graph at t = 3 s passes through (2 s, 1.5 m) and (5 s, 10.5 m). Find the instantaneous velocity."
     },
     "exs": [
      {
       "mn": "Δs = 9.0 м, Δt = 3 с",
       "en": "Δs = 9.0 m, Δt = 3 s"
      },
      {
       "mn": "v = 9.0 / 3 = 3.0 м/с",
       "en": "v = 9.0 / 3 = 3.0 m s⁻¹"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.2, бодлого 1–8",
      "en": "Homework: Workbook Ch.1 §1.2, questions 1–8"
     },
     "intro": {
      "mn": "Шүргэгчийн налуу; error bar-аас v_max, v_min үнэлэх",
      "en": "Tangent gradients; estimating v_max and v_min from error bars"
     }
    },
    "3": {
     "cards": [
      {
       "l": {
        "mn": "Эцсийн хурд",
        "en": "Final velocity"
       },
       "f": "v = u + at"
      },
      {
       "l": {
        "mn": "Шилжилт",
        "en": "Displacement"
       },
       "f": "s = ut + ½at²"
      },
      {
       "l": {
        "mn": "Хугацаа оролцохгүй",
        "en": "Without time"
       },
       "f": "v² = u² + 2as"
      }
     ],
     "exq": {
      "mn": "Машин 20 м/с хурдтай явж байгаад −4 м/с² хурдацтай тоормослов. Зогсох хүртэлх зам ба хугацааг ол.",
      "en": "A car travelling at 20 m s⁻¹ brakes with an acceleration of −4 m s⁻². Find the distance and the time taken to stop."
     },
     "exs": [
      {
       "mn": "v² = u² + 2as → s = 400 / 8 = 50 м",
       "en": "v² = u² + 2as → s = 400 / 8 = 50 m"
      },
      {
       "mn": "v = u + at → t = 20 / 4 = 5 с",
       "en": "v = u + at → t = 20 / 4 = 5 s"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.2 бүрэн (х.6–9)",
      "en": "Homework: Workbook Ch.1 §1.2, all questions (pp. 6–9)"
     },
     "intro": {
      "mn": "Жигд хурдсах хөдөлгөөн; чөлөөт уналт g = 9.81 м/с²",
      "en": "Uniformly accelerated motion; free fall with g = 9.81 m s⁻²"
     }
    },
    "4": {
     "cards": [
      {
       "l": {
        "mn": "Оргилд хүрэх хугацаа",
        "en": "Time to the top"
       },
       "f": "t = u / g"
      },
      {
       "l": {
        "mn": "Нийт нислэгийн хугацаа",
        "en": "Total time of flight"
       },
       "f": "T = 2u / g"
      },
      {
       "l": {
        "mn": "Дээд өндөр",
        "en": "Maximum height"
       },
       "f": "h = u² / 2g"
      }
     ],
     "exq": {
      "mn": "Бөмбөгийг 15 м/с хурдтай эгц дээш шидэв. Дээд өндөр ба нийт нислэгийн хугацааг ол.",
      "en": "A ball is thrown vertically upwards at 15 m s⁻¹. Find the maximum height and the total time of flight."
     },
     "exs": [
      {
       "mn": "h = 15² / (2 · 9.81) = 11.5 м",
       "en": "h = 15² / (2 × 9.81) = 11.5 m"
      },
      {
       "mn": "T = 2 · 15 / 9.81 = 3.06 с",
       "en": "T = 2 × 15 / 9.81 = 3.06 s"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 Exam-style questions 1–4",
      "en": "Homework: Workbook Ch.1 exam-style questions 1–4"
     },
     "intro": {
      "mn": "Оргил цэгт v = 0; нийлмэл бодлого",
      "en": "v = 0 at the top; multi-step problems"
     }
    },
    "5": {
     "cards": [
      {
       "l": {
        "mn": "Чөлөөт уналт",
        "en": "Free fall"
       },
       "f": "s = ½gt²"
      },
      {
       "l": {
        "mn": "s–t² графикийн налуу",
        "en": "Gradient of s–t²"
       },
       "f": "g / 2"
      },
      {
       "l": {
        "mn": "Хүндийн хүчний хурдац",
        "en": "Acceleration of free fall"
       },
       "f": {
        "mn": "g = 2 × налуу",
        "en": "g = 2 × gradient"
       }
      }
     ],
     "exq": {
      "mn": "s–t² графикийн налуу 4.8 м/с² гарав. g-г олж, 9.81 м/с²-тай харьцуул.",
      "en": "The gradient of an s–t² graph is 4.8 m s⁻². Find g and compare it with 9.81 m s⁻²."
     },
     "exs": [
      {
       "mn": "g = 2 · 4.8 = 9.6 м/с²",
       "en": "g = 2 × 4.8 = 9.6 m s⁻²"
      },
      {
       "mn": "Зөрүү = (9.81 − 9.6) / 9.81 = 2%",
       "en": "Difference = (9.81 − 9.6) / 9.81 = 2%"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Туршилтын дэвтэрт өгөгдлийн хүснэгт ба графикаа гүйцээ",
      "en": "Homework: Complete the data table and graph in your lab notebook"
     },
     "intro": {
      "mn": "Tracker видео шинжилгээ, дата логгер; s–t² график",
      "en": "Tracker video analysis, data logger; s–t² graph"
     }
    },
    "6": {
     "cards": [
      {
       "l": {
        "mn": "Хэвтээ чиглэл",
        "en": "Horizontal"
       },
       "f": "x = uₓt"
      },
      {
       "l": {
        "mn": "Босоо чиглэл",
        "en": "Vertical"
       },
       "f": "y = ½gt²"
      },
      {
       "l": {
        "mn": "Унах хугацаа",
        "en": "Time of fall"
       },
       "f": "t = √(2h / g)"
      }
     ],
     "exq": {
      "mn": "1.25 м өндөр ширээний ирмэгээс 3 м/с хурдтай гулссан бөмбөг хэр хол газардах вэ?",
      "en": "A ball rolls off the edge of a table 1.25 m high at 3 m s⁻¹. How far from the table does it land?"
     },
     "exs": [
      {
       "mn": "t = √(2 · 1.25 / 9.81) ≈ 0.5 с",
       "en": "t = √(2 × 1.25 / 9.81) ≈ 0.5 s"
      },
      {
       "mn": "x = 3 · 0.5 = 1.5 м",
       "en": "x = 3 × 0.5 = 1.5 m"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 §1.4, бодлого 1–5 (х.10–14)",
      "en": "Homework: Workbook Ch.1 §1.4, questions 1–5 (pp. 10–14)"
     },
     "intro": {
      "mn": "Хэвтээ ба босоо бүрэлдэхүүн бие даасан",
      "en": "Horizontal and vertical components are independent"
     }
    },
    "8": {
     "cards": [
      {
       "l": {
        "mn": "Энерги хадгалагдах",
        "en": "Conservation of energy"
       },
       "f": "½mu² + mgh = ½mv²"
      },
      {
       "l": {
        "mn": "Босоо бүрэлдэхүүн",
        "en": "Vertical component"
       },
       "f": "v_y = √(2gh)"
      },
      {
       "l": {
        "mn": "Газардах хурд",
        "en": "Landing speed"
       },
       "f": "v² = u² + 2gh"
      }
     ],
     "exq": {
      "mn": "20 м өндөр хаднаас 10 м/с хэвтээ хурдтай шидсэн чулууны газардах хурдыг (а) энергиэр, (б) кинематикээр ол.",
      "en": "A stone is thrown horizontally at 10 m s⁻¹ from a cliff 20 m high. Find its landing speed (a) by energy and (b) by kinematics."
     },
     "exs": [
      {
       "mn": "v² = 10² + 2 · 9.81 · 20 → v = 22.2 м/с",
       "en": "v² = 10² + 2 × 9.81 × 20 → v = 22.2 m s⁻¹"
      },
      {
       "mn": "v_y = 19.8 м/с → v = √(10² + 19.8²) = 22.2 м/с",
       "en": "v_y = 19.8 m s⁻¹ → v = √(10² + 19.8²) = 22.2 m s⁻¹"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 Exam-style 5–8",
      "en": "Homework: Workbook Ch.1 exam-style questions 5–8"
     },
     "intro": {
      "mn": "Кинематик ба энергийн аргыг харьцуулах (A.1 ↔ A.3)",
      "en": "Comparing the kinematic and energy methods (A.1 ↔ A.3)"
     }
    },
    "9": {
     "cards": [
      {
       "l": {
        "mn": "Terminal speed-ийн нөхцөл",
        "en": "Condition for terminal speed"
       },
       "f": {
        "mn": "эсэргүүцлийн хүч = mg",
        "en": "resistive force = mg"
       }
      },
      {
       "l": {
        "mn": "Нийт хүч",
        "en": "Resultant force"
       },
       "f": "ΣF = 0"
      },
      {
       "l": {
        "mn": "Хурдац",
        "en": "Acceleration"
       },
       "f": "a = 0"
      }
     ],
     "exq": {
      "mn": "Агаарын эсэргүүцэлтэй ба эсэргүүцэлгүй траекторыг харьцуул: алс зай, дээд өндөр, газардах өнцөг.",
      "en": "Compare the trajectories with and without air resistance: range, maximum height and landing angle."
     },
     "exs": [
      {
       "mn": "Эсэргүүцэлтэй үед алс зай ба дээд өндөр бага",
       "en": "With air resistance the range and maximum height are smaller"
      },
      {
       "mn": "Траектор тэгш хэмгүй, газардах өнцөг илүү эгц",
       "en": "The path is asymmetric and the landing angle is steeper"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.1 Exam-style 9–10",
      "en": "Homework: Workbook Ch.1 exam-style questions 9–10"
     },
     "intro": {
      "mn": "Траектор, алс зайд үзүүлэх чанарын нөлөө; terminal speed",
      "en": "Qualitative effect on trajectory and range; terminal speed"
     }
    },
    "10": {
     "cards": [
      {
       "l": {
        "mn": "Жигд хурдсах хөдөлгөөн",
        "en": "Uniform acceleration"
       },
       "f": "v² = u² + 2as"
      },
      {
       "l": {
        "mn": "Шилжилт",
        "en": "Displacement"
       },
       "f": "s = ut + ½at²"
      },
      {
       "l": {
        "mn": "Алс зай",
        "en": "Range"
       },
       "f": "R = u² · sin 2θ / g"
      }
     ],
     "exq": {
      "mn": "Paper 1 маягийн асуултуудыг цаг барин бод. Буруу сонголт бүр яагаад татсаныг тайлбарла.",
      "en": "Answer Paper 1 style questions against the clock. Explain why each wrong option was tempting."
     },
     "exs": [
      {
       "mn": "Асуулт бүрт ойролцоогоор 1.5 минут",
       "en": "About 1.5 minutes per question"
      },
      {
       "mn": "Алдаагаа ангил: ойлголт · тооцоо · уншилт",
       "en": "Classify your errors: concept · calculation · reading"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: A.1-ийн бүх дасгалын засвар",
      "en": "Homework: Corrections for all A.1 exercises"
     },
     "intro": {
      "mn": "Paper 1 маягийн 15 асуулт; алдааны шинжилгээ",
      "en": "15 Paper 1 style questions; error analysis"
     }
    }
   },
   "lessons": [
    {
     "t": {
      "mn": "Байрлал, шилжилт, хурд",
      "en": "Position, displacement and velocity"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хөдөлгөөний график",
      "en": "Motion graphs"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Графикийн нийлмэл бодлого",
      "en": "Graph problems with uncertainties"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "suvat тэгшитгэлүүд",
      "en": "The suvat equations"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дээш шидсэн бие",
      "en": "Vertical throw and free fall"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Туршилт 2: Чөлөөт уналтаар g",
      "en": "Practical 2: g by free fall"
     },
     "k": "p"
    },
    {
     "t": {
      "mn": "Хэвтээ шидэлт",
      "en": "Horizontal projection"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Өнцгөөр шидэлт",
      "en": "Projection at an angle"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Шидэлт ба энерги",
      "en": "Projectiles and energy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Шингэний эсэргүүцэл",
      "en": "Fluid resistance"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "A.1 нэгтгэл ба үнэлгээ",
      "en": "A.1 review and assessment"
     },
     "k": "a"
    }
   ]
  },
  "A.2": {
   "t": {
    "mn": "Хүч ба импульс",
    "en": "Forces and momentum"
   },
   "sim": false,
   "done": 0,
   "featn": 5,
   "quiz": true,
   "start": false,
   "det": {
    "5": {
     "n": 5,
     "intro": {
      "mn": "Импульсийг тодорхойлж, Ньютоны II хуулийг импульсээр бичнэ. Хүчний импульс нь импульсийн өөрчлөлттэй тэнцүү бөгөөд F–t графикийн доорх талбайгаар олдоно.",
      "en": "Define momentum and write Newton's second law in terms of it. Impulse equals the change in momentum and is the area under an F–t graph."
     },
     "cards": [
      {
       "l": {
        "mn": "Импульс",
        "en": "Momentum"
       },
       "f": "p = mv"
      },
      {
       "l": {
        "mn": "Ньютоны II хууль",
        "en": "Newton's second law"
       },
       "f": "F = Δp / Δt"
      },
      {
       "l": {
        "mn": "Хүчний импульс",
        "en": "Impulse"
       },
       "f": "J = FΔt = Δp"
      }
     ],
     "exq": {
      "mn": "0.15 кг бөмбөг 30 м/с хурдтай ирж, 20 м/с хурдтай буцаж ойв. Хүрэлцэх хугацаа 0.02 с бол дундаж хүчийг ол.",
      "en": "A 0.15 kg ball arrives at 30 m s⁻¹ and rebounds at 20 m s⁻¹. The contact time is 0.02 s. Find the average force."
     },
     "exs": [
      {
       "mn": "Δp = 0.15 · (20 − (−30)) = 7.5 кг·м/с",
       "en": "Δp = 0.15 × (20 − (−30)) = 7.5 kg m s⁻¹"
      },
      {
       "mn": "F = Δp / Δt = 7.5 / 0.02 = 375 Н",
       "en": "F = Δp / Δt = 7.5 / 0.02 = 375 N"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.4 §4.1–4.2 (х.51–53)",
      "en": "Homework: Workbook Ch.4 §4.1–4.2 (pp. 51–53)"
     }
    },
    "0": {
     "intro": {
      "mn": "FBD; транслацийн тэнцвэр; хүчний нийлбэр",
      "en": "Free-body diagrams; translational equilibrium; resultant force"
     },
     "cards": [
      {
       "l": {
        "mn": "Хүч ба чөлөөт биеийн диаграм",
        "en": "Forces and free-body diagrams"
       },
       "f": "ΣF = 0"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Масс ба жин; налуу гадаргуу дээрх хөдөлгөөн",
      "en": "Mass and weight; motion on an inclined plane"
     },
     "cards": [
      {
       "l": {
        "mn": "Ньютоны I ба II хууль",
        "en": "Newton's first and second laws"
       },
       "f": "ΣF = ma"
      },
      {
       "l": {
        "mn": "Ньютоны I ба II хууль",
        "en": "Newton's first and second laws"
       },
       "f": "W = mg"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Статик ба кинетик үрэлт, Гукийн хууль, шингэний эсэргүүцэл, Архимедийн хүч",
      "en": "Static and dynamic friction, Hooke's law, viscous drag, buoyancy"
     },
     "cards": [
      {
       "l": {
        "mn": "Үрэлт ба бусад хүч",
        "en": "Friction and other forces"
       },
       "f": "F = μN"
      },
      {
       "l": {
        "mn": "Үрэлт ба бусад хүч",
        "en": "Friction and other forces"
       },
       "f": "F = −kx"
      },
      {
       "l": {
        "mn": "Үрэлт ба бусад хүч",
        "en": "Friction and other forces"
       },
       "f": "F = ρVg"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "a–F ба a–1/m хамаарлыг хэмжих",
      "en": "Measuring a against F and a against 1/m"
     },
     "cards": [
      {
       "l": {
        "mn": "Туршилт 3: Ньютоны II хууль",
        "en": "Practical 3: Newton's second law"
       },
       "f": "a ∝ F"
      },
      {
       "l": {
        "mn": "Туршилт 3: Ньютоны II хууль",
        "en": "Practical 3: Newton's second law"
       },
       "f": "a ∝ 1/m"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Үйлчлэл–эсэргүүцлийн хос; холбогдсон биес, Атвудын машин",
      "en": "Action–reaction pairs; connected bodies, the Atwood machine"
     },
     "cards": [
      {
       "l": {
        "mn": "Ньютоны III хууль",
        "en": "Newton's third law"
       },
       "f": "a = (m₁ − m₂)g / (m₁ + m₂)"
      }
     ]
    },
    "6": {
     "intro": {
      "mn": "Харимхай ба уян бус мөргөлдөөн, тэсрэлт; хаалттай систем",
      "en": "Elastic and inelastic collisions, explosions; isolated systems"
     },
     "cards": [
      {
       "l": {
        "mn": "Импульс хадгалагдах хууль",
        "en": "Conservation of momentum"
       },
       "f": {
        "mn": "Σp өмнө = Σp дараа",
        "en": "Σp before = Σp after"
       }
      }
     ]
    },
    "7": {
     "intro": {
      "mn": "Видео шинжилгээгээр импульс ба энергийн хадгалалтыг харьцуулах",
      "en": "Comparing momentum and energy conservation by video analysis"
     },
     "cards": [
      {
       "l": {
        "mn": "Туршилт 4: Мөргөлдөөн",
        "en": "Practical 4: Collisions"
       },
       "f": {
        "mn": "p хадгалагдана, E_k үгүй",
        "en": "p conserved, E_k not"
       }
      }
     ]
    },
    "8": {
     "intro": {
      "mn": "Өнцөг хурд, төвд тэмүүлэх хурдац ба хүч",
      "en": "Angular velocity, centripetal acceleration and force"
     },
     "cards": [
      {
       "l": {
        "mn": "Тойргийн жигд хөдөлгөөн",
        "en": "Uniform circular motion"
       },
       "f": "a = v²/r = ω²r"
      },
      {
       "l": {
        "mn": "Тойргийн жигд хөдөлгөөн",
        "en": "Uniform circular motion"
       },
       "f": "F = mv²/r"
      }
     ]
    },
    "9": {
     "intro": {
      "mn": "Босоо тойрог, хазайлттай зам, конус дүүжин",
      "en": "Vertical circles, banked tracks, the conical pendulum"
     },
     "cards": [
      {
       "l": {
        "mn": "Тойргийн хөдөлгөөний бодлого",
        "en": "Circular motion problems"
       },
       "f": "tan θ = v² / rg"
      }
     ]
    },
    "10": {
     "intro": {
      "mn": "20 Paper 1 асуулт + 45 мин Paper 2",
      "en": "20 Paper 1 questions + 45 min Paper 2"
     },
     "cards": [
      {
       "l": {
        "mn": "Нэгтгэх үнэлгээ 1: A.1–A.2",
        "en": "Summative 1: A.1–A.2"
       },
       "f": {
        "mn": "Нэгтгэх үнэлгээ",
        "en": "Summative"
       }
      }
     ]
    }
   },
   "lessons": [
    {
     "t": {
      "mn": "Хүч ба чөлөөт биеийн диаграм",
      "en": "Forces and free-body diagrams"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Ньютоны I ба II хууль",
      "en": "Newton's first and second laws"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Үрэлт ба бусад хүч",
      "en": "Friction and other forces"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Туршилт 3: Ньютоны II хууль",
      "en": "Practical 3: Newton's second law"
     },
     "k": "p"
    },
    {
     "t": {
      "mn": "Ньютоны III хууль",
      "en": "Newton's third law"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Импульс ба хүчний импульс",
      "en": "Momentum and impulse"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Импульс хадгалагдах хууль",
      "en": "Conservation of momentum"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Туршилт 4: Мөргөлдөөн",
      "en": "Practical 4: Collisions"
     },
     "k": "p"
    },
    {
     "t": {
      "mn": "Тойргийн жигд хөдөлгөөн",
      "en": "Uniform circular motion"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Тойргийн хөдөлгөөний бодлого",
      "en": "Circular motion problems"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Нэгтгэх үнэлгээ 1: A.1–A.2",
      "en": "Summative 1: A.1–A.2"
     },
     "k": "a"
    }
   ]
  },
  "A.3": {
   "t": {
    "mn": "Ажил, энерги, чадал",
    "en": "Work, energy and power"
   },
   "sim": false,
   "done": 0,
   "featn": 3,
   "quiz": true,
   "start": false,
   "det": {
    "3": {
     "n": 3,
     "intro": {
      "mn": "Консерватив хүч үйлчлэх үед механик энерги хадгалагдана. Үрэлттэй бол алдагдсан механик энерги нь үрэлтийн хүчний ажилтай тэнцэнэ.",
      "en": "Mechanical energy is conserved when only conservative forces act. With friction, the mechanical energy lost equals the work done against friction."
     },
     "cards": [
      {
       "l": {
        "mn": "Механик энерги",
        "en": "Mechanical energy"
       },
       "f": "E_k + E_p = const"
      },
      {
       "l": {
        "mn": "Үрэлттэй үед",
        "en": "With friction"
       },
       "f": "ΔE = −F_f · d"
      },
      {
       "l": {
        "mn": "Доод цэгийн хурд",
        "en": "Speed at the bottom"
       },
       "f": "v = √(2gh)"
      }
     ],
     "exq": {
      "mn": "Гулсуурын өндөр 4 м. Үрэлтгүй бол доод цэгт хурд хэд вэ? Бодит хурд 7 м/с бол механик энергийн хэдэн хувь алдагдсан бэ?",
      "en": "A slide is 4 m high. What is the speed at the bottom without friction? If the actual speed is 7 m s⁻¹, what percentage of the mechanical energy was lost?"
     },
     "exs": [
      {
       "mn": "v = √(2 · 9.81 · 4) = 8.9 м/с",
       "en": "v = √(2 × 9.81 × 4) = 8.9 m s⁻¹"
      },
      {
       "mn": "Алдагдал = 1 − 7² / 8.86² = 0.38 = 38%",
       "en": "Loss = 1 − 7² / 8.86² = 0.38 = 38%"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.3 §3.2, бодлого 7–12",
      "en": "Homework: Workbook Ch.3 §3.2, questions 7–12"
     }
    },
    "0": {
     "intro": {
      "mn": "Тогтмол ба хувьсах хүчний ажил; F–s графикийн талбай",
      "en": "Work done by constant and varying forces; area under an F–s graph"
     },
     "cards": [
      {
       "l": {
        "mn": "Ажил",
        "en": "Work"
       },
       "f": "W = Fs"
      },
      {
       "l": {
        "mn": "Ажил",
        "en": "Work"
       },
       "f": "cos θ"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Ажил–энергийн теорем",
      "en": "The work–energy theorem"
     },
     "cards": [
      {
       "l": {
        "mn": "Кинетик энерги",
        "en": "Kinetic energy"
       },
       "f": "E_k = ½mv² = p² / 2m"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Гравитацын ба уян харимхай потенциал энерги",
      "en": "Gravitational and elastic potential energy"
     },
     "cards": [
      {
       "l": {
        "mn": "Потенциал энерги",
        "en": "Potential energy"
       },
       "f": "ΔE_p = mgΔh"
      },
      {
       "l": {
        "mn": "Потенциал энерги",
        "en": "Potential energy"
       },
       "f": "E_H = ½kx²"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Sankey диаграм; эрчим хүчний чанар",
      "en": "Sankey diagrams; energy degradation"
     },
     "cards": [
      {
       "l": {
        "mn": "Чадал ба үр ашиг",
        "en": "Power and efficiency"
       },
       "f": "P = W / t = Fv"
      }
     ]
    },
    "5": {
     "intro": {
      "mn": "Налуу дээрх механик үр ашиг; хүний чадлын хэмжилт",
      "en": "Mechanical efficiency on a ramp; measuring human power"
     },
     "cards": [
      {
       "l": {
        "mn": "Туршилт 5: Үр ашиг ба чадал",
        "en": "Practical 5: Efficiency and power"
       },
       "f": {
        "mn": "η = ашигтай ажил / нийт ажил",
        "en": "η = useful work / total work"
       }
      }
     ]
    },
    "6": {
     "intro": {
      "mn": "Энергийн нягт; салхин сэнсний чадал (B.1, B.2-той холбоо)",
      "en": "Energy density; wind turbine power (links to B.1 and B.2)"
     },
     "cards": [
      {
       "l": {
        "mn": "Эрчим хүчний эх үүсвэр",
        "en": "Energy sources"
       },
       "f": "P = ½ρAv³"
      }
     ]
    },
    "7": {
     "intro": {
      "mn": "Paper 2 маягийн олон хэсэгтэй бодлого; CSP танилцуулга",
      "en": "Multi-part Paper 2 style problems; CSP introduction"
     },
     "cards": [
      {
       "l": {
        "mn": "A.3 нэгтгэл",
        "en": "A.3 review"
       },
       "f": {
        "mn": "Формативе quiz",
        "en": "Formative quiz"
       }
      }
     ]
    },
    "8": {
     "intro": {
      "mn": "Markscheme-ээр хариултаа засах",
      "en": "Marking your own answers against a markscheme"
     },
     "cards": [
      {
       "l": {
        "mn": "Командын нэр томьёоны дадлага",
        "en": "Command terms practice"
       },
       "f": "Explain"
      },
      {
       "l": {
        "mn": "Командын нэр томьёоны дадлага",
        "en": "Command terms practice"
       },
       "f": "Describe"
      },
      {
       "l": {
        "mn": "Командын нэр томьёоны дадлага",
        "en": "Command terms practice"
       },
       "f": "Determine"
      }
     ]
    }
   },
   "lessons": [
    {
     "t": {
      "mn": "Ажил",
      "en": "Work"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Кинетик энерги",
      "en": "Kinetic energy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Потенциал энерги",
      "en": "Potential energy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Энерги хадгалагдах хууль",
      "en": "Conservation of energy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Чадал ба үр ашиг",
      "en": "Power and efficiency"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Туршилт 5: Үр ашиг ба чадал",
      "en": "Practical 5: Efficiency and power"
     },
     "k": "p"
    },
    {
     "t": {
      "mn": "Эрчим хүчний эх үүсвэр",
      "en": "Energy sources"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "A.3 нэгтгэл",
      "en": "A.3 review"
     },
     "k": "a"
    },
    {
     "t": {
      "mn": "Командын нэр томьёоны дадлага",
      "en": "Command terms practice"
     },
     "k": "l"
    }
   ]
  },
  "A.4": {
   "t": {
    "mn": "Хатуу биеийн механик",
    "en": "Rigid body mechanics"
   },
   "sim": false,
   "done": 0,
   "featn": 3,
   "quiz": true,
   "start": false,
   "det": {
    "3": {
     "n": 3,
     "intro": {
      "mn": "ΣF = ma-ийн эргэлтийн адил нь τ = Iα. Инерцийн момент нь эргэлтэд массын үүргийг гүйцэтгэх бөгөөд масс тэнхлэгээс хэр хол тархсанаас хамаарна.",
      "en": "The rotational analogue of ΣF = ma is τ = Iα. Moment of inertia plays the role of mass and depends on how far the mass is from the axis."
     },
     "cards": [
      {
       "l": {
        "mn": "Хүчний момент",
        "en": "Torque"
       },
       "f": "τ = Fr · sin θ"
      },
      {
       "l": {
        "mn": "Эргэлтийн II хууль",
        "en": "Second law for rotation"
       },
       "f": "τ = Iα"
      },
      {
       "l": {
        "mn": "Инерцийн момент",
        "en": "Moment of inertia"
       },
       "f": "I = Σmr²"
      }
     ],
     "exq": {
      "mn": "Инерцийн момент нь 0.50 кг·м² дугуйн ирмэгт (r = 0.20 м) шүргэгчийн дагуу 10 Н хүч үйлчилнэ. Өнцөг хурдац ба тайван байдлаас 3 с-ийн дараах өнцөг хурдыг ол.",
      "en": "A 10 N force acts tangentially at the rim (r = 0.20 m) of a wheel with moment of inertia 0.50 kg m². Find the angular acceleration and the angular velocity 3 s after starting from rest."
     },
     "exs": [
      {
       "mn": "τ = Fr = 10 · 0.20 = 2.0 Н·м → α = τ / I = 4.0 рад/с²",
       "en": "τ = Fr = 10 × 0.20 = 2.0 N m → α = τ / I = 4.0 rad s⁻²"
      },
      {
       "mn": "ω = αt = 4.0 · 3 = 12 рад/с",
       "en": "ω = αt = 4.0 × 3 = 12 rad s⁻¹"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.5 (х.62–75)",
      "en": "Homework: Workbook Ch.5 (pp. 62–75)"
     }
    },
    "0": {
     "intro": {
      "mn": "Хүчний мөр; эргэлтийн тэнцвэр",
      "en": "Moment arm; rotational equilibrium"
     },
     "cards": [
      {
       "l": {
        "mn": "Хүчний момент",
        "en": "Torque"
       },
       "f": "τ = Fr"
      },
      {
       "l": {
        "mn": "Хүчний момент",
        "en": "Torque"
       },
       "f": "sin θ"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Өнцөг шилжилт, өнцөг хурд, өнцөг хурдац; жигд хурдсах эргэлт",
      "en": "Angular displacement, velocity and acceleration; uniformly accelerated rotation"
     },
     "cards": [
      {
       "l": {
        "mn": "Өнцгийн кинематик",
        "en": "Angular kinematics"
       },
       "f": "ω_f = ω_i + αt"
      },
      {
       "l": {
        "mn": "Өнцгийн кинематик",
        "en": "Angular kinematics"
       },
       "f": "θ = ω_i t + ½αt²"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Массын тархалтаас хамаарах нь; цэгэн массын систем",
      "en": "Dependence on mass distribution; systems of point masses"
     },
     "cards": [
      {
       "l": {
        "mn": "Инерцийн момент",
        "en": "Moment of inertia"
       },
       "f": "I = Σmr²"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Хадгалагдах хууль; өнцгийн хүчний импульс",
      "en": "Conservation of angular momentum; angular impulse"
     },
     "cards": [
      {
       "l": {
        "mn": "Өнцгийн импульс",
        "en": "Angular momentum"
       },
       "f": "L = Iω"
      },
      {
       "l": {
        "mn": "Өнцгийн импульс",
        "en": "Angular momentum"
       },
       "f": "ΔL = τΔt"
      }
     ]
    },
    "5": {
     "intro": {
      "mn": "Гулсахгүй өнхрөх бие",
      "en": "Rolling without slipping"
     },
     "cards": [
      {
       "l": {
        "mn": "Эргэлтийн кинетик энерги",
        "en": "Rotational kinetic energy"
       },
       "f": "E_k = ½Iω² = L² / 2I"
      }
     ]
    },
    "6": {
     "intro": {
      "mn": "HL Paper 2 маягийн бодлого",
      "en": "HL Paper 2 style problems"
     },
     "cards": [
      {
       "l": {
        "mn": "A.4 нэгтгэл",
        "en": "A.4 review"
       },
       "f": {
        "mn": "Нэгтгэл",
        "en": "Review"
       }
      }
     ]
    }
   },
   "lessons": [
    {
     "t": {
      "mn": "Хүчний момент",
      "en": "Torque"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Өнцгийн кинематик",
      "en": "Angular kinematics"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Инерцийн момент",
      "en": "Moment of inertia"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Эргэлтийн Ньютоны II хууль",
      "en": "Newton's second law for rotation"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Өнцгийн импульс",
      "en": "Angular momentum"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Эргэлтийн кинетик энерги",
      "en": "Rotational kinetic energy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "A.4 нэгтгэл",
      "en": "A.4 review"
     },
     "k": "a"
    }
   ]
  },
  "A.5": {
   "t": {
    "mn": "Галилейн ба тусгай харьцангуйн онол",
    "en": "Galilean and special relativity"
   },
   "sim": false,
   "done": 0,
   "featn": 4,
   "quiz": true,
   "start": false,
   "det": {
    "4": {
     "n": 4,
     "intro": {
      "mn": "Хөдөлж буй цаг удаан явж, хөдөлж буй биеийн урт хөдөлгөөний чиглэлд богиносно. Хоёуланг нь Лоренцын фактор γ тодорхойлно.",
      "en": "A moving clock runs slow and a moving object is shorter along its direction of motion. Both effects are set by the Lorentz factor γ."
     },
     "cards": [
      {
       "l": {
        "mn": "Лоренцын фактор",
        "en": "Lorentz factor"
       },
       "f": "γ = 1 / √(1 − v²/c²)"
      },
      {
       "l": {
        "mn": "Цаг удаашрах",
        "en": "Time dilation"
       },
       "f": "Δt = γΔt₀"
      },
      {
       "l": {
        "mn": "Урт агших",
        "en": "Length contraction"
       },
       "f": "L = L₀ / γ"
      }
     ],
     "exq": {
      "mn": "Мюон 0.98c хурдтай хөдөлнө. Хувийн дундаж амьдрах хугацаа нь 2.2 мкс бол лабораторийн системд хэд байх вэ?",
      "en": "A muon travels at 0.98c. Its proper mean lifetime is 2.2 μs. What is its mean lifetime in the laboratory frame?"
     },
     "exs": [
      {
       "mn": "γ = 1 / √(1 − 0.98²) = 5.0",
       "en": "γ = 1 / √(1 − 0.98²) = 5.0"
      },
      {
       "mn": "Δt = γΔt₀ = 5.0 · 2.2 = 11 мкс",
       "en": "Δt = γΔt₀ = 5.0 × 2.2 = 11 μs"
      }
     ],
     "hw": {
      "mn": "Гэрийн даалгавар: Workbook Ch.6 (х.76–92)",
      "en": "Homework: Workbook Ch.6 (pp. 76–92)"
     }
    },
    "0": {
     "intro": {
      "mn": "Инерциал тооллын систем; Галилейн хувиргалт",
      "en": "Inertial reference frames; Galilean transformations"
     },
     "cards": [
      {
       "l": {
        "mn": "Тооллын систем ба Галилейн харьцангуй байдал",
        "en": "Reference frames and Galilean relativity"
       },
       "f": "x′ = x − vt"
      },
      {
       "l": {
        "mn": "Тооллын систем ба Галилейн харьцангуй байдал",
        "en": "Reference frames and Galilean relativity"
       },
       "f": "t′ = t"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Харьцангуй хурд; Ньютоны хуулиуд бүх инерциал системд адил",
      "en": "Relative velocity; Newton's laws hold in all inertial frames"
     },
     "cards": [
      {
       "l": {
        "mn": "Галилейн хурд нэмэх дүрэм",
        "en": "Galilean velocity addition"
       },
       "f": "u′ = u − v"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Гэрлийн хурд тогтмол; нэгэн зэрэг байдлын харьцангуй чанар",
      "en": "Constancy of the speed of light; relativity of simultaneity"
     },
     "cards": [
      {
       "l": {
        "mn": "Тусгай харьцангуйн онолын постулатууд",
        "en": "Postulates of special relativity"
       },
       "f": "γ = 1 / √(1 − v²/c²)"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Үйл явдлын координат; релятивист хурд нэмэх дүрэм",
      "en": "Coordinates of events; relativistic velocity addition"
     },
     "cards": [
      {
       "l": {
        "mn": "Лоренцын хувиргалт",
        "en": "Lorentz transformations"
       },
       "f": "x′ = γ(x − vt)"
      }
     ]
    },
    "5": {
     "intro": {
      "mn": "Бүх инерциал ажиглагчид ижил инвариант хэмжигдэхүүн",
      "en": "An invariant quantity, the same for all inertial observers"
     },
     "cards": [
      {
       "l": {
        "mn": "Орон-цагийн интервал",
        "en": "The space–time interval"
       },
       "f": "(Δs)² = (cΔt)² − (Δx)²"
      }
     ]
    },
    "6": {
     "intro": {
      "mn": "Ертөнцийн шугам; нэгэн зэрэг байдал; тэнхлэгийн өнцөг",
      "en": "World lines; simultaneity; the angle of the axes"
     },
     "cards": [
      {
       "l": {
        "mn": "Орон-цагийн диаграм",
        "en": "Space–time diagrams"
       },
       "f": "tan θ = v / c"
      }
     ]
    },
    "7": {
     "intro": {
      "mn": "HL Paper 2 маягийн бодлого",
      "en": "HL Paper 2 style problems"
     },
     "cards": [
      {
       "l": {
        "mn": "A.5 нэгтгэл",
        "en": "A.5 review"
       },
       "f": {
        "mn": "Нэгтгэл",
        "en": "Review"
       }
      }
     ]
    }
   },
   "lessons": [
    {
     "t": {
      "mn": "Тооллын систем ба Галилейн харьцангуй байдал",
      "en": "Reference frames and Galilean relativity"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Галилейн хурд нэмэх дүрэм",
      "en": "Galilean velocity addition"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Тусгай харьцангуйн онолын постулатууд",
      "en": "Postulates of special relativity"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Лоренцын хувиргалт",
      "en": "Lorentz transformations"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цаг удаашрах ба урт агших",
      "en": "Time dilation and length contraction"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Орон-цагийн интервал",
      "en": "The space–time interval"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Орон-цагийн диаграм",
      "en": "Space–time diagrams"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "A.5 нэгтгэл",
      "en": "A.5 review"
     },
     "k": "a"
    }
   ]
  },
  "B.1": {
   "t": {
    "mn": "Дулааны энергийн дамжуулалт",
    "en": "Thermal energy transfers"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Бөөмсийн загвар ба температур",
      "en": "Particle model and temperature"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хувийн дулаан багтаамж ба фазын шилжилт",
      "en": "Specific heat capacity and phase change"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дулаан дамжих гурван арга",
      "en": "Three modes of thermal transfer"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хар биеийн цацраг",
      "en": "Black-body radiation"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Гэрэлтэлт ба харагдах тодрол",
      "en": "Luminosity and apparent brightness"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Бодис бөөмсөөс тогтоно. Кельвины температур нь бөөмсийн дундаж кинетик энергитэй пропорциональ. Дотоод энерги нь бөөмсийн кинетик ба потенциал энергийн нийлбэр.",
      "en": "Matter is made of particles. Kelvin temperature is proportional to the average kinetic energy of the particles. Internal energy is the sum of the particles' kinetic and potential energies."
     },
     "cards": [
      {
       "l": {
        "mn": "Бөөмсийн загвар ба температур",
        "en": "Particle model and temperature"
       },
       "f": "ρ = m / V"
      },
      {
       "l": {
        "mn": "Бөөмсийн загвар ба температур",
        "en": "Particle model and temperature"
       },
       "f": "E_k = (3/2)k_BT"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Температур өөрчлөгдөхөд дулааны хэмжээг хувийн дулаан багтаамжаар тооцно. Фазын шилжилтийн үед температур тогтмол, бөөмсийн потенциал энерги өөрчлөгдөнө.",
      "en": "A temperature change is linked to energy by the specific heat capacity. During a phase change the temperature stays constant while the particles' potential energy changes."
     },
     "cards": [
      {
       "l": {
        "mn": "Хувийн дулаан багтаамж ба фазын шилжилт",
        "en": "Specific heat capacity and phase change"
       },
       "f": "Q = mcΔT"
      },
      {
       "l": {
        "mn": "Хувийн дулаан багтаамж ба фазын шилжилт",
        "en": "Specific heat capacity and phase change"
       },
       "f": "Q = mL"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Дулаан дамжуулал, конвекц, цацраг. Дулаан дамжууллын хурд температурын градиент ба хөндлөн огтлолын талбайгаас хамаарна.",
      "en": "Conduction, convection and radiation. The rate of conduction depends on the temperature gradient and the cross-sectional area."
     },
     "cards": [
      {
       "l": {
        "mn": "Дулаан дамжих гурван арга",
        "en": "Three modes of thermal transfer"
       },
       "f": "ΔQ / Δt = kA ΔT / Δx"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Хар бие туссан бүх цацрагийг шингээж, температураас хамаарсан спектрээр цацруулна. Стефан–Больцманы хууль нийт чадлыг, Вины шилжилтийн хууль оргил долгионы уртыг өгнө.",
      "en": "A black body absorbs all incident radiation and emits a spectrum that depends on its temperature. The Stefan–Boltzmann law gives the total power; Wien's displacement law gives the peak wavelength."
     },
     "cards": [
      {
       "l": {
        "mn": "Хар биеийн цацраг",
        "en": "Black-body radiation"
       },
       "f": "L = σAT⁴"
      },
      {
       "l": {
        "mn": "Хар биеийн цацраг",
        "en": "Black-body radiation"
       },
       "f": "λ_max T = 2.9 × 10⁻³ m K"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Одны харагдах тодрол нь гэрэлтэлт ба ажиглагч хүртэлх зайнаас хамаарна.",
      "en": "The apparent brightness of a star depends on its luminosity and its distance from the observer."
     },
     "cards": [
      {
       "l": {
        "mn": "Гэрэлтэлт ба харагдах тодрол",
        "en": "Luminosity and apparent brightness"
       },
       "f": "b = L / 4πd²"
      }
     ]
    }
   }
  },
  "B.2": {
   "t": {
    "mn": "Хүлэмжийн нөлөө",
    "en": "Greenhouse effect"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Энергийн тэнцвэр",
      "en": "Energy balance"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Альбедо ба цацруулах чадвар",
      "en": "Albedo and emissivity"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Нарны тогтмол",
      "en": "The solar constant"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хүлэмжийн хий",
      "en": "Greenhouse gases"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хүчжсэн хүлэмжийн нөлөө",
      "en": "The enhanced greenhouse effect"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Гарагийн шингээх ба цацруулах чадал тэнцэхэд гараг тэнцвэрт температурт хүрнэ.",
      "en": "A planet reaches its equilibrium temperature when the power it absorbs equals the power it radiates."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Альбедо нь сарнисан нийт чадлыг туссан нийт чадалд харьцуулсан харьцаа. Цацруулах чадвар нь биеийн цацруулах чадлыг ижил температуртай хар биеийнхтэй харьцуулна.",
      "en": "Albedo is the ratio of total scattered power to total incident power. Emissivity compares the power a body radiates with that of a black body at the same temperature."
     },
     "cards": [
      {
       "l": {
        "mn": "Альбедо ба цацруулах чадвар",
        "en": "Albedo and emissivity"
       },
       "f": "albedo = P_scattered / P_incident"
      },
      {
       "l": {
        "mn": "Альбедо ба цацруулах чадвар",
        "en": "Albedo and emissivity"
       },
       "f": "e = P / σAT⁴"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Дэлхийн тойрог замын зайд нарны цацрагийн эрчим S. Дэлхий бөмбөрцөг тул гадаргад ноогдох дундаж эрчим S / 4.",
      "en": "S is the intensity of solar radiation at the Earth's orbital distance. Because the Earth is a sphere, the mean intensity over its surface is S / 4."
     },
     "cards": [
      {
       "l": {
        "mn": "Нарны тогтмол",
        "en": "The solar constant"
       },
       "f": "S ≈ 1.36 × 10³ W m⁻²"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "CH₄, H₂O, CO₂, N₂O нь хэт улаан туяаг шингээж бүх чиглэлд дахин цацруулна. Шингээлт нь молекулын энергийн түвшин ба хэлбэлзлийн резонанстай холбоотой.",
      "en": "CH₄, H₂O, CO₂ and N₂O absorb infrared radiation and re-emit it in all directions. The absorption is linked to molecular energy levels and to resonance."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Чулуужсан түлш шатаах зэрэг хүний үйл ажиллагаа хүлэмжийн хийн агууламжийг нэмэгдүүлж, Дэлхийн энергийн тэнцвэрийг өөрчилнө.",
      "en": "Human activity such as burning fossil fuels raises the concentration of greenhouse gases and shifts the Earth's energy balance."
     },
     "cards": []
    }
   }
  },
  "B.3": {
   "t": {
    "mn": "Хийн хуулиуд",
    "en": "Gas laws"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Даралт ба бодисын хэмжээ",
      "en": "Pressure and amount of substance"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хийн хуулиуд",
      "en": "The gas laws"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Кинетик загвар",
      "en": "The kinetic model"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Идеал хийн дотоод энерги",
      "en": "Internal energy of an ideal gas"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Бодит хий",
      "en": "Real gases"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Даралт нь нэгж талбайд перпендикуляр үйлчлэх хүч. Бодисын хэмжээг молиор хэмжинэ.",
      "en": "Pressure is the force acting normally per unit area. Amount of substance is measured in moles."
     },
     "cards": [
      {
       "l": {
        "mn": "Даралт ба бодисын хэмжээ",
        "en": "Pressure and amount of substance"
       },
       "f": "P = F / A"
      },
      {
       "l": {
        "mn": "Даралт ба бодисын хэмжээ",
        "en": "Pressure and amount of substance"
       },
       "f": "n = N / N_A"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Бойл, Шарль, Гей-Люссакийн туршлагын хуулиуд нэгдэж идеал хийн төлөвийн тэгшитгэл болно.",
      "en": "The empirical laws of Boyle, Charles and Gay-Lussac combine into the ideal gas equation of state."
     },
     "cards": [
      {
       "l": {
        "mn": "Хийн хуулиуд",
        "en": "The gas laws"
       },
       "f": "PV / T = const"
      },
      {
       "l": {
        "mn": "Хийн хуулиуд",
        "en": "The gas laws"
       },
       "f": "PV = nRT = Nk_BT"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Идеал хийн бөөмс цэгэн, харилцан үйлчлэлгүй, харимхай мөргөлдөнө. Даралт нь бөөмс савны хананд мөргөхөд үүснэ.",
      "en": "Ideal gas particles are point-like, do not interact and collide elastically. Pressure arises from particles colliding with the container walls."
     },
     "cards": [
      {
       "l": {
        "mn": "Кинетик загвар",
        "en": "The kinetic model"
       },
       "f": "P = ⅓ρv²"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Нэг атомт идеал хийн дотоод энерги нь зөвхөн бөөмсийн кинетик энерги бөгөөд температураас л хамаарна.",
      "en": "The internal energy of an ideal monatomic gas is purely the kinetic energy of its particles and depends only on temperature."
     },
     "cards": [
      {
       "l": {
        "mn": "Идеал хийн дотоод энерги",
        "en": "Internal energy of an ideal gas"
       },
       "f": "U = (3/2)Nk_BT = (3/2)nRT"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Бодит хий бага даралт, өндөр температур, бага нягттай үед идеал хийтэй ойролцоо байна.",
      "en": "A real gas behaves like an ideal gas at low pressure, high temperature and low density."
     },
     "cards": []
    }
   }
  },
  "B.4": {
   "t": {
    "mn": "Термодинамик",
    "en": "Thermodynamics"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Термодинамикийн I хууль",
      "en": "First law of thermodynamics"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Термодинамик процессууд",
      "en": "Thermodynamic processes"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Энтропи",
      "en": "Entropy"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Термодинамикийн II хууль",
      "en": "Second law of thermodynamics"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дулааны машин",
      "en": "Heat engines"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Системд өгсөн дулаан дотоод энергийг өөрчилж, системийн гүйцэтгэх ажилд зарцуулагдана. Тогтмол даралтад хийн ажил W = PΔV.",
      "en": "Thermal energy supplied to a system changes its internal energy and does work. At constant pressure the work done by a gas is W = PΔV."
     },
     "cards": [
      {
       "l": {
        "mn": "Термодинамикийн I хууль",
        "en": "First law of thermodynamics"
       },
       "f": "Q = ΔU + W"
      },
      {
       "l": {
        "mn": "Термодинамикийн I хууль",
        "en": "First law of thermodynamics"
       },
       "f": "W = PΔV"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Изотерм (T тогтмол), изобар (P тогтмол), изохор (V тогтмол), адиабат (Q = 0). P–V диаграмын доорх талбай ажилтай тэнцэнэ.",
      "en": "Isothermal (constant T), isobaric (constant P), isovolumetric (constant V) and adiabatic (Q = 0). The area under a P–V diagram equals the work done."
     },
     "cards": [
      {
       "l": {
        "mn": "Термодинамик процессууд",
        "en": "Thermodynamic processes"
       },
       "f": "PV^(5/3) = const"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Энтропи нь системийн эмх замбараагүй байдлын хэмжүүр. Макро түвшинд дулаан ба температураар, микро түвшинд микротөлөвийн тоогоор тодорхойлогдоно.",
      "en": "Entropy measures the disorder of a system. Macroscopically it is defined through heat and temperature, microscopically through the number of microstates."
     },
     "cards": [
      {
       "l": {
        "mn": "Энтропи",
        "en": "Entropy"
       },
       "f": "ΔS = ΔQ / T"
      },
      {
       "l": {
        "mn": "Энтропи",
        "en": "Entropy"
       },
       "f": "S = k_B ln Ω"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Тусгаарлагдсан системийн энтропи буурахгүй. Дулаан аяндаа хүйтэн биеэс халуун бие рүү шилжихгүй.",
      "en": "The entropy of an isolated system never decreases. Thermal energy does not flow spontaneously from a colder to a hotter body."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Дулааны машин халуун эх үүсвэрээс дулаан авч, нэг хэсгийг ажил болгож, үлдсэнийг хүйтэн эх үүсвэрт өгнө. Карногийн цикл хамгийн их боломжит үр ашгийг тодорхойлно.",
      "en": "A heat engine takes thermal energy from a hot reservoir, converts part into work and rejects the rest to a cold reservoir. The Carnot cycle sets the maximum possible efficiency."
     },
     "cards": [
      {
       "l": {
        "mn": "Дулааны машин",
        "en": "Heat engines"
       },
       "f": "η = W / Q_h"
      },
      {
       "l": {
        "mn": "Дулааны машин",
        "en": "Heat engines"
       },
       "f": "η_Carnot = 1 − T_c / T_h"
      }
     ]
    }
   }
  },
  "B.5": {
   "t": {
    "mn": "Гүйдэл ба хэлхээ",
    "en": "Current and circuits"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Гүйдэл ба потенциалын ялгавар",
      "en": "Current and potential difference"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Эсэргүүцэл",
      "en": "Resistance"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цахилгаан чадал",
      "en": "Electrical power"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цуваа ба зэрэгцээ холболт",
      "en": "Series and parallel circuits"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "ЦХХ ба дотоод эсэргүүцэл",
      "en": "Emf and internal resistance"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Гүйдэл нь цэнэгийн урсах хурд. Потенциалын ялгавар нь хоёр цэгийн хооронд нэгж цэнэгийг зөөхөд гүйцэтгэх ажил.",
      "en": "Current is the rate of flow of charge. Potential difference is the work done per unit charge in moving charge between two points."
     },
     "cards": [
      {
       "l": {
        "mn": "Гүйдэл ба потенциалын ялгавар",
        "en": "Current and potential difference"
       },
       "f": "I = Δq / Δt"
      },
      {
       "l": {
        "mn": "Гүйдэл ба потенциалын ялгавар",
        "en": "Current and potential difference"
       },
       "f": "V = W / q"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Ом дамжуулагчид гүйдэл хүчдэлтэй шууд пропорциональ; улайсах чийдэн, диод, термистор зэрэг нь ом бус. Утасны эсэргүүцэл урт, хөндлөн огтлол, материалаас хамаарна.",
      "en": "For an ohmic conductor current is proportional to potential difference; filament lamps, diodes and thermistors are non-ohmic. The resistance of a wire depends on its length, cross-section and material."
     },
     "cards": [
      {
       "l": {
        "mn": "Эсэргүүцэл",
        "en": "Resistance"
       },
       "f": "R = V / I"
      },
      {
       "l": {
        "mn": "Эсэргүүцэл",
        "en": "Resistance"
       },
       "f": "ρ = RA / L"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Резисторт ялгарах чадлыг гүйдэл, хүчдэл, эсэргүүцлийн аль хоёроор нь илэрхийлж болно.",
      "en": "The power dissipated in a resistor can be written with any two of current, potential difference and resistance."
     },
     "cards": [
      {
       "l": {
        "mn": "Цахилгаан чадал",
        "en": "Electrical power"
       },
       "f": "P = IV = I²R = V² / R"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Цуваа холболтод гүйдэл ижил, хүчдэл хуваагдана. Зэрэгцээ холболтод хүчдэл ижил, гүйдэл хуваагдана.",
      "en": "In series the current is the same and the potential difference is shared. In parallel the potential difference is the same and the current is shared."
     },
     "cards": [
      {
       "l": {
        "mn": "Цуваа ба зэрэгцээ холболт",
        "en": "Series and parallel circuits"
       },
       "f": "R_s = R₁ + R₂ + …"
      },
      {
       "l": {
        "mn": "Цуваа ба зэрэгцээ холболт",
        "en": "Series and parallel circuits"
       },
       "f": "1 / R_p = 1 / R₁ + 1 / R₂ + …"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Үүсгүүрийн цахилгаан хөдөлгөгч хүч нь нэгж цэнэгт өгөх энерги. Дотоод эсэргүүцлээс болж гүйдэл ихсэх тусам гаралтын хүчдэл буурна.",
      "en": "The emf of a cell is the energy supplied per unit charge. Because of internal resistance the terminal potential difference falls as the current rises."
     },
     "cards": [
      {
       "l": {
        "mn": "ЦХХ ба дотоод эсэргүүцэл",
        "en": "Emf and internal resistance"
       },
       "f": "ε = I(R + r)"
      }
     ]
    }
   }
  },
  "C.1": {
   "t": {
    "mn": "Гармоник хэлбэлзэл",
    "en": "Simple harmonic motion"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Гармоник хэлбэлзлийн нөхцөл",
      "en": "Condition for simple harmonic motion"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Үе, давтамж, өнцөг давтамж",
      "en": "Period, frequency and angular frequency"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Пүршин ба математик дүүжин",
      "en": "Mass–spring system and simple pendulum"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Энергийн хувирал",
      "en": "Energy changes"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хэлбэлзлийн тэгшитгэл (HL)",
      "en": "Equations of SHM (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Хурдац нь тэнцвэрийн байрлалаас хазайсан шилжилттэй пропорциональ бөгөөд үргэлж тэнцвэрийн байрлал руу чиглэнэ.",
      "en": "The acceleration is proportional to the displacement from equilibrium and always directed towards the equilibrium position."
     },
     "cards": [
      {
       "l": {
        "mn": "Гармоник хэлбэлзлийн нөхцөл",
        "en": "Condition for simple harmonic motion"
       },
       "f": "a = −ω²x"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Үе нь нэг бүтэн хэлбэлзлийн хугацаа, давтамж нь нэгж хугацаан дахь хэлбэлзлийн тоо. Үе далайцаас хамаарахгүй.",
      "en": "The period is the time for one complete oscillation; the frequency is the number of oscillations per unit time. The period does not depend on the amplitude."
     },
     "cards": [
      {
       "l": {
        "mn": "Үе, давтамж, өнцөг давтамж",
        "en": "Period, frequency and angular frequency"
       },
       "f": "T = 1 / f = 2π / ω"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Пүршин дүүжингийн үе масс ба хатуулгаас, математик дүүжингийн үе урт ба g-ээс хамаарна.",
      "en": "The period of a mass–spring system depends on mass and spring constant; that of a simple pendulum on length and g."
     },
     "cards": [
      {
       "l": {
        "mn": "Пүршин ба математик дүүжин",
        "en": "Mass–spring system and simple pendulum"
       },
       "f": "T = 2π√(m / k)"
      },
      {
       "l": {
        "mn": "Пүршин ба математик дүүжин",
        "en": "Mass–spring system and simple pendulum"
       },
       "f": "T = 2π√(L / g)"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Хэлбэлзлийн явцад кинетик ба потенциал энерги харилцан шилжиж, унтралтгүй үед нийт энерги тогтмол байна.",
      "en": "Kinetic and potential energy interchange during an oscillation; without damping the total energy is constant."
     },
     "cards": [
      {
       "l": {
        "mn": "Энергийн хувирал",
        "en": "Energy changes"
       },
       "f": "E_T = ½mω²x₀²  (HL)"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Шилжилт хугацаанаас синусоидоор хамаарна; фазын өнцөг анхны нөхцөлийг тодорхойлно.",
      "en": "Displacement varies sinusoidally with time; the phase angle fixes the initial conditions."
     },
     "cards": [
      {
       "l": {
        "mn": "Хэлбэлзлийн тэгшитгэл (HL)",
        "en": "Equations of SHM (HL)"
       },
       "f": "x = x₀ sin(ωt + φ)"
      },
      {
       "l": {
        "mn": "Хэлбэлзлийн тэгшитгэл (HL)",
        "en": "Equations of SHM (HL)"
       },
       "f": "v = ±ω√(x₀² − x²)"
      }
     ]
    }
   }
  },
  "C.2": {
   "t": {
    "mn": "Долгионы загвар",
    "en": "Wave model"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Тархах долгион",
      "en": "Travelling waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хөндлөн ба тууш долгион",
      "en": "Transverse and longitudinal waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дууны долгион",
      "en": "Sound waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цахилгаан соронзон долгион",
      "en": "Electromagnetic waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Механик ба цахилгаан соронзон долгионы ялгаа",
      "en": "Mechanical versus electromagnetic waves"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Долгион орчны бодисыг зөөхгүйгээр энерги дамжуулна. Долгионы хурд, давтамж, долгионы уртыг долгионы тэгшитгэл холбоно.",
      "en": "A wave transfers energy without transferring the matter of the medium. Wave speed, frequency and wavelength are linked by the wave equation."
     },
     "cards": [
      {
       "l": {
        "mn": "Тархах долгион",
        "en": "Travelling waves"
       },
       "f": "v = fλ = λ / T"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Хөндлөн долгионд бөөмс тархах чиглэлд перпендикуляр, тууш долгионд параллель хэлбэлзэнэ.",
      "en": "In a transverse wave the particles oscillate perpendicular to the direction of travel; in a longitudinal wave, parallel to it."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Дуу нь тууш механик долгион бөгөөд тархахдаа орчин шаардана. Нягтрал ба сийрэгжилтийн дараалал хэлбэрээр тарна.",
      "en": "Sound is a longitudinal mechanical wave and needs a medium. It travels as a series of compressions and rarefactions."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Хөндлөн долгион; вакуумд бүгд ижил c хурдтай тарна. Спектр нь радио долгионоос гамма цацраг хүртэл үргэлжилнэ.",
      "en": "Transverse waves that all travel at the same speed c in a vacuum. The spectrum runs from radio waves to gamma rays."
     },
     "cards": [
      {
       "l": {
        "mn": "Цахилгаан соронзон долгион",
        "en": "Electromagnetic waves"
       },
       "f": "c = 3.00 × 10⁸ m s⁻¹"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Механик долгион орчин шаардана; цахилгаан соронзон долгион вакуумд ч тарна.",
      "en": "Mechanical waves need a medium; electromagnetic waves can also travel through a vacuum."
     },
     "cards": []
    }
   }
  },
  "C.3": {
   "t": {
    "mn": "Долгионы үзэгдлүүд",
    "en": "Wave phenomena"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Ойлт ба хугарал",
      "en": "Reflection and refraction"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дифракц",
      "en": "Diffraction"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Суперпозиц ба интерференц",
      "en": "Superposition and interference"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Юнгийн хоёр ангархайн туршилт",
      "en": "Young's double-slit experiment"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Нэг ангархай ба дифракцын тор (HL)",
      "en": "Single slit and diffraction grating (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Долгион хоёр орчны зааг дээр ойж, хугарна. Снеллийн хууль тусгалын ба хугарлын өнцгийг холбоно. Нягт орчноос сийрэг орчин руу критик өнцгөөс их өнцгөөр тусвал бүрэн дотоод ойлт болно.",
      "en": "Waves reflect and refract at a boundary between two media. Snell's law links the angles of incidence and refraction. Going from a denser to a less dense medium beyond the critical angle gives total internal reflection."
     },
     "cards": [
      {
       "l": {
        "mn": "Ойлт ба хугарал",
        "en": "Reflection and refraction"
       },
       "f": "n₁ / n₂ = sin θ₂ / sin θ₁ = v₂ / v₁"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Долгион ангархай эсвэл саадын ирмэгээр өнгөрөхдөө тойрч тарна. Ангархайн өргөн долгионы урттай ойролцоо үед хамгийн тод ажиглагдана.",
      "en": "Waves spread out when they pass through an aperture or round an obstacle. The effect is greatest when the aperture width is close to the wavelength."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Хоёр долгион давхцахад шилжилтүүд нь нэмэгдэнэ. Когерент үүсгүүрийн зам хоорондын ялгаа nλ бол хүчжих, (n + ½)λ бол сулрах интерференц болно.",
      "en": "When two waves meet their displacements add. For coherent sources a path difference of nλ gives constructive, and (n + ½)λ destructive, interference."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Хоёр ангархайгаар өнгөрсөн гэрэл дэлгэц дээр тэнцүү зайтай зурвас үүсгэнэ; гэрлийн долгионлог шинжийн нотолгоо.",
      "en": "Light through two slits produces equally spaced fringes on a screen — evidence for the wave nature of light."
     },
     "cards": [
      {
       "l": {
        "mn": "Юнгийн хоёр ангархайн туршилт",
        "en": "Young's double-slit experiment"
       },
       "f": "s = λD / d"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Нэг ангархайн дифракцын зураг хоёр ангархайн интерференцийн зургийг хэлбэржүүлнэ. Дифракцын тор хурц, тод максимум өгнө.",
      "en": "The single-slit diffraction pattern modulates the double-slit interference pattern. A diffraction grating gives sharp, bright maxima."
     },
     "cards": [
      {
       "l": {
        "mn": "Нэг ангархай ба дифракцын тор (HL)",
        "en": "Single slit and diffraction grating (HL)"
       },
       "f": "θ = λ / b"
      },
      {
       "l": {
        "mn": "Нэг ангархай ба дифракцын тор (HL)",
        "en": "Single slit and diffraction grating (HL)"
       },
       "f": "nλ = d sin θ"
      }
     ]
    }
   }
  },
  "C.4": {
   "t": {
    "mn": "Тогтонги долгион ба резонанс",
    "en": "Standing waves and resonance"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Тогтонги долгион",
      "en": "Standing waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Утас дээрх гармоникууд",
      "en": "Harmonics on a string"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хоолой дахь тогтонги долгион",
      "en": "Standing waves in pipes"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Резонанс",
      "en": "Resonance"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Унтралт",
      "en": "Damping"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Эсрэг чиглэлд тарах ижил давтамж, далайцтай хоёр долгионы суперпозицоор үүснэ. Зангилаанд шилжилт үргэлж тэг, гүдгэрт далайц хамгийн их.",
      "en": "Formed by the superposition of two identical waves travelling in opposite directions. At nodes the displacement is always zero; at antinodes the amplitude is greatest."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Хоёр үзүүр нь бэхлэгдсэн утсанд бүхэл тооны хагас долгион багтана.",
      "en": "A string fixed at both ends holds a whole number of half-wavelengths."
     },
     "cards": [
      {
       "l": {
        "mn": "Утас дээрх гармоникууд",
        "en": "Harmonics on a string"
       },
       "f": "λ_n = 2L / n"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Нээлттэй үзүүрт гүдгэр, хаалттай үзүүрт зангилаа үүснэ. Нэг үзүүр хаалттай хоолойд зөвхөн сондгой гармоник байна.",
      "en": "An open end is an antinode and a closed end a node. A pipe closed at one end supports only odd harmonics."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Албадан хэлбэлзүүлэх давтамж системийн хувийн давтамжтай тэнцэхэд далайц огцом өснө.",
      "en": "When the driving frequency matches the natural frequency of a system the amplitude rises sharply."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Унтралт энергийг сарниулж далайцыг бууруулна: бага, критик, хэт унтралт. Унтралт ихсэхэд резонансын оргил намсаж өргөснө.",
      "en": "Damping dissipates energy and reduces the amplitude: light, critical and heavy damping. More damping makes the resonance peak lower and broader."
     },
     "cards": []
    }
   }
  },
  "C.5": {
   "t": {
    "mn": "Доплерын эффект",
    "en": "Doppler effect"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Доплерын эффект",
      "en": "The Doppler effect"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Долгионы фронтын зураг",
      "en": "Wavefront diagrams"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Гэрлийн Доплерын эффект",
      "en": "Doppler effect for light"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хэрэглээ",
      "en": "Applications"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Дууны Доплерын тэгшитгэл (HL)",
      "en": "Doppler equations for sound (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Үүсгүүр ба ажиглагч харьцангуй хөдлөхөд ажиглагдах давтамж өөрчлөгдөнө: ойртоход өсөж, холдоход буурна.",
      "en": "When a source and an observer move relative to each other the observed frequency changes: higher when approaching, lower when receding."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Хөдөлж буй үүсгүүрийн өмнө долгионы фронтууд шахагдаж, ард нь сийрэгжинэ.",
      "en": "Wavefronts bunch up ahead of a moving source and spread out behind it."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Үүсгүүрийн хурд гэрлийн хурдаас хамаагүй бага үед давтамжийн харьцангуй өөрчлөлт v / c-тэй ойролцоо. Холдож буй үүсгүүр улаан, ойртож буй нь хөх шилжилттэй.",
      "en": "When the source speed is much less than c the fractional change in frequency is about v / c. A receding source is redshifted, an approaching one blueshifted."
     },
     "cards": [
      {
       "l": {
        "mn": "Гэрлийн Доплерын эффект",
        "en": "Doppler effect for light"
       },
       "f": "Δf / f = Δλ / λ ≈ v / c"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Одод, галактикийн хөдөлгөөн ба эргэлтийг хэмжих, цусны урсгалын хурдыг хэмжих, радар.",
      "en": "Measuring the motion and rotation of stars and galaxies, measuring blood-flow speed, radar."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Хөдөлгөөнт үүсгүүр ба хөдөлгөөнт ажиглагчийн тохиолдлыг тус тусад нь тооцно.",
      "en": "The moving-source and moving-observer cases are treated separately."
     },
     "cards": [
      {
       "l": {
        "mn": "Дууны Доплерын тэгшитгэл (HL)",
        "en": "Doppler equations for sound (HL)"
       },
       "f": "f′ = f v / (v ± uₛ)"
      },
      {
       "l": {
        "mn": "Дууны Доплерын тэгшитгэл (HL)",
        "en": "Doppler equations for sound (HL)"
       },
       "f": "f′ = f (v ± u_o) / v"
      }
     ]
    }
   }
  },
  "D.1": {
   "t": {
    "mn": "Гравитацын орон",
    "en": "Gravitational fields"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Кеплерийн хуулиуд",
      "en": "Kepler's laws"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Бүх ертөнцийн таталцлын хууль",
      "en": "Newton's law of gravitation"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Гравитацын орны хүчлэг",
      "en": "Gravitational field strength"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Тойрог замын хөдөлгөөн",
      "en": "Orbital motion"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Потенциал ба энерги (HL)",
      "en": "Potential and energy (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Гарагууд эллипс тойрог замаар хөдөлнө; радиус-вектор тэнцүү хугацаанд тэнцүү талбай зурна; үеийн квадрат тойрог замын радиусын кубт пропорциональ.",
      "en": "Planets move in elliptical orbits; the line to the Sun sweeps equal areas in equal times; the square of the period is proportional to the cube of the orbital radius."
     },
     "cards": [
      {
       "l": {
        "mn": "Кеплерийн хуулиуд",
        "en": "Kepler's laws"
       },
       "f": "T² ∝ r³"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Хоёр цэгэн массын таталцлын хүч массуудын үржвэрт шууд, зайн квадратад урвуу пропорциональ.",
      "en": "The force between two point masses is proportional to the product of the masses and inversely proportional to the square of their separation."
     },
     "cards": [
      {
       "l": {
        "mn": "Бүх ертөнцийн таталцлын хууль",
        "en": "Newton's law of gravitation"
       },
       "f": "F = Gm₁m₂ / r²"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Орны хүчлэг нь нэгж массад үйлчлэх хүч. Орны шугам орны чиглэл ба хүчлэгийг дүрсэлнэ.",
      "en": "Field strength is the force per unit mass. Field lines show the direction and strength of the field."
     },
     "cards": [
      {
       "l": {
        "mn": "Гравитацын орны хүчлэг",
        "en": "Gravitational field strength"
       },
       "f": "g = F / m = GM / r²"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Таталцлын хүч төвд тэмүүлэх хүчний үүрэг гүйцэтгэнэ. Тойрог замын хурд зөвхөн төв биеийн масс ба радиусаас хамаарна.",
      "en": "Gravity provides the centripetal force. The orbital speed depends only on the central mass and the radius."
     },
     "cards": [
      {
       "l": {
        "mn": "Тойрог замын хөдөлгөөн",
        "en": "Orbital motion"
       },
       "f": "v_orbital = √(GM / r)"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Гравитацын потенциал нь нэгж массыг хязгааргүйгээс тухайн цэгт авчрахад гүйцэтгэх ажил. Эквипотенциал гадаргуу орны шугамд перпендикуляр.",
      "en": "Gravitational potential is the work done per unit mass in bringing a mass from infinity to the point. Equipotential surfaces are perpendicular to field lines."
     },
     "cards": [
      {
       "l": {
        "mn": "Потенциал ба энерги (HL)",
        "en": "Potential and energy (HL)"
       },
       "f": "V_g = −GM / r"
      },
      {
       "l": {
        "mn": "Потенциал ба энерги (HL)",
        "en": "Potential and energy (HL)"
       },
       "f": "E_p = −GMm / r"
      },
      {
       "l": {
        "mn": "Потенциал ба энерги (HL)",
        "en": "Potential and energy (HL)"
       },
       "f": "v_esc = √(2GM / r)"
      }
     ]
    }
   }
  },
  "D.2": {
   "t": {
    "mn": "Цахилгаан ба соронзон орон",
    "en": "Electric and magnetic fields"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Цэнэг ба Кулоны хууль",
      "en": "Charge and Coulomb's law"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цахилгаан орон",
      "en": "Electric field"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Милликаны туршилт",
      "en": "Millikan's experiment"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Соронзон орон",
      "en": "Magnetic field"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цахилгаан потенциал (HL)",
      "en": "Electric potential (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Цэнэг хадгалагдана. Биеийг үрэлт, хүрэлцэх, индукцээр цэнэглэнэ. Хоёр цэгэн цэнэгийн харилцан үйлчлэлийн хүч зайн квадратад урвуу пропорциональ.",
      "en": "Charge is conserved. Objects are charged by friction, contact or induction. The force between two point charges is inversely proportional to the square of their separation."
     },
     "cards": [
      {
       "l": {
        "mn": "Цэнэг ба Кулоны хууль",
        "en": "Charge and Coulomb's law"
       },
       "f": "F = kq₁q₂ / r²"
      },
      {
       "l": {
        "mn": "Цэнэг ба Кулоны хууль",
        "en": "Charge and Coulomb's law"
       },
       "f": "k = 1 / 4πε₀"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Орны хүчлэг нь нэгж эерэг цэнэгт үйлчлэх хүч. Зэрэгцээ ялтсын хооронд орон жигд байна.",
      "en": "Field strength is the force per unit positive charge. Between parallel plates the field is uniform."
     },
     "cards": [
      {
       "l": {
        "mn": "Цахилгаан орон",
        "en": "Electric field"
       },
       "f": "E = F / q"
      },
      {
       "l": {
        "mn": "Цахилгаан орон",
        "en": "Electric field"
       },
       "f": "E = V / d"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Тосны дуслын туршилт цахилгаан цэнэг квантлагдсан, өөрөөр хэлбэл элементар цэнэгийн бүхэл үржвэр болохыг харуулсан.",
      "en": "The oil-drop experiment showed that electric charge is quantised — a whole-number multiple of the elementary charge."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Соронзон орны шугам хойд туйлаас гарч өмнөд туйлд орно. Гүйдэлтэй шулуун дамжуулагч ба соленоидын орны чиглэлийг баруун гарын дүрмээр тодорхойлно.",
      "en": "Magnetic field lines leave a north pole and enter a south pole. The right-hand rule gives the field direction for a straight wire and a solenoid."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Цахилгаан потенциал нь нэгж цэнэгийг хязгааргүйгээс тухайн цэгт авчрахад гүйцэтгэх ажил. Орны хүчлэг потенциалын градиенттэй тэнцэнэ.",
      "en": "Electric potential is the work done per unit charge in bringing a charge from infinity to the point. Field strength equals the potential gradient."
     },
     "cards": [
      {
       "l": {
        "mn": "Цахилгаан потенциал (HL)",
        "en": "Electric potential (HL)"
       },
       "f": "V_e = kQ / r"
      },
      {
       "l": {
        "mn": "Цахилгаан потенциал (HL)",
        "en": "Electric potential (HL)"
       },
       "f": "E_p = kq₁q₂ / r"
      },
      {
       "l": {
        "mn": "Цахилгаан потенциал (HL)",
        "en": "Electric potential (HL)"
       },
       "f": "E = −ΔV_e / Δr"
      }
     ]
    }
   }
  },
  "D.3": {
   "t": {
    "mn": "Цахилгаан соронзон орон дахь хөдөлгөөн",
    "en": "Motion in electromagnetic fields"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Жигд цахилгаан орон дахь цэнэг",
      "en": "Charge in a uniform electric field"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Соронзон орон дахь цэнэг",
      "en": "Charge in a magnetic field"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Соронзон орон дахь тойрог хөдөлгөөн",
      "en": "Circular motion in a magnetic field"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Гүйдэлтэй дамжуулагчид үйлчлэх хүч",
      "en": "Force on a current-carrying conductor"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Зэрэгцээ дамжуулагч ба огтлолцсон орон",
      "en": "Parallel wires and crossed fields"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Цэнэгт тогтмол хүч үйлчлэх тул оронд перпендикуляр орсон бөөм шидэгдсэн биетэй адил параболоор хөдөлнө.",
      "en": "A constant force acts on the charge, so a particle entering at right angles to the field follows a parabola, like a projectile."
     },
     "cards": [
      {
       "l": {
        "mn": "Жигд цахилгаан орон дахь цэнэг",
        "en": "Charge in a uniform electric field"
       },
       "f": "F = qE"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Соронзон хүч хурд ба оронд перпендикуляр тул ажил гүйцэтгэхгүй, зөвхөн хөдөлгөөний чиглэлийг өөрчилнө.",
      "en": "The magnetic force is perpendicular to both the velocity and the field, so it does no work and only changes the direction of motion."
     },
     "cards": [
      {
       "l": {
        "mn": "Соронзон орон дахь цэнэг",
        "en": "Charge in a magnetic field"
       },
       "f": "F = qvB sin θ"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Оронд перпендикуляр хөдлөх цэнэг тойргоор эргэнэ; соронзон хүч төвд тэмүүлэх хүчний үүрэг гүйцэтгэнэ.",
      "en": "A charge moving at right angles to the field travels in a circle; the magnetic force provides the centripetal force."
     },
     "cards": [
      {
       "l": {
        "mn": "Соронзон орон дахь тойрог хөдөлгөөн",
        "en": "Circular motion in a magnetic field"
       },
       "f": "qvB = mv² / r → r = mv / qB"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Соронзон оронд байгаа гүйдэлтэй дамжуулагчид гүйдэл ба оронд перпендикуляр хүч үйлчилнэ.",
      "en": "A current-carrying conductor in a magnetic field experiences a force perpendicular to both the current and the field."
     },
     "cards": [
      {
       "l": {
        "mn": "Гүйдэлтэй дамжуулагчид үйлчлэх хүч",
        "en": "Force on a current-carrying conductor"
       },
       "f": "F = BIL sin θ"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Ижил чиглэлийн гүйдэлтэй зэрэгцээ дамжуулагчид таталцана. Перпендикуляр цахилгаан ба соронзон оронд тодорхой хурдтай бөөм хазайхгүй өнгөрнө.",
      "en": "Parallel wires carrying currents in the same direction attract. In perpendicular electric and magnetic fields particles of one particular speed pass undeflected."
     },
     "cards": [
      {
       "l": {
        "mn": "Зэрэгцээ дамжуулагч ба огтлолцсон орон",
        "en": "Parallel wires and crossed fields"
       },
       "f": "F / L = μ₀I₁I₂ / 2πr"
      },
      {
       "l": {
        "mn": "Зэрэгцээ дамжуулагч ба огтлолцсон орон",
        "en": "Parallel wires and crossed fields"
       },
       "f": "v = E / B"
      }
     ]
    }
   }
  },
  "D.4": {
   "t": {
    "mn": "Индукц",
    "en": "Induction"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Соронзон урсгал",
      "en": "Magnetic flux"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Фарадейн хууль",
      "en": "Faraday's law"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Ленцийн дүрэм",
      "en": "Lenz's law"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хөдөлж буй дамжуулагч",
      "en": "A moving conductor"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хувьсах гүйдлийн генератор",
      "en": "The a.c. generator"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Соронзон урсгал нь гадаргууг нэвтрэх орны хэмжээ; урсгалын холбоос нь ороодсын тоогоор үржсэн урсгал.",
      "en": "Magnetic flux measures the field passing through a surface; flux linkage is the flux multiplied by the number of turns."
     },
     "cards": [
      {
       "l": {
        "mn": "Соронзон урсгал",
        "en": "Magnetic flux"
       },
       "f": "Φ = BA cos θ"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Индукцийн ЦХХ нь соронзон урсгалын холбоосын өөрчлөлтийн хурдтай тэнцэнэ.",
      "en": "The induced emf equals the rate of change of magnetic flux linkage."
     },
     "cards": [
      {
       "l": {
        "mn": "Фарадейн хууль",
        "en": "Faraday's law"
       },
       "f": "ε = −N ΔΦ / Δt"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Индукцийн гүйдлийн чиглэл нь өөрийг нь үүсгэсэн урсгалын өөрчлөлтийг эсэргүүцнэ. Энэ нь энерги хадгалагдах хуулийн үр дагавар.",
      "en": "The induced current flows in the direction that opposes the change in flux producing it. This follows from conservation of energy."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Жигд соронзон оронд перпендикуляр хөдлөх шулуун дамжуулагчийн үзүүрүүдийн хооронд ЦХХ үүснэ.",
      "en": "An emf is induced across a straight conductor moving at right angles to a uniform magnetic field."
     },
     "cards": [
      {
       "l": {
        "mn": "Хөдөлж буй дамжуулагч",
        "en": "A moving conductor"
       },
       "f": "ε = BvL"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Жигд оронд жигд эргэх ороомогт синусоид ЦХХ үүснэ. Эргэлтийн давтамж ихсэхэд ЦХХ-ний далайц ба давтамж хоёулаа өснө.",
      "en": "A coil rotating uniformly in a uniform field produces a sinusoidal emf. Raising the rotation frequency increases both the amplitude and the frequency of the emf."
     },
     "cards": []
    }
   }
  },
  "E.1": {
   "t": {
    "mn": "Атомын бүтэц",
    "en": "Structure of the atom"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Цөмийн нээлт",
      "en": "Discovery of the nucleus"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Нуклидын тэмдэглэгээ",
      "en": "Nuclear notation"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цацаргалтын ба шингээлтийн спектр",
      "en": "Emission and absorption spectra"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Химийн найрлагыг тодорхойлох",
      "en": "Identifying composition"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цөмийн радиус ба Борын загвар (HL)",
      "en": "Nuclear radius and the Bohr model (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Гейгер–Марсден–Резерфордын туршилтад цөөн тооны альфа бөөм их өнцгөөр сарнисан нь атомын масс ба эерэг цэнэг жижиг цөмд төвлөрснийг харуулсан.",
      "en": "In the Geiger–Marsden–Rutherford experiment a few alpha particles were scattered through large angles, showing that the atom's mass and positive charge are concentrated in a small nucleus."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Цөмийг массын тоо A ба протоны тоо Z-ээр тэмдэглэнэ. Изотопууд протоны тоо ижил, нейтроны тоо өөр.",
      "en": "A nucleus is labelled by its nucleon number A and proton number Z. Isotopes have the same number of protons but different numbers of neutrons."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Хийн шугаман спектр атомын энергийн түвшин дискрет болохыг нотолно. Электрон түвшин хооронд шилжихэд тодорхой энергитэй фотон цацарч эсвэл шингээгдэнэ.",
      "en": "Line spectra of gases are evidence for discrete atomic energy levels. A photon of definite energy is emitted or absorbed when an electron moves between levels."
     },
     "cards": [
      {
       "l": {
        "mn": "Цацаргалтын ба шингээлтийн спектр",
        "en": "Emission and absorption spectra"
       },
       "f": "E = hf"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Элемент бүр өөрийн гэсэн спектрийн шугамтай тул спектрээр одны болон хийн найрлагыг тодорхойлно.",
      "en": "Each element has its own set of spectral lines, so spectra reveal the composition of stars and gases."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Цөмийн радиус массын тооны куб язгуурт пропорциональ тул цөмийн нягт бараг тогтмол. Борын загварт устөрөгчийн энергийн түвшин ба өнцгийн импульс квантлагдана.",
      "en": "Nuclear radius is proportional to the cube root of the nucleon number, so nuclear density is nearly constant. In the Bohr model the energy levels and angular momentum of hydrogen are quantised."
     },
     "cards": [
      {
       "l": {
        "mn": "Цөмийн радиус ба Борын загвар (HL)",
        "en": "Nuclear radius and the Bohr model (HL)"
       },
       "f": "R = R₀A^(1/3)"
      },
      {
       "l": {
        "mn": "Цөмийн радиус ба Борын загвар (HL)",
        "en": "Nuclear radius and the Bohr model (HL)"
       },
       "f": "E = −13.6 / n² eV"
      },
      {
       "l": {
        "mn": "Цөмийн радиус ба Борын загвар (HL)",
        "en": "Nuclear radius and the Bohr model (HL)"
       },
       "f": "mvr = nh / 2π"
      }
     ]
    }
   }
  },
  "E.2": {
   "t": {
    "mn": "Квант физик",
    "en": "Quantum physics"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Фотоэффект",
      "en": "The photoelectric effect"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Долгион–бөөмийн хоёрдмол шинж",
      "en": "Wave–particle duality"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Де Бройлийн долгион",
      "en": "Matter waves"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Комптоны сарнил",
      "en": "Compton scattering"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Нотолгоог нэгтгэх нь",
      "en": "Bringing the evidence together"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Босго давтамжаас их давтамжтай гэрэл металлын гадаргаас электрон сугалж гаргана. Электроны дээд кинетик энерги гэрлийн эрчмээс биш, давтамжаас хамаарна; гэрлийн бөөмлөг шинжийн нотолгоо.",
      "en": "Light above a threshold frequency ejects electrons from a metal surface. Their maximum kinetic energy depends on the frequency, not the intensity — evidence for the particle nature of light."
     },
     "cards": [
      {
       "l": {
        "mn": "Фотоэффект",
        "en": "The photoelectric effect"
       },
       "f": "E_max = hf − Φ"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Гэрэл зарим туршилтад долгион, заримд бөөм мэт авирлана. Бодисын бөөмс ч мөн адил.",
      "en": "Light behaves as a wave in some experiments and as a particle in others. The same is true of matter."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Импульстэй бөөм бүр долгионы урттай. Талстаар өнгөрсөн электроны дифракц үүнийг баталсан.",
      "en": "Every particle with momentum has a wavelength. Electron diffraction by crystals confirmed this."
     },
     "cards": [
      {
       "l": {
        "mn": "Де Бройлийн долгион",
        "en": "Matter waves"
       },
       "f": "λ = h / p"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Фотон электронтой мөргөлдөж сарнихдаа долгионы урт нь ихэснэ; фотон импульстэй болохын нотолгоо.",
      "en": "A photon scattered by an electron emerges with a longer wavelength — evidence that photons carry momentum."
     },
     "cards": [
      {
       "l": {
        "mn": "Комптоны сарнил",
        "en": "Compton scattering"
       },
       "f": "λ_f − λ_i = (h / mₑc)(1 − cos θ)"
      }
     ]
    },
    "4": {
     "intro": {
      "mn": "Фотоэффект ба Комптоны сарнил гэрлийн бөөмлөг шинжийг, интерференц ба дифракц долгионлог шинжийг харуулна.",
      "en": "The photoelectric effect and Compton scattering show the particle nature of light; interference and diffraction show its wave nature."
     },
     "cards": []
    }
   }
  },
  "E.3": {
   "t": {
    "mn": "Цацраг идэвхт задрал",
    "en": "Radioactive decay"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Холбоос энерги ба массын дефект",
      "en": "Binding energy and mass defect"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Альфа, бета, гамма задрал",
      "en": "Alpha, beta and gamma decay"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Задралын санамсаргүй шинж",
      "en": "The random nature of decay"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Хагас задралын үе",
      "en": "Half-life"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Задралын хууль (HL)",
      "en": "The decay law (HL)"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Цөмийн масс бүрдүүлэгч нуклонуудын массын нийлбэрээс бага. Энэ зөрүү холбоос энергитэй тэнцэнэ. Нэг нуклонд ноогдох холбоос энерги цөмийн тогтвортой байдлыг харуулна.",
      "en": "The mass of a nucleus is less than the total mass of its nucleons. The difference corresponds to the binding energy. Binding energy per nucleon indicates how stable a nucleus is."
     },
     "cards": [
      {
       "l": {
        "mn": "Холбоос энерги ба массын дефект",
        "en": "Binding energy and mass defect"
       },
       "f": "E = mc²"
      }
     ]
    },
    "1": {
     "intro": {
      "mn": "Альфа задралд гелийн цөм, бета задралд электрон эсвэл позитрон нейтрино/антинейтринотой хамт, гамма задралд өндөр энергитэй фотон ялгарна. Нэвтрэх ба ионжуулах чадвар нь өөр өөр.",
      "en": "Alpha decay emits a helium nucleus; beta decay emits an electron or positron with an antineutrino or neutrino; gamma decay emits a high-energy photon. They differ in penetrating and ionising power."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Задрал санамсаргүй бөгөөд аяндаа явагдана: аль цөм хэзээ задрахыг урьдчилан хэлэх боломжгүй ч олон цөмийн хувьд зүй тогтол ажиглагдана.",
      "en": "Decay is random and spontaneous: we cannot say which nucleus will decay or when, but large numbers follow a clear pattern."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Цацраг идэвхт цөмийн тоо эсвэл идэвх хоёр дахин буурах хугацаа.",
      "en": "The time taken for the number of radioactive nuclei, or the activity, to halve."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Задралын тогтмол нь нэгж хугацаанд цөм задрах магадлал. Идэвх цөмийн тоотой пропорциональ.",
      "en": "The decay constant is the probability of decay per unit time. Activity is proportional to the number of nuclei."
     },
     "cards": [
      {
       "l": {
        "mn": "Задралын хууль (HL)",
        "en": "The decay law (HL)"
       },
       "f": "N = N₀e^(−λt)"
      },
      {
       "l": {
        "mn": "Задралын хууль (HL)",
        "en": "The decay law (HL)"
       },
       "f": "A = λN"
      },
      {
       "l": {
        "mn": "Задралын хууль (HL)",
        "en": "The decay law (HL)"
       },
       "f": "T½ = ln 2 / λ"
      }
     ]
    }
   }
  },
  "E.4": {
   "t": {
    "mn": "Цөмийн хуваагдал",
    "en": "Fission"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Цөмийн хуваагдал",
      "en": "Nuclear fission"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Ялгарах энерги",
      "en": "Energy released"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Гинжин урвал",
      "en": "Chain reaction"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цөмийн реактор",
      "en": "The nuclear reactor"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Цөмийн хаягдал",
      "en": "Nuclear waste"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Хүнд цөм хоёр хөнгөн цөмд хуваагдаж энерги ялгаруулна. Хуваагдал аяндаа эсвэл нейтрон шингээснээр өдөөгдөж болно.",
      "en": "A heavy nucleus splits into two lighter nuclei and releases energy. Fission can be spontaneous or induced by absorbing a neutron."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Хуваагдлын бүтээгдэхүүний нэг нуклонд ноогдох холбоос энерги их тул массын зөрүү энерги болж ялгарна.",
      "en": "The fission products have a higher binding energy per nucleon, so the mass difference is released as energy."
     },
     "cards": [
      {
       "l": {
        "mn": "Ялгарах энерги",
        "en": "Energy released"
       },
       "f": "E = Δmc²"
      }
     ]
    },
    "2": {
     "intro": {
      "mn": "Хуваагдал бүрээс гарсан нейтронууд дараагийн хуваагдлыг өдөөнө. Хяналттай гинжин урвалд дунджаар нэг нейтрон дараагийн урвалыг үүсгэнэ.",
      "en": "Neutrons released by each fission trigger further fissions. In a controlled chain reaction, on average one neutron causes one more fission."
     },
     "cards": []
    },
    "3": {
     "intro": {
      "mn": "Удаашруулагч нейтроныг удаашруулж, удирдах саваа нейтрон шингээж урвалын хурдыг зохицуулна. Дулаан солилцогч дулааныг турбин руу дамжуулна; хамгаалалт цацрагийг хаана.",
      "en": "The moderator slows neutrons; control rods absorb neutrons to regulate the reaction rate. A heat exchanger transfers thermal energy to the turbines; shielding stops radiation."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Хуваагдлын бүтээгдэхүүний зарим нь урт хагас задралын үетэй тул аюулгүй, урт хугацаанд хадгалах шаардлагатай.",
      "en": "Some fission products have long half-lives and need safe, long-term storage."
     },
     "cards": []
    }
   }
  },
  "E.5": {
   "t": {
    "mn": "Цөмийн нэгдэл ба одод",
    "en": "Fusion and stars"
   },
   "sim": false,
   "done": 0,
   "featn": 0,
   "quiz": false,
   "start": true,
   "lessons": [
    {
     "t": {
      "mn": "Цөмийн нэгдэл",
      "en": "Nuclear fusion"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Одны тэнцвэр",
      "en": "Equilibrium of a star"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Герцшпрунг–Расселын диаграм",
      "en": "The Hertzsprung–Russell diagram"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Одны хувьсал",
      "en": "Stellar evolution"
     },
     "k": "l"
    },
    {
     "t": {
      "mn": "Одны зайг хэмжих",
      "en": "Measuring stellar distances"
     },
     "k": "l"
    }
   ],
   "det": {
    "0": {
     "intro": {
      "mn": "Хөнгөн цөмүүд нэгдэж хүнд цөм үүсгэхдээ энерги ялгаруулна. Цөмүүдийн цахилгаан түлхэлцлийг давахын тулд маш өндөр температур ба нягт хэрэгтэй.",
      "en": "Light nuclei join to form a heavier nucleus and release energy. Very high temperature and density are needed to overcome the electric repulsion between nuclei."
     },
     "cards": []
    },
    "1": {
     "intro": {
      "mn": "Тогтвортой одод гадагш чиглэсэн цацрагийн ба хийн даралт дотогш чиглэсэн таталцлыг тэнцвэржүүлнэ.",
      "en": "In a stable star the outward radiation and gas pressure balances the inward pull of gravity."
     },
     "cards": []
    },
    "2": {
     "intro": {
      "mn": "Оддыг гэрэлтэлт ба гадаргын температураар байрлуулна. Гол дараалал, улаан аварга, хэт аварга, цагаан одой гэсэн бүсүүд ялгарна.",
      "en": "Stars are plotted by luminosity and surface temperature. The main sequence, red giants, supergiants and white dwarfs occupy distinct regions."
     },
     "cards": [
      {
       "l": {
        "mn": "Герцшпрунг–Расселын диаграм",
        "en": "The Hertzsprung–Russell diagram"
       },
       "f": "L = σAT⁴"
      }
     ]
    },
    "3": {
     "intro": {
      "mn": "Одны хувьсал ба төгсгөл анхны массаас хамаарна: бага масстай од цагаан одой, их масстай од нейтрон од эсвэл хар нүх болно.",
      "en": "A star's evolution and fate depend on its initial mass: low-mass stars end as white dwarfs, high-mass stars as neutron stars or black holes."
     },
     "cards": []
    },
    "4": {
     "intro": {
      "mn": "Ойрын оддын зайг параллаксаар хэмжинэ. Гэрэлтэлт ба температураас одны радиусыг олно.",
      "en": "Distances to nearby stars are measured by parallax. A star's radius follows from its luminosity and temperature."
     },
     "cards": [
      {
       "l": {
        "mn": "Одны зайг хэмжих",
        "en": "Measuring stellar distances"
       },
       "f": "d (parsec) = 1 / p (arc-second)"
      }
     ]
    }
   }
  }
 }
};
