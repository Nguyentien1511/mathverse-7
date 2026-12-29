/* Tệp sinh tự động bởi i18n/build.mjs từ js/sgk/tn1.js – đừng sửa trực tiếp. */
/* Hoạt động thực hành trải nghiệm – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Hands-on activities",
 "tap": 1,
 "sections": [
  {
   "id": "tn1-geogebra",
   "title": "Drawing simple figures with GeoGebra",
   "ex": [
    {
     "n": "GeoGebra 1",
     "p": 110,
     "q": "Draw two parallel lines. After drawing, there is exactly one line g through the given point: which statement is this related to?",
     "a": [
      "Draw line AB, take a point C not on AB and use the “Parallel line” tool through C.",
      "There is only one line g: that is Euclid's postulate."
     ]
    },
    {
     "n": "GeoGebra 2",
     "p": 111,
     "q": "Draw the bisector of angle BAC.",
     "a": [
      "Draw three points B, A, C, use the “Angle bisector” tool choosing B, A, C in turn; keep the half-line starting from A."
     ]
    },
    {
     "n": "GeoGebra 3",
     "p": 112,
     "q": "Draw the perpendicular bisector of segment AB.",
     "a": [
      "Draw segment AB, take its midpoint C and draw the line through C perpendicular to AB (or use the “Perpendicular bisector” tool)."
     ]
    },
    {
     "n": "GeoGebra 4",
     "p": 113,
     "q": "Draw triangle ABC with AB = 4 cm, BC = 5 cm, CA = 6 cm. With AB fixed, how many triangles can be drawn?",
     "a": [
      "Draw AB = 4; draw the circle with centre A and radius 6 and the circle with centre B and radius 5; C is where they meet.",
      "There are two intersection points, on either side of AB, so two (congruent) triangles can be drawn."
     ]
    },
    {
     "n": "GeoGebra 5",
     "p": 114,
     "q": "Draw triangle ABC with AB = 6 cm, AC = 5 cm, angle BAC = 60°. Is the triangle acute?",
     "a": [
      "Draw AB = 6, construct a 60° angle at A, and on the new side take C with AC = 5.",
      "Measure with the “Angle” tool: all three angles are less than 90°, so the triangle is acute."
     ]
    },
    {
     "n": "GeoGebra 6",
     "p": 114,
     "q": "Draw triangle ABC with AB = 6 cm, angle BAC = 50°, angle ABC = 60°; and a triangle right-angled at A with AB = 4 cm, BC = 6 cm.",
     "a": [
      "First triangle: draw two rays making 50° at A and 60° at B; C is where they meet.",
      "Second triangle: draw the perpendicular to AB at A; the circle with centre B and radius 6 meets it at C; measuring gives AC ≈ 4.47 cm."
     ]
    }
   ]
  },
  {
   "id": "tn1-danso",
   "title": "Vietnam's population and population structure",
   "ex": [
    {
     "n": "Population 1",
     "p": 115,
     "q": "Collect Vietnam's population for 2011–2020 and make a table; make a table of the 2020 population structure by sex and place of residence.",
     "a": [
      "The table below is one set of reference data (million people). Figures differ slightly between sources; state the source you use, for example gso.gov.vn.",
      "Sex, 2020: female 50.2%, male 49.8%. Residence: urban 36.8%, rural 63.2%."
     ],
     "f": {
      "tab": [
       [
        "Year",
        "2011",
        "2012",
        "2013",
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
        "2020"
       ],
       [
        "Million people",
        "88,87",
        "89,9",
        "90,75",
        "91,71",
        "92,68",
        "93,64",
        "94,6",
        "95,55",
        "96,46",
        "97,58"
       ]
      ]
     }
    },
    {
     "n": "Population 2",
     "p": 115,
     "q": "Draw a line graph of the population 2011–2020 and a pie chart of the 2020 population structure.",
     "a": [
      "Draw them as in the figures below."
     ],
     "f": [
      {
       "line": {
        "t": "Vietnam's population 2011–2020",
        "x": [
         "11",
         "12",
         "13",
         "14",
         "15",
         "16",
         "17",
         "18",
         "19",
         "20"
        ],
        "s": [
         [
          "Million people",
          [
           88.87,
           89.9,
           90.75,
           91.71,
           92.68,
           93.64,
           94.6,
           95.55,
           96.46,
           97.58
          ]
         ]
        ],
        "u": "million people",
        "lo": 80,
        "hi": 100
       }
      },
      {
       "pie": {
        "t": "By sex (2020)",
        "d": [
         [
          "Girls",
          50.2
         ],
         [
          "Boys",
          49.8
         ]
        ]
       }
      },
      {
       "pie": {
        "t": "By place of residence (2020)",
        "d": [
         [
          "Urban",
          36.8
         ],
         [
          "Rural",
          63.2
         ]
        ]
       }
      }
     ]
    },
    {
     "n": "Population 3",
     "p": 115,
     "q": "Comment on the population trend 2011–2020 and the 2020 structure, and calculate the urban and rural populations in 2020.",
     "a": [
      "The population keeps increasing.",
      "There are slightly more women than men; most people live in rural areas.",
      "Urban: $36.8\\% \\cdot  97.58 \\approx 35.91$ million; rural $\\approx 61.67$ million."
     ]
    }
   ]
  }
 ]
});
