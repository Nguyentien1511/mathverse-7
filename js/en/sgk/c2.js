/* Tệp sinh tự động bởi i18n/build.mjs từ js/sgk/c2.js – đừng sửa trực tiếp. */
/* Chương II. Số thực – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chapter II. Real numbers",
 "tap": 1,
 "sections": [
  {
   "id": "c2-b5",
   "title": "Lesson 5. Recurring decimals",
   "goals": [
    "Recognise terminating decimals, recurring decimals and their periods.",
    "Write recurring decimals in short form.",
    "Round decimals to a given place or with a given accuracy."
   ],
   "know": [
    "Dividing the numerator by the denominator either stops (a terminating decimal) or repeats a group of digits forever (a recurring decimal).",
    "The repeating group of digits is called the period and is written in brackets: $\\frac{2}{11} = 0.(18)$.",
    "Every rational number can be written as a terminating or a recurring decimal.",
    "Rounding to a place: if the next digit is less than 5, keep the digit; if it is 5 or more, add 1. Accuracy 0.05 means rounding to tenths, 0.005 to hundredths."
   ],
   "steps": [
    [
     "Divide $1$ by $9$. What do you notice?",
     "$0.111\\ldots = 0.(1)$: the digit 1 repeats forever."
    ],
    [
     "Write $0.2373737\\ldots$ in short form.",
     "$0.2(37)$, with period 37."
    ],
    [
     "Round $2.4(6)$ to hundredths.",
     "$2.4666\\ldots \\approx 2.47$."
    ]
   ],
   "example": [
    "Round $7.3(25)$ with accuracy 0.005.",
    "$7.3(25) = 7.32525\\ldots$",
    "Accuracy 0.005 means rounding to hundredths: $7.33$."
   ],
   "mistakes": [
    "Thinking that every infinite decimal is recurring.",
    "Putting the brackets around the wrong period, for example writing $0.1666\\ldots$ as $0.(16)$.",
    "Rounding twice in a row."
   ],
   "check": [
    [
     "What decimal is $\\frac{3}{8}$?",
     "$0.375$ (terminating)."
    ],
    [
     "What is the period of $\\frac{1}{3}$?",
     "Period 3: $0.(3)$."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 27,
     "q": "Is the result of 1 divided by 9 a terminating or a recurring decimal?",
     "a": [
      "The division never stops and the digit 1 repeats: $1 : 9 = 0.(1)$, a recurring decimal."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 27,
     "q": "Write $\\frac{1}{4}$ and $-\\frac{2}{11}$ as decimals and say what type each is; if recurring, give the period and write it in short form.",
     "a": [
      "$\\frac{1}{4} = 0.25$: a terminating decimal.",
      "$-\\frac{2}{11} = -0.1818\\ldots = -0.(18)$: recurring, with period 18."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 28,
     "q": "Round $3.14159$ with accuracy $0.005$.",
     "a": [
      "Round to hundredths: $3.14159 \\approx 3.14$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 28,
     "q": "Estimate $31.(81) \\cdot  4.9$ by rounding both factors to whole numbers.",
     "a": [
      "$31.(81) \\approx 32$ and $4.9 \\approx 5$.",
      "The product is approximately $32 \\cdot  5 = 160$."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.1",
     "p": 28,
     "q": "Among $0.1$; $-1.(23)$; $11.2(3)$; $-6.725$, which are terminating decimals and which are recurring?",
     "a": [
      "Terminating: $0.1$; $-6.725$.",
      "Recurring: $-1.(23)$; $11.2(3)$."
     ]
    },
    {
     "n": "2.2",
     "p": 28,
     "q": "Write $0.010101\\ldots$ in short form using its period.",
     "a": [
      "The period is 01: $0.(01)$."
     ]
    },
    {
     "n": "2.3",
     "p": 28,
     "q": "Find the fifth decimal digit of $3.2(31)$, then round the number to the fifth decimal place.",
     "a": [
      "$3.2(31) = 3.2313131\\ldots$ The fifth decimal digit is 1.",
      "The next digit is 3 (< 5), so the rounded value is $3.23131$."
     ]
    },
    {
     "n": "2.4",
     "p": 28,
     "q": "Is $0.1010010001000010\\ldots$ (writing 10, 100, 1000, … one after another after the decimal point) a recurring decimal?",
     "a": [
      "No. The number of 0s between two 1s keeps growing, so no group of digits repeats forever."
     ]
    },
    {
     "n": "2.5",
     "p": 28,
     "q": "Round $3.14159\\ldots$: a) to the third decimal place; b) with accuracy $0.005$.",
     "a": [
      "a) $3.142$.",
      "b) $3.14$."
     ]
    }
   ]
  },
  {
   "id": "c2-b6",
   "title": "Lesson 6. Irrational numbers. Arithmetic square roots",
   "goals": [
    "Recognise irrational numbers.",
    "Understand and calculate arithmetic square roots.",
    "Use a calculator to approximate square roots and solve area problems."
   ],
   "know": [
    "An irrational number is a number that can be written as a non-recurring infinite decimal, for example $\\pi$, $\\sqrt{2}$. The set of irrational numbers is written $I$.",
    "The arithmetic square root of $a \\ge 0$, written $\\sqrt{a}$, is the number $x \\ge 0$ with $x^2 = a$.",
    "A square with area $S$ has side $\\sqrt{S}$.",
    "Only non-negative numbers have an arithmetic square root."
   ],
   "steps": [
    [
     "Which number squared gives 49?",
     "Both $7$ and $-7$, but $\\sqrt{49} = 7$ (take the non-negative one)."
    ],
    [
     "Factorise $324$ into primes to find $\\sqrt{324}$.",
     "$324 = 2^2 \\cdot  3^4 = 18^2$, so $\\sqrt{324} = 18$."
    ],
    [
     "What is the side of a square with area $2$ dm²?",
     "$\\sqrt{2} \\approx 1.41$ dm."
    ]
   ],
   "example": [
    "A square floor has area $144$ m². Find its perimeter.",
    "The side is $\\sqrt{144} = 12$ (m).",
    "Perimeter $4 \\cdot  12 = 48$ (m)."
   ],
   "mistakes": [
    "Writing $\\sqrt{25} = \\pm 5$. The correct value is $\\sqrt{25} = 5$.",
    "Writing $\\sqrt{a^2 + b^2} = a + b$.",
    "Thinking that every square root is irrational (for example $\\sqrt{81} = 9$)."
   ],
   "check": [
    [
     "What is $\\sqrt{0.49}$?",
     "$0.7$."
    ],
    [
     "Between which two integers does $\\sqrt{10}$ lie?",
     "Between 3 and 4."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 29,
     "q": "Cut a square of side 2 dm along both diagonals into four equal right triangles (Figure 2.2a). Find the area of each triangle.",
     "a": [
      "The square has area $4$ dm², so each triangle has area $4 : 4 = 1$ (dm²)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 29,
     "q": "Put two of those four triangles together to make a square (Figure 2.2b). Find the area of that square.",
     "a": [
      "$2 \\cdot  1 = 2$ (dm²)."
     ]
    },
    {
     "n": "HĐ3",
     "p": 29,
     "q": "Measure the side of the square in Activity 2 with a ruler. How many decimetres do you get?",
     "a": [
      "About $1.4$ dm (exactly $\\sqrt{2}$ dm)."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 30,
     "q": "In the past people found the diameter of a tree trunk with a rule of thumb: divide the circumference into 8 parts, take away 3, leaving 5, then halve. What value of $\\pi$ were they using?",
     "a": [
      "Diameter $d = \\frac{5}{8}C : 2 = \\frac{5}{16}C$.",
      "And $\\pi = \\frac{C}{d} = \\frac{16}{5} = 3.2$."
     ],
     "h": "Express the diameter in terms of the circumference $C$."
    },
    {
     "n": "Luyện tập 1",
     "p": 30,
     "q": "Calculate: a) $\\sqrt{16}$; b) $\\sqrt{81}$; c) $\\sqrt{2021^2}$.",
     "a": [
      "a) $4$.",
      "b) $9$.",
      "c) $2021$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 30,
     "q": "A square weightlifting platform has area $144$ m². Find its perimeter.",
     "a": [
      "The side is $\\sqrt{144} = 12$ (m), so the perimeter is $48$ m."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 31,
     "q": "Use a calculator to find (accuracy $0.005$ if needed): a) $\\sqrt{15}$; b) $\\sqrt{2.56}$; c) $\\sqrt{17256}$; d) $\\sqrt{793881}$.",
     "a": [
      "a) $\\approx 3.87$.",
      "b) $= 1.6$.",
      "c) $\\approx 131.36$.",
      "d) $= 891$."
     ]
    },
    {
     "n": "Vận dụng 3",
     "p": 31,
     "q": "The base of the Great Pyramid of Khufu is a square with area $52198.16$ m². Find the length of a base edge, rounded to one decimal place.",
     "a": [
      "Base edge $\\sqrt{52198.16} \\approx 228.5$ (m)."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.6",
     "p": 32,
     "q": "Given $153^2 = 23409$. Find $\\sqrt{23409}$.",
     "a": [
      "$\\sqrt{23409} = 153$."
     ]
    },
    {
     "n": "2.7",
     "p": 32,
     "q": "From the squares of the first 12 natural numbers, find the arithmetic square roots of: a) 9; b) 16; c) 81; d) 121.",
     "a": [
      "a) 3; b) 4; c) 9; d) 11."
     ]
    },
    {
     "n": "2.8",
     "p": 32,
     "q": "Given $324 = 2^2 \\cdot  3^4 = 18^2$, so $\\sqrt{324} = 18$. Find $\\sqrt{129600}$.",
     "a": [
      "$129600 = 2^6 \\cdot  3^4 \\cdot  5^2 = (2^3 \\cdot  3^2 \\cdot  5)^2 = 360^2$.",
      "So $\\sqrt{129600} = 360$."
     ]
    },
    {
     "n": "2.9",
     "p": 32,
     "q": "Find the side of a square with area: a) $81$ dm²; b) $3600$ m²; c) $1$ ha.",
     "a": [
      "a) $9$ dm.",
      "b) $60$ m.",
      "c) $1$ ha $= 10000$ m², so the side is $100$ m."
     ]
    },
    {
     "n": "2.10",
     "p": 32,
     "q": "Use a calculator to find the arithmetic square root, then round (accuracy $0.005$): a) 3; b) 41; c) 2021.",
     "a": [
      "a) $\\approx 1.73$.",
      "b) $\\approx 6.40$.",
      "c) $\\approx 44.96$."
     ]
    },
    {
     "n": "2.11",
     "p": 32,
     "q": "The square of the diagonal of a rectangle equals the sum of the squares of the two sides. A rectangle is 8 dm long and 5 dm wide; how long is its diagonal (rounded to tenths)?",
     "a": [
      "$\\sqrt{8^2 + 5^2} = \\sqrt{89} \\approx 9.4$ (dm)."
     ]
    },
    {
     "n": "2.12",
     "p": 32,
     "q": "How many square tiles of side 50 cm are needed to pave a square yard of $100$ m²?",
     "a": [
      "Each tile is $0.25$ m².",
      "$100 : 0.25 = 400$ tiles are needed."
     ]
    }
   ]
  },
  {
   "id": "c2-b7",
   "title": "Lesson 7. The set of real numbers",
   "goals": [
    "Recognise real numbers, the set $\\mathbb{R}$ and the real number line.",
    "Find opposite numbers and compare real numbers.",
    "Find the absolute value of a real number."
   ],
   "know": [
    "Rational and irrational numbers together are called real numbers. The set of real numbers is written $\\mathbb{R}$.",
    "Every real number is represented by a point on the number line, and conversely.",
    "Two opposite numbers are equally far from the origin O. Compare real numbers by comparing their decimal forms.",
    "The absolute value $|a|$ is the distance from point $a$ to O: $|a| = a$ if $a \\ge 0$, $|a| = -a$ if $a < 0$. We always have $|a| \\ge 0$."
   ],
   "steps": [
    [
     "Does $\\sqrt{3}$ belong to $\\mathbb{Q}$? Does it belong to $\\mathbb{R}$?",
     "It does not belong to $\\mathbb{Q}$ (it is irrational) but it belongs to $\\mathbb{R}$."
    ],
    [
     "Compare $1.(41)$ and $\\sqrt{2}$.",
     "$1.4141\\ldots < 1.41421\\ldots$, so $1.(41) < \\sqrt{2}$."
    ],
    [
     "Find $x$ given $|x| = 4$.",
     "$x = 4$ or $x = -4$."
    ]
   ],
   "example": [
    "Calculate $|{-}\\sqrt{5}| + |2 - 7|$.",
    "$|{-}\\sqrt{5}| = \\sqrt{5}$, $|2 - 7| = |{-}5| = 5$.",
    "The sum is $\\sqrt{5} + 5$."
   ],
   "mistakes": [
    "Thinking that $|a|$ is always equal to $a$.",
    "Taking only the positive solution when solving $|x| = a$.",
    "Confusing the symbol $I$ (irrational) with $\\mathbb{Z}$."
   ],
   "check": [
    [
     "What is the opposite of $\\sqrt{7}$?",
     "$-\\sqrt{7}$."
    ],
    [
     "What is $|{-}0.(3)|$?",
     "$0.(3)$."
    ]
   ],
   "inner": [
    {
     "n": "Luyện tập 1",
     "p": 33,
     "q": "a) Which statements are correct: $\\sqrt{2} \\in \\mathbb{Q}$; $\\pi \\in I$; $15 \\in \\mathbb{R}$? b) Write the opposites of $5.08(299)$ and $-\\sqrt{5}$.",
     "a": [
      "a) Correct: $\\pi \\in I$ and $15 \\in \\mathbb{R}$. Incorrect: $\\sqrt{2} \\in \\mathbb{Q}$.",
      "b) $-5.08(299)$ and $\\sqrt{5}$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 34,
     "q": "Which point in Figure 2.4 represents $-\\sqrt{2}$? What do you notice about the points representing two opposite numbers?",
     "a": [
      "Point N represents $-\\sqrt{2}$.",
      "The points of two opposite numbers lie on different sides of O, at the same distance from it."
     ],
     "f": {
      "num": {
       "lo": -3,
       "hi": 3,
       "parts": 1,
       "pts": [
        [
         "N",
         -1.414
        ],
        [
         "M",
         1.414
        ],
        [
         "O",
         0
        ]
       ],
       "marks": [
        [
         -3,
         "-3"
        ],
        [
         -2,
         "-2"
        ],
        [
         -1,
         "-1"
        ],
        [
         0,
         "0"
        ],
        [
         1,
         "1"
        ],
        [
         2,
         "2"
        ],
        [
         3,
         "3"
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 2",
     "p": 34,
     "q": "A right triangle with legs 1 and 3 has hypotenuse $\\sqrt{10}$. Draw the point representing $-\\sqrt{10}$ on the number line.",
     "a": [
      "Construct a right triangle with legs of 1 and 3 units; its hypotenuse OM has length $\\sqrt{10}$.",
      "Draw the circle with centre O and radius OM; it cuts the number line to the left of O at N. Point N represents $-\\sqrt{10}$."
     ],
     "f": {
      "num": {
       "lo": -4,
       "hi": 1,
       "parts": 1,
       "pts": [
        [
         "N",
         -3.162
        ],
        [
         "O",
         0
        ]
       ],
       "marks": [
        [
         -4,
         "-4"
        ],
        [
         -3,
         "-3"
        ],
        [
         -2,
         "-2"
        ],
        [
         -1,
         "-1"
        ],
        [
         0,
         "0"
        ],
        [
         1,
         "1"
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 3",
     "p": 35,
     "q": "Compare: a) $1.313233\\ldots$ and $1.(32)$; b) $\\sqrt{5}$ and $2.36$.",
     "a": [
      "a) $1.(32) = 1.3232\\ldots > 1.3132\\ldots$",
      "b) $\\sqrt{5} \\approx 2.236 < 2.36$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 35,
     "q": "Show $3$ and $-2$ on the number line. How many units is each point from O?",
     "a": [
      "The point for 3 is 3 units from O; the point for $-2$ is 2 units from O."
     ],
     "f": {
      "num": {
       "lo": -3,
       "hi": 4,
       "parts": 1,
       "pts": [
        [
         "B",
         -2
        ],
        [
         "O",
         0
        ],
        [
         "A",
         3
        ]
       ],
       "marks": [
        [
         -3,
         "-3"
        ],
        [
         -2,
         "-2"
        ],
        [
         -1,
         "-1"
        ],
        [
         0,
         "0"
        ],
        [
         1,
         "1"
        ],
        [
         2,
         "2"
        ],
        [
         3,
         "3"
        ],
        [
         4,
         "4"
        ]
       ]
      }
     }
    },
    {
     "n": "HĐ2",
     "p": 35,
     "q": "Without drawing, give the distances from the points $-4; -1; 0; 1; 4$ to O.",
     "a": [
      "They are $4; 1; 0; 1; 4$ units respectively."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 35,
     "q": "Find the absolute values of $3; -2; 0; 4; -4$.",
     "a": [
      "$|3| = 3$, $|{-}2| = 2$, $|0| = 0$, $|4| = |{-}4| = 4$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 36,
     "q": "Minh wrote $|{-}2.5| = -2.5$. Is that right or wrong?",
     "a": [
      "Wrong. $|{-}2.5| = 2.5$ because an absolute value is never negative."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 36,
     "q": "Calculate: a) $|{-}2.3|$; b) $\\left|\\frac{7}{5}\\right|$; c) $|{-}11|$; d) $|{-}\\sqrt{8}|$.",
     "a": [
      "a) $2.3$; b) $\\frac{7}{5}$; c) $11$; d) $\\sqrt{8}$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 36,
     "q": "List the elements of $A = \\{x \\mid x \\in \\mathbb{Z}, |x| < 5\\}$.",
     "a": [
      "$A = \\{-4; -3; -2; -1; 0; 1; 2; 3; 4\\}$."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.13",
     "p": 36,
     "q": "Let $A = \\{7.1; -2.(61); 0; 5.14; \\frac{4}{7}; \\sqrt{15}; -\\sqrt{81}\\}$. Write the set B of rational numbers and the set C of irrational numbers in A.",
     "a": [
      "$B = \\{7.1; -2.(61); 0; 5.14; \\frac{4}{7}; -\\sqrt{81}\\}$ (note that $-\\sqrt{81} = -9$).",
      "$C = \\{\\sqrt{15}\\}$."
     ]
    },
    {
     "n": "2.14",
     "p": 36,
     "q": "Let $A'$ be the set of opposites of the numbers in set A of exercise 2.13. List $A'$.",
     "a": [
      "$A' = \\{-7.1; 2.(61); 0; -5.14; -\\frac{4}{7}; -\\sqrt{15}; \\sqrt{81}\\}$."
     ]
    },
    {
     "n": "2.15",
     "p": 36,
     "q": "Which real numbers do the points A, B, C, D on the two number lines (each large interval divided into 10 parts) represent?",
     "a": [
      "A: $0.65$; B: $0.95$.",
      "C: $4.615$; D: $4.65$."
     ],
     "f": [
      {
       "num": {
        "lo": 0,
        "hi": 1,
        "parts": 10,
        "pts": [
         [
          "A",
          0.65
         ],
         [
          "B",
          0.95
         ]
        ],
        "marks": [
         [
          0,
          "O"
         ],
         [
          1,
          "1"
         ]
        ]
       }
      },
      {
       "num": {
        "lo": 4.6,
        "hi": 4.7,
        "parts": 10,
        "pts": [
         [
          "C",
          4.615
         ],
         [
          "D",
          4.65
         ]
        ],
        "marks": [
         [
          4.6,
          "4,6"
         ],
         [
          4.7,
          "4,7"
         ]
        ]
       }
      }
     ]
    },
    {
     "n": "2.16",
     "p": 36,
     "q": "Calculate: a) $|{-}3.5|$; b) $\\left|\\frac{-4}{9}\\right|$; c) $|0|$; d) $|2.0(3)|$.",
     "a": [
      "a) $3.5$; b) $\\frac{4}{9}$; c) $0$; d) $2.0(3)$."
     ]
    },
    {
     "n": "2.17",
     "p": 36,
     "q": "Give the sign and absolute value of: a) $a = 1.25$; b) $b = -4.1$; c) $c = -1.414213562\\ldots$",
     "a": [
      "a) Positive, $|a| = 1.25$.",
      "b) Negative, $|b| = 4.1$.",
      "c) Negative, $|c| = 1.414213562\\ldots$"
     ]
    },
    {
     "n": "2.18",
     "p": 36,
     "q": "Find all real numbers $x$ with $|x| = 2.5$.",
     "a": [
      "$x = 2.5$ or $x = -2.5$."
     ]
    }
   ]
  },
  {
   "id": "c2-lt1",
   "title": "Mixed practice",
   "ex": [
    {
     "n": "2.19",
     "p": 38,
     "q": "Given $\\frac{17}{80}; \\frac{611}{125}; \\frac{133}{91}; \\frac{9}{8}$. a) Which fraction cannot be written as a terminating decimal? b) Compare that fraction with $\\sqrt{2} = 1.414213562\\ldots$",
     "a": [
      "a) $\\frac{133}{91} = \\frac{19}{13}$; the denominator 13 has a prime factor other than 2 and 5, so it has no terminating form.",
      "b) $\\frac{19}{13} = 1.4615\\ldots > \\sqrt{2}$."
     ]
    },
    {
     "n": "2.20",
     "p": 38,
     "q": "a) Write $\\frac{1}{9}$ and $\\frac{1}{99}$ as recurring decimals and comment. b) Predict the decimal form of $\\frac{1}{999}$.",
     "a": [
      "a) $\\frac{1}{9} = 0.(1)$; $\\frac{1}{99} = 0.(01)$. A denominator of $n$ nines gives a period of $n$ digits ending in 1.",
      "b) $\\frac{1}{999} = 0.(001)$."
     ]
    },
    {
     "n": "2.21",
     "p": 38,
     "q": "Write $\\frac{5}{9}$ and $\\frac{5}{99}$ as recurring decimals.",
     "a": [
      "$\\frac{5}{9} = 5 \\cdot  0.(1) = 0.(5)$.",
      "$\\frac{5}{99} = 5 \\cdot  0.(01) = 0.(05)$."
     ]
    },
    {
     "n": "2.22",
     "p": 38,
     "q": "There are three points A, B, C on the number line. a) Which decimals do A and B represent? b) Round the number represented by C with accuracy $0.05$.",
     "a": [
      "a) A: $13.4$; B: $14.2$.",
      "b) The number represented by C is about $14.58$, which rounds to $14.6$."
     ],
     "f": {
      "num": {
       "lo": 13,
       "hi": 15.5,
       "parts": 10,
       "pts": [
        [
         "A",
         13.4
        ],
        [
         "B",
         14.2
        ],
        [
         "C",
         14.58
        ]
       ],
       "marks": [
        [
         13,
         "13"
        ],
        [
         14,
         "14"
        ],
        [
         15,
         "15"
        ]
       ]
      }
     }
    },
    {
     "n": "2.23",
     "p": 38,
     "q": "Replace “?” with a suitable digit: a) $-7.02 < -7.?(1)$; b) $-15.3?021 < -15.3819$.",
     "a": [
      "a) $-7.0(1) > -7.02$, so ? $= 0$.",
      "b) We need $15.3?021 > 15.3819$, so ? $= 9$."
     ]
    },
    {
     "n": "2.24",
     "p": 38,
     "q": "Compare: a) $12.26$ and $12.(24)$; b) $31.3(5)$ and $29.9(8)$.",
     "a": [
      "a) $12.26 > 12.2424\\ldots$",
      "b) $31.3(5) > 29.9(8)$ because $31 > 29$."
     ]
    },
    {
     "n": "2.25",
     "p": 38,
     "q": "Calculate: a) $\\sqrt{1}$; b) $\\sqrt{1 + 2 + 1}$; c) $\\sqrt{1 + 2 + 3 + 2 + 1}$.",
     "a": [
      "a) $1$; b) $\\sqrt{4} = 2$; c) $\\sqrt{9} = 3$."
     ]
    },
    {
     "n": "2.26",
     "p": 38,
     "q": "Calculate: a) $(\\sqrt{3})^2$; b) $(\\sqrt{21})^2$.",
     "a": [
      "a) $3$; b) $21$."
     ]
    }
   ]
  },
  {
   "id": "c2-cc",
   "title": "Chapter II review exercises",
   "ex": [
    {
     "n": "2.27",
     "p": 39,
     "q": "Use a calculator to round $a = \\sqrt{2}$, $b = \\sqrt{5}$ to one decimal place, then find their sum.",
     "a": [
      "$a \\approx 1.4$; $b \\approx 2.2$; the sum is $3.6$."
     ]
    },
    {
     "n": "2.28",
     "p": 39,
     "q": "Measure the length of the broken line ABC in Figure 2.8 (three 1 cm squares side by side; B is at the top after two squares, C at the bottom right corner), round to one decimal place and compare with exercise 2.27.",
     "a": [
      "AB ≈ $2.2$ cm ($= \\sqrt{5}$), BC ≈ $1.4$ cm ($= \\sqrt{2}$).",
      "The broken line is about $3.6$ cm long, matching the result of exercise 2.27."
     ],
     "f": "A 10,80 w; B 130,20 n; C 190,80 e; _1 10,20; _2 70,20; _3 190,20; _4 70,80; _5 130,80; d A _1 _3 C; d _2 _4; d B _5; s A B C A; txt -6,50 1 cm"
    },
    {
     "n": "2.29",
     "p": 39,
     "q": "Cut a 10 m rope into 7 equal pieces. a) Write the length of each piece as a recurring decimal. b) Make a square from 4 pieces; find its perimeter by measuring and by the formula $C = 4 \\cdot  \\frac{10}{7}$, then compare.",
     "a": [
      "a) $\\frac{10}{7} = 1.(428571)$ m.",
      "b) Measuring: each piece is about 1.43 m, so the perimeter is about 5.72 m. Calculating: $C = \\frac{40}{7} \\approx 5.71$ m.",
      "The two results differ very little."
     ]
    },
    {
     "n": "2.30",
     "p": 39,
     "q": "a) Let $a = -1.25$, $b = -2.3$. Compare $a$ with $b$ and $|a|$ with $|b|$. b) Use the remark “of two negative numbers, the one with the larger absolute value is the smaller” to compare $-12.7$ and $-7.12$.",
     "a": [
      "a) $a > b$ while $|a| < |b|$.",
      "b) $12.7 > 7.12$, so $-12.7 < -7.12$."
     ]
    },
    {
     "n": "2.31",
     "p": 39,
     "q": "Let $a = 2.1$, $b = -5.2$. a) Comment on $ab$ and $-|a| \\cdot  |b|$. b) Use the rule for multiplying numbers of different signs to calculate $(-2.5) \\cdot  3$.",
     "a": [
      "a) $ab = -10.92 = -|a| \\cdot  |b|$.",
      "b) $(-2.5) \\cdot  3 = -(2.5 \\cdot  3) = -7.5$."
     ]
    }
   ]
  }
 ]
});
