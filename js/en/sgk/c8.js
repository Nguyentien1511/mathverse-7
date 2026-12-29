/* Tệp sinh tự động bởi i18n/build.mjs từ js/sgk/c8.js – đừng sửa trực tiếp. */
/* Chương VIII. Làm quen với biến cố và xác suất của biến cố – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chapter VIII. Events and their probability",
 "tap": 2,
 "sections": [
  {
   "id": "c8-b29",
   "title": "Lesson 29. Introduction to events",
   "goals": [
    "Recognise certain, impossible and random events.",
    "Classify events in games and in daily life.",
    "Make up examples of each kind of event."
   ],
   "know": [
    "Things and phenomena that happen in nature or in a game are called events.",
    "A certain event: known in advance to always happen.",
    "An impossible event: known in advance never to happen.",
    "A random event: we cannot know in advance whether it will happen."
   ],
   "steps": [
    [
     "Roll a die: is “the number of dots is less than 7” sure to happen?",
     "Yes, because every face is from 1 to 6: a certain event."
    ],
    [
     "“Tomorrow the Sun rises in the west”?",
     "Never: an impossible event."
    ],
    [
     "“Rolling two dice gives two sixes”?",
     "It may or may not happen: a random event."
    ]
   ],
   "example": [
    "A bag holds 5 white marbles and 5 black ones. Classify: “drawing a white marble”, “drawing a white or black marble”, “drawing a red marble”.",
    "Look at all possible outcomes: a white or a black marble.",
    "They are, in order: random; certain; impossible."
   ],
   "mistakes": [
    "Thinking that an unlikely event is an impossible one.",
    "Not listing all possible outcomes.",
    "Treating a frequent event as certain."
   ],
   "check": [
    [
     "Rolling a die and getting 0 dots: what kind of event?",
     "Impossible."
    ],
    [
     "What kind of event is “It will rain tomorrow”?",
     "Random."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 48,
     "q": "Which events cannot be known in advance: (1) next July the Red River flood exceeds alarm level 3; (2) tomorrow the Sun rises in the west; (3) six storms make landfall next year; (4) both of two dice show 6; (5) one die shows fewer than 7 dots?",
     "a": [
      "(1), (3), (4)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 48,
     "q": "Of these five events, for which can we know for sure in advance whether they happen?",
     "a": [
      "(2): it certainly does not happen.",
      "(5): it certainly happens."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 48,
     "q": "Which events are certain, impossible, random?",
     "a": [
      "Certain: (5). Impossible: (2). Random: (1), (3), (4)."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 49,
     "q": "Choose a word (random, certain, impossible). Two people each roll a die: A “the total is greater than 1”, B “the total is 7”. A bag of balls is numbered 3; 6; 9; 12; 15; 18; 24: C “the number drawn is divisible by 3”, D “the number drawn is divisible by 7”.",
     "a": [
      "A is certain; B is random.",
      "C is certain; D is impossible."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 49,
     "q": "Lan plays the Lucky Wheel (Figure 8.1). Classify: A “the score is greater than 500”, B “less than 100”, C “the score is a multiple of 100”.",
     "a": [
      "A is random; B is impossible; C is certain."
     ],
     "f": {
      "spin": {
       "t": "Lucky Wheel",
       "l": [
        "2000",
        "400",
        "300",
        "100",
        "200",
        "400",
        "1000",
        "500",
        "100",
        "300",
        "200",
        "1000"
       ]
      }
     }
    },
    {
     "n": "Thử thách nhỏ",
     "p": 50,
     "q": "Bag I holds only black marbles. Draw one marble from each bag; you win if there is a red one. What must bag II contain so that “the player wins” is: a) certain; b) impossible; c) random?",
     "a": [
      "a) Bag II holds only red marbles.",
      "b) Bag II holds no red marbles.",
      "c) Bag II holds both red marbles and marbles of other colours."
     ]
    }
   ],
   "ex": [
    {
     "n": "8.1",
     "p": 50,
     "q": "A bag holds 5 white and 5 black marbles; one is drawn at random. Classify: A “a white marble”, B “a black marble”, C “a white or black marble”, D “a red marble”.",
     "a": [
      "A, B: random.",
      "C: certain.",
      "D: impossible."
     ]
    },
    {
     "n": "8.2",
     "p": 50,
     "q": "Two boxes each hold cards numbered 1 to 6; draw one card from each. Fill in the kind of each event in the table.",
     "a": [
      "Difference less than 3: random.",
      "Sum equal to 7: random.",
      "Sum greater than 1: certain.",
      "Difference equal to 6: impossible (the largest is only 5)."
     ],
     "f": {
      "tab": [
       [
        "Event",
        "Kind"
       ],
       [
        "Difference of the two numbers less than 3",
        "?"
       ],
       [
        "Sum of the two numbers equal to 7",
        "?"
       ],
       [
        "Sum of the two numbers greater than 1",
        "?"
       ],
       [
        "Difference of the two numbers equal to 6",
        "?"
       ]
      ]
     }
    },
    {
     "n": "8.3",
     "p": 50,
     "q": "Choose a number at random from {2; 3; 5; 6; 7; 8; 10}. Classify: A “a prime number”, B “less than 11”, C “a square number”, D “an even number”, E “greater than 1”.",
     "a": [
      "A, D: random.",
      "B, E: certain.",
      "C: impossible."
     ]
    }
   ]
  },
  {
   "id": "c8-b30",
   "title": "Lesson 30. Introduction to the probability of an event",
   "goals": [
    "Recognise that probability measures how likely an event is to happen.",
    "Compare how likely events are.",
    "Calculate probabilities when the outcomes are equally likely."
   ],
   "know": [
    "The probability of an event is a number from 0 to 1 (or 0% to 100%) measuring how likely it is to happen.",
    "An impossible event has probability 0; a certain event has probability 1.",
    "If there are $k$ equally likely events and exactly one of them always happens, each has probability $\\frac{1}{k}$.",
    "The closer the probability is to 1, the more likely the event."
   ],
   "steps": [
    [
     "A box has 13 red marbles and 7 black ones. Which colour are you more likely to draw?",
     "Red, because there are more red marbles."
    ],
    [
     "Rolling a fair die, how many equally likely outcomes are there?",
     "Six outcomes."
    ],
    [
     "So what is the probability of getting 2 dots?",
     "$\\frac{1}{6}$."
    ]
   ],
   "example": [
    "Choose a number at random from 11; 12; 13; 14. Find the probability of choosing a prime.",
    "The primes are 11 and 13: two of four equally likely outcomes.",
    "The probability is $\\frac{2}{4} = \\frac{1}{2}$."
   ],
   "mistakes": [
    "Using $\\frac{1}{k}$ when the outcomes are not equally likely.",
    "Writing a probability greater than 1.",
    "Thinking that after many rolls without a 6, the next roll is bound to be a 6."
   ],
   "check": [
    [
     "The probability that a die shows a number less than 7?",
     "1."
    ],
    [
     "Draw 1 of 5 cards, each with a different number. The probability of getting one particular card?",
     "$\\frac{1}{5}$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 51,
     "q": "Choose a phrase (impossible, unlikely, likely, certain): a) It is … for me to walk 20 km without a rest; b) … for snow to fall in Hanoi in winter; c) An is a good student; it is … that he will be top of the national high school exam.",
     "a": [
      "a) Unlikely (or impossible, depending on the person).",
      "b) Unlikely.",
      "c) Unlikely: only a very few people come top in the country, and being a good student is not enough to be sure."
     ]
    },
    {
     "n": "HĐ2",
     "p": 51,
     "q": "A box has 13 red marbles and 7 black ones. Nam draws one at random; which colour is more likely?",
     "a": [
      "Red."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 52,
     "q": "According to Figure 8.2 (Hanoi forecast 8 to 12 May 2021), on which day is the chance of rain greatest, and on which smallest?",
     "a": [
      "Greatest: 8 May (40%).",
      "Smallest: 11 May (13%)."
     ],
     "f": {
      "tab": [
       [
        "Date",
        "8/5",
        "9/5",
        "10/5",
        "11/5",
        "12/5"
       ],
       [
        "Chance of rain",
        "40%",
        "24%",
        "22%",
        "13%",
        "24%"
       ]
      ]
     }
    },
    {
     "n": "Luyện tập 2",
     "p": 53,
     "q": "Roll two dice together. Find the probability that the total is less than 13, and that the total is 1.",
     "a": [
      "The largest total is 12, so “less than 13” is certain: probability 1.",
      "The smallest total is 2, so “equal to 1” is impossible: probability 0."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 54,
     "q": "Secret door game: three doors, one hides a prize. The probability of picking the prize door?",
     "a": [
      "The three doors are equally likely, so the probability is $\\frac{1}{3}$."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 54,
     "q": "Roll a fair die. The probability of getting 2 dots?",
     "a": [
      "$\\frac{1}{6}$."
     ]
    }
   ],
   "ex": [
    {
     "n": "8.4",
     "p": 55,
     "q": "Mai and Viet each roll a die. Find the probability that: a) the total is greater than 1; b) the product is greater than 36.",
     "a": [
      "a) Certain: 1.",
      "b) Impossible (the largest product is 36): 0."
     ]
    },
    {
     "n": "8.5",
     "p": 55,
     "q": "Paul the octopus picks at random one of two food boxes bearing the flags of the Netherlands and Spain. The probability that Paul predicts a Spanish win?",
     "a": [
      "The two boxes are equally likely, so the probability is $\\frac{1}{2}$."
     ]
    },
    {
     "n": "8.6",
     "p": 55,
     "q": "A group has 5 boys and 5 girls; one student is called at random. A “a boy is called”, B “a girl is called”. a) Are A and B equally likely? b) Find the probabilities.",
     "a": [
      "a) Yes, because there are as many boys as girls.",
      "b) Each event has probability $\\frac{1}{2}$."
     ]
    },
    {
     "n": "8.7",
     "p": 55,
     "q": "Roll a fair die. Find the probability of: A “fewer than 7 dots”, B “0 dots”, C “6 dots”.",
     "a": [
      "$P(A) = 1$; $P(B) = 0$; $P(C) = \\frac{1}{6}$."
     ]
    }
   ]
  },
  {
   "id": "c8-lt1",
   "title": "Mixed practice",
   "ex": [
    {
     "n": "8.8",
     "p": 57,
     "q": "A bag of cards numbered 9; 12; 15; 18; 21; 24; draw one card. Classify: A “even”, B “divisible by 3”, C “divisible by 10”.",
     "a": [
      "A is random; B is certain; C is impossible."
     ]
    },
    {
     "n": "8.9",
     "p": 57,
     "q": "Vuong and Tron each roll a die. Find the probability that: a) the difference is 6; b) the numbers on both dice are less than 7.",
     "a": [
      "a) The largest difference is 5, so the probability is 0.",
      "b) Certain, probability 1."
     ]
    },
    {
     "n": "8.10",
     "p": 57,
     "q": "A box has 15 green balls and 15 red ones; one is drawn. A “a red ball”, B “a green ball”. a) Are they equally likely? b) Find the probabilities.",
     "a": [
      "a) Yes, because there are equal numbers of each colour.",
      "b) $P(A) = P(B) = \\frac{1}{2}$."
     ]
    },
    {
     "n": "8.11",
     "p": 57,
     "q": "Choose one of the four numbers 11; 12; 13; 14 at random. Find the probability of choosing: a) a number divisible by 5; b) a two-digit number; c) a prime; d) a number divisible by 6.",
     "a": [
      "a) 0.",
      "b) 1.",
      "c) $\\frac{1}{2}$ (11 and 13).",
      "d) $\\frac{1}{4}$ (12)."
     ]
    }
   ]
  },
  {
   "id": "c8-cc",
   "title": "Chapter VIII review exercises",
   "ex": [
    {
     "n": "8.12",
     "p": 58,
     "q": "A bag of balls numbered 5; 10; 15; 20; 30; 35; 40. Classify: A “a square number”, B “divisible by 3”, C “divisible by 5”.",
     "a": [
      "A is impossible; B is random; C is certain."
     ]
    },
    {
     "n": "8.13",
     "p": 58,
     "q": "A crate holds 5 red balls, 10 blue ones and 20 yellow ones. Which colour is most likely to be drawn?",
     "a": [
      "Yellow, because there are the most yellow balls."
     ]
    },
    {
     "n": "8.14",
     "p": 58,
     "q": "A box of cards numbered 2; 3; 4; 5; 6; 7; 8; draw one. Find the probability of drawing a card: a) with a number less than 10; b) with the number 1; c) with the number 8.",
     "a": [
      "a) 1.",
      "b) 0.",
      "c) $\\frac{1}{7}$."
     ]
    },
    {
     "n": "8.15",
     "p": 58,
     "q": "A round card divided into 8 equal parts numbered 1 to 8 is spun by Viet. a) Find the probability that the arrow points to an odd number; to 6. b) Sectors 1–2 score 100 points, 3–4 score 200, 5–6 score 300, 7–8 score 400. Are the four events A, B, C, D (scoring 100, 200, 300, 400) equally likely? Find their probabilities.",
     "a": [
      "a) Odd number: $\\frac{4}{8} = \\frac{1}{2}$; 6: $\\frac{1}{8}$.",
      "b) Yes, each event covers 2 of the 8 equal parts.",
      "Each event has probability $\\frac{1}{4}$."
     ],
     "f": {
      "spin": {
       "t": "Spinning card",
       "l": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8"
       ]
      }
     }
    }
   ]
  }
 ]
});
