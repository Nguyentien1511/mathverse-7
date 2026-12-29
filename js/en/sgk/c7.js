/* Tệp sinh tự động bởi i18n/build.mjs từ js/sgk/c7.js – đừng sửa trực tiếp. */
/* Chương VII. Biểu thức đại số và đa thức một biến – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chapter VII. Algebraic expressions and polynomials in one variable",
 "tap": 2,
 "sections": [
  {
   "id": "c7-b24",
   "title": "Lesson 24. Algebraic expressions",
   "goals": [
    "Recognise numerical expressions, algebraic expressions and variables.",
    "Write algebraic expressions for quantities.",
    "Evaluate an expression for given values of the variables."
   ],
   "know": [
    "A numerical expression contains only numbers and operations. An algebraic expression may also contain letters standing for numbers.",
    "A letter standing for an arbitrary number is called a variable.",
    "To evaluate an expression, substitute the value of the variable and carry out the operations in the correct order.",
    "We may write $3x$ for $3 \\cdot  x$ and $xy$ for $x \\cdot  y$."
   ],
   "steps": [
    [
     "A rectangle is $x$ cm wide and its length is 3 cm more than its width. What is the length?",
     "$x + 3$ (cm)."
    ],
    [
     "How is the perimeter written?",
     "$2(x + x + 3) = 4x + 6$ (cm)."
    ],
    [
     "What is the perimeter when $x = 5$?",
     "$4 \\cdot  5 + 6 = 26$ (cm)."
    ]
   ],
   "example": [
    "Evaluate $y^2 - 2y + 1$ at $y = -3$.",
    "Substitute $y = -3$, remembering to put the negative number in brackets: $(-3)^2 - 2 \\cdot  (-3) + 1$.",
    "$= 9 + 6 + 1 = 16$."
   ],
   "mistakes": [
    "Substituting a negative number without brackets: writing $-3^2$ instead of $(-3)^2$.",
    "Confusing $2x$ with $x^2$.",
    "Writing “half the sum” as $\\frac{x}{2} + y$."
   ],
   "check": [
    [
     "The expression for “the square of the sum of $a$ and $b$”?",
     "$(a + b)^2$."
    ],
    [
     "$3x + 2$ at $x = -1$?",
     "$-1$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 23,
     "q": "Which are numerical expressions and which contain letters: a) $23 + 8 \\cdot  9$; b) $3a + 7$; c) $(3^4 - 5) : 8$; d) $\\left(\\frac{3}{x} - y^2\\right) + 2$?",
     "a": [
      "Numerical expressions: a), c).",
      "Expressions with letters: b), d)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 23,
     "q": "Write the expression for the perimeter of a rectangle with width $x$ cm and length 3 cm more than the width.",
     "a": [
      "$2(x + x + 3) = 4x + 6$ (cm)."
     ]
    },
    {
     "n": "Luyện tập",
     "p": 23,
     "q": "Name the variables: a) $3x^2 - 1$; b) $3a + b$.",
     "a": [
      "a) The variable is $x$.",
      "b) The variables are $a$ and $b$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 24,
     "q": "Driving at 40 km/h for $x$ hours, then walking at 5 km/h for $y$ hours. a) Write the expression for the total distance. b) Evaluate it when $x = 2.5$; $y = 0.5$.",
     "a": [
      "a) $40x + 5y$ (km).",
      "b) $40 \\cdot  2.5 + 5 \\cdot  0.5 = 102.5$ (km)."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.1",
     "p": 24,
     "q": "Write algebraic expressions: a) half the sum of $x$ and $y$; b) the sum of $x$ and $y$ multiplied by the product of $x$ and $y$.",
     "a": [
      "a) $\\frac{x + y}{2}$.",
      "b) $(x + y)xy$."
     ]
    },
    {
     "n": "7.2",
     "p": 24,
     "q": "Write the expression for the area of a trapezium with bases $a$, $b$ and height $h$.",
     "a": [
      "$S = \\frac{(a + b)h}{2}$."
     ]
    },
    {
     "n": "7.3",
     "p": 24,
     "q": "Evaluate: a) $4x + 3$ at $x = 5.8$; b) $y^2 - 2y + 1$ at $y = 2$; c) $(2m + n)(m - n)$ at $m = 5.4$; $n = 3.2$.",
     "a": [
      "a) $26.2$.",
      "b) $1$.",
      "c) $14 \\cdot  2.2 = 30.8$."
     ]
    },
    {
     "n": "7.4",
     "p": 24,
     "q": "The first pump delivers $5$ m³ per hour and the second $3.5$ m³. a) Write the expression for the amount of water when pump 1 runs for $x$ hours and pump 2 for $y$ hours. b) Evaluate it when $x = 2$, $y = 3$.",
     "a": [
      "a) $5x + 3.5y$ (m³).",
      "b) $5 \\cdot  2 + 3.5 \\cdot  3 = 20.5$ (m³)."
     ]
    }
   ]
  },
  {
   "id": "c7-b25",
   "title": "Lesson 25. Polynomials in one variable",
   "goals": [
    "Recognise monomials, polynomials in one variable, coefficients and degrees.",
    "Simplify a polynomial and arrange it in decreasing powers of the variable.",
    "Evaluate polynomials and find their zeros."
   ],
   "know": [
    "A monomial in one variable has the form $ax^n$: $a$ is the coefficient and $n$ the degree. A polynomial is a sum of monomials in the same variable.",
    "Simplifying: add the terms of the same degree. Then arrange them in decreasing degree.",
    "The degree of a polynomial is the degree of its highest-degree term; the coefficient of that term is the leading coefficient; the term of degree 0 is the constant term.",
    "The number $a$ is a zero of the polynomial $F(x)$ if $F(a) = 0$."
   ],
   "steps": [
    [
     "Simplify $5x^3 + x^3$.",
     "$6x^3$: add the coefficients and keep the degree."
    ],
    [
     "What is the degree of $-3x^4 + 5x^2 - 2x + 1$?",
     "Degree 4, leading coefficient $-3$, constant term $1$."
    ],
    [
     "How do you know whether $x = 2$ is a zero of $x^2 - 4$?",
     "Calculate $2^2 - 4 = 0$, so it is a zero."
    ]
   ],
   "example": [
    "Simplify $P = 2x^3 - 5x^2 + 4x^3 + 4x + 9 + x$.",
    "Group: $(2x^3 + 4x^3) - 5x^2 + (4x + x) + 9$.",
    "$P = 6x^3 - 5x^2 + 5x + 9$."
   ],
   "mistakes": [
    "Finding the degree before simplifying.",
    "Adding the exponents as well when adding terms of the same degree.",
    "Finding one zero and stopping, missing the others."
   ],
   "check": [
    [
     "Is $7$ a polynomial? Of what degree?",
     "Yes, of degree 0."
    ],
    [
     "The zero of $2x - 6$?",
     "$x = 3$."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 25,
     "q": "Give the coefficient and degree of: a) $2x^6$; b) $-\\frac{1}{5}x^2$; c) $-8$; d) $3^2x$.",
     "a": [
      "a) coefficient 2, degree 6.",
      "b) coefficient $-\\frac{1}{5}$, degree 2.",
      "c) coefficient $-8$, degree 0.",
      "d) coefficient 9, degree 1."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 26,
     "q": "Is every real number a polynomial? Why?",
     "a": [
      "Yes. A real number is a monomial of degree 0 (the number 0 is the zero polynomial), so it is also a polynomial."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 26,
     "q": "Calculate: a) $5x^3 + x^3$; b) $\\frac{7}{4}x^5 - \\frac{3}{4}x^5$; c) $(-0.25x^2) \\cdot  (8x^3)$.",
     "a": [
      "a) $6x^3$.",
      "b) $x^5$.",
      "c) $-2x^5$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 26,
     "q": "List the terms of $B = 2x^4 - 3x^2 + x + 1$.",
     "a": [
      "$2x^4$; $-3x^2$; $x$; $1$."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 27,
     "q": "Simplify $P = 2x^3 - 5x^2 + 4x^3 + 4x + 9 + x$.",
     "a": [
      "$P = 6x^3 - 5x^2 + 5x + 9$."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 27,
     "q": "Simplify and arrange: a) $A = 3x - 4x^4 + x^3$; b) $B = -2x^3 - 5x^2 + 2x^3 + 4x + x^2 - 5$; c) $C = x^5 - \\frac{1}{2}x^3 + \\frac{3}{4}x - x^5 + 6x^2 - 2$.",
     "a": [
      "a) $A = -4x^4 + x^3 + 3x$.",
      "b) $B = -4x^2 + 4x - 5$.",
      "c) $C = -\\frac{1}{2}x^3 + 6x^2 + \\frac{3}{4}x - 2$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 28,
     "q": "Let $P = -3x^4 + 5x^2 - 2x + 1$. Find the degrees of its terms.",
     "a": [
      "They are 4; 2; 1; 0."
     ]
    },
    {
     "n": "HĐ2",
     "p": 28,
     "q": "In $P$, which term has the highest degree? Give its coefficient and degree.",
     "a": [
      "$-3x^4$: coefficient $-3$, degree 4."
     ]
    },
    {
     "n": "HĐ3",
     "p": 28,
     "q": "In $P$, which term has degree 0?",
     "a": [
      "The term $1$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 28,
     "q": "A non-zero number is also a polynomial. What is its degree?",
     "a": [
      "It is 0."
     ]
    },
    {
     "n": "Luyện tập 5",
     "p": 28,
     "q": "Find the degree, leading coefficient and constant term: a) $5x^2 - 2x + 1 - 3x^4$; b) $1.5x^2 - 3.4x^4 + 0.5x^2 - 1$.",
     "a": [
      "a) $-3x^4 + 5x^2 - 2x + 1$: degree 4; leading coefficient $-3$; constant term $1$.",
      "b) $-3.4x^4 + 2x^2 - 1$: degree 4; leading coefficient $-3.4$; constant term $-1$."
     ]
    },
    {
     "n": "HĐ4",
     "p": 29,
     "q": "Let $G(x) = x^2 - 4$. Calculate $G(-2)$, $G(-1)$, $G(0)$, $G(1)$, $G(2)$.",
     "a": [
      "They are $0; -3; -4; -3; 0$."
     ]
    },
    {
     "n": "HĐ5",
     "p": 29,
     "q": "For which values of $x$ is $G(x) = 0$?",
     "a": [
      "$x = 2$ or $x = -2$."
     ]
    },
    {
     "n": "Luyện tập 6",
     "p": 29,
     "q": "1. Calculate $F(x) = 2x^2 - 3x - 2$ at $x = -1; 0; 1; 2$ and hence find one zero. 2. Find the zeros of $E(x) = x^2 + x$.",
     "a": [
      "1. $F(-1) = 3$; $F(0) = -2$; $F(1) = -3$; $F(2) = 0$. So $x = 2$ is a zero.",
      "2. $E(x) = x(x + 1)$, so its zeros are $x = 0$ and $x = -1$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 29,
     "q": "Height of an object thrown upwards: $H(x) = -5x^2 + 15x$ (metres, after $x$ seconds). a) Degree, leading coefficient, constant term. b) Why is $x = 0$ a zero? c) Calculate $H(1), H(2), H(3)$ and say after how long the object hits the ground.",
     "a": [
      "a) Degree 2; leading coefficient $-5$; constant term $0$.",
      "b) $H(0) = 0$: before it is thrown the object is on the ground.",
      "c) $H(1) = 10$, $H(2) = 10$, $H(3) = 0$. After 3 seconds the object falls back to the ground."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.5",
     "p": 30,
     "q": "Calculate, then give the coefficient and degree: a) $\\left(\\frac{1}{2}x^3\\right) \\cdot  (-4x^2)$; b) $\\frac{1}{2}x^3 - \\frac{5}{2}x^3$.",
     "a": [
      "a) $-2x^5$: coefficient $-2$, degree 5.",
      "b) $-2x^3$: coefficient $-2$, degree 3."
     ]
    },
    {
     "n": "7.6",
     "p": 30,
     "q": "Let $A(x) = x^3 + \\frac{3}{2}x - 7x^4 + \\frac{1}{2}x - 4x^2 + 9$ and $B(x) = x^5 - 3x^2 + 8x^4 - 5x^2 - x^5 + x - 7$. a) Simplify and arrange. b) Find the degree, leading coefficient and constant term.",
     "a": [
      "a) $A(x) = -7x^4 + x^3 - 4x^2 + 2x + 9$; $B(x) = 8x^4 - 8x^2 + x - 7$.",
      "b) A: degree 4, leading coefficient $-7$, constant term $9$. B: degree 4, leading coefficient $8$, constant term $-7$."
     ]
    },
    {
     "n": "7.7",
     "p": 30,
     "q": "Let $P(x) = 5x^3 + 2x^4 - x^2 + 3x^2 - x^3 - 2x^4 - 4x^3$ and $Q(x) = 3x - 4x^3 + 8x^2 - 5x + 4x^3 + 5$. a) Simplify. b) Calculate $P(1), P(0), Q(-1), Q(0)$.",
     "a": [
      "a) $P(x) = 2x^2$; $Q(x) = 8x^2 - 2x + 5$.",
      "b) $P(1) = 2$; $P(0) = 0$; $Q(-1) = 15$; $Q(0) = 5$."
     ]
    },
    {
     "n": "7.8",
     "p": 30,
     "q": "Pump 1 delivers 22 m³/h and pump 2 delivers 16 m³/h. Both run for $x$ hours, then pump 2 runs 0.5 hours more and the tank is full; at the start it held 1.5 m³. Write the polynomial for the capacity of the tank and find its leading coefficient and constant term.",
     "a": [
      "$V(x) = 1.5 + 22x + 16x + 16 \\cdot  0.5 = 38x + 9.5$.",
      "Leading coefficient 38; constant term $9.5$."
     ]
    },
    {
     "n": "7.9",
     "p": 30,
     "q": "Write a polynomial $F(x)$ of degree 3 in which the coefficients of $x^2$ and $x$ are both 2, the leading coefficient is $-6$ and the constant term is 3.",
     "a": [
      "$F(x) = -6x^3 + 2x^2 + 2x + 3$."
     ]
    },
    {
     "n": "7.10",
     "p": 30,
     "q": "a) Is $x = -\\frac{1}{8}$ a zero of $P(x) = 4x + \\frac{1}{2}$? b) Among $1; -1; 2$, which is a zero of $Q(x) = x^2 + x - 2$?",
     "a": [
      "a) $P\\left(-\\frac{1}{8}\\right) = 0$, so it is.",
      "b) $Q(1) = 0$, $Q(-1) = -2$, $Q(2) = 4$. The zero is $x = 1$."
     ]
    },
    {
     "n": "7.11",
     "p": 30,
     "q": "Quynh has 100 thousand dong and buys a set of tools for 37 thousand and a book costing $x$ thousand dong. a) Write the polynomial for the money left and give its degree. b) After buying them there is no money left; how much was the book?",
     "a": [
      "a) $100 - 37 - x = -x + 63$, degree 1.",
      "b) $-x + 63 = 0$, so $x = 63$ (thousand dong)."
     ]
    }
   ]
  },
  {
   "id": "c7-b26",
   "title": "Lesson 26. Adding and subtracting polynomials in one variable",
   "goals": [
    "Add and subtract two polynomials horizontally and in columns.",
    "Add and subtract several polynomials.",
    "Apply this to real-life problems."
   ],
   "know": [
    "Addition: group the terms of the same degree and add their coefficients.",
    "Subtraction: remove the brackets (changing the sign of every term of the polynomial being subtracted), then simplify.",
    "Column layout: write terms of the same degree in the same column; leave a gap or write 0 for a missing degree."
   ],
   "steps": [
    [
     "What do you get when you remove the brackets in $-(-x^3 + 4x^2 - 2x + 1)$?",
     "$x^3 - 4x^2 + 2x - 1$."
    ],
    [
     "Which terms go in the same column as $3x^3$?",
     "The terms of degree 3."
    ],
    [
     "How do you check the result of a subtraction?",
     "Add the difference to the polynomial subtracted; you must get the original polynomial."
    ]
   ],
   "example": [
    "Calculate the sum of $x^3 - 5x + 2$ and $x^3 - x^2 + 6x - 4$.",
    "$(x^3 + x^3) - x^2 + (-5x + 6x) + (2 - 4)$.",
    "$= 2x^3 - x^2 + x - 2$."
   ],
   "mistakes": [
    "Changing the sign of only the first term when removing brackets preceded by a minus sign.",
    "Misaligning the degrees in the column layout.",
    "Adding two terms of different degrees."
   ],
   "check": [
    [
     "$(x^2 + 1) - (x^2 - x)$?",
     "$x + 1$."
    ],
    [
     "$(2x + 3) + (-2x + 1)$?",
     "$4$."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 32,
     "q": "Find the sum of $x^3 - 5x + 2$ and $x^3 - x^2 + 6x - 4$.",
     "a": [
      "$2x^3 - x^2 + x - 2$."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 32,
     "q": "Let $M = 0.5x^4 - 4x^3 + 2x - 2.5$ and $N = 2x^3 + x^2 + 1.5$. Calculate $M + N$ in two ways.",
     "a": [
      "Method 1 groups terms, method 2 uses columns; both give $M + N = 0.5x^4 - 2x^3 + x^2 + 2x - 1$."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 32,
     "q": "Add in columns: $A = 2x^3 - 5x^2 + x - 7$; $B = x^2 - 2x + 6$; $C = -x^3 + 4x^2 - 1$.",
     "a": [
      "$A + B + C = x^3 - x - 2$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 32,
     "q": "Let $P = x^4 + 3x^3 - 5x^2 + 7x$ and $Q = -x^3 + 4x^2 - 2x + 1$. Find $P - Q$ by removing the brackets.",
     "a": [
      "$P - Q = x^4 + 3x^3 - 5x^2 + 7x + x^3 - 4x^2 + 2x - 1$",
      "$= x^4 + 4x^3 - 9x^2 + 9x - 1$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 32,
     "q": "Find $P - Q$ by column subtraction.",
     "a": [
      "Write $Q$ under $P$, aligned by degree, and subtract column by column.",
      "Result: $x^4 + 4x^3 - 9x^2 + 9x - 1$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 32,
     "q": "Calculate $M - N$ with $M, N$ from Practice 1.",
     "a": [
      "$M - N = 0.5x^4 - 6x^3 - x^2 + 2x - 4$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 33,
     "q": "Let $A = x^4 - 3x^2 - 2x + 1$. Find $B, C$ such that $A + B = 2x^5 + 5x^3 - 2$ and $A - C = x^3$.",
     "a": [
      "$B = 2x^5 - x^4 + 5x^3 + 3x^2 + 2x - 3$.",
      "$C = A - x^3 = x^4 - x^3 - 3x^2 - 2x + 1$."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.12",
     "p": 33,
     "q": "Find the sum of $x^2 - 3x + 2$ and $4x^3 - x^2 + x - 1$ by grouping terms of the same degree.",
     "a": [
      "$4x^3 + (x^2 - x^2) + (-3x + x) + (2 - 1) = 4x^3 - 2x + 1$."
     ]
    },
    {
     "n": "7.13",
     "p": 33,
     "q": "Subtract in columns: $(-x^3 - 5x + 2) - (3x + 8)$.",
     "a": [
      "$-x^3 - 8x - 6$."
     ]
    },
    {
     "n": "7.14",
     "p": 33,
     "q": "Let $A = 6x^4 - 4x^3 + x - \\frac{1}{3}$ and $B = -3x^4 - 2x^3 - 5x^2 + x + \\frac{2}{3}$. Calculate $A + B$, $A - B$.",
     "a": [
      "$A + B = 3x^4 - 6x^3 - 5x^2 + 2x + \\frac{1}{3}$.",
      "$A - B = 9x^4 - 2x^3 + 5x^2 - 1$."
     ]
    },
    {
     "n": "7.15",
     "p": 33,
     "q": "Let $A = 3x^4 - 2x^3 - x + 1$; $B = -2x^3 + 4x^2 + 5x$; $C = -3x^4 + 2x^2 + 5$. Calculate $A + B + C$; $A - B + C$; $A - B - C$.",
     "a": [
      "$A + B + C = -4x^3 + 6x^2 + 4x + 6$.",
      "$A - B + C = -2x^2 - 6x + 6$.",
      "$A - B - C = 6x^4 - 6x^2 - 6x - 4$."
     ]
    },
    {
     "n": "7.16",
     "p": 33,
     "q": "Price per book: comic 15 000 dong, reference book 12 500 dong, science book 21 500 dong. Nam buys $x$ science books, $x + 8$ reference books and $x + 5$ comics. a) Write the polynomial for the cost of each kind. b) The total cost.",
     "a": [
      "a) Science: $21500x$; reference: $12500(x + 8)$; comics: $15000(x + 5)$ (dong).",
      "b) Total: $49000x + 175000$ (dong)."
     ],
     "f": {
      "tab": [
       [
        "Kind of book",
        "Comic",
        "Reference",
        "Science"
       ],
       [
        "Price (dong)",
        "15 000",
        "12 500",
        "21 500"
       ]
      ]
     }
    },
    {
     "n": "7.17",
     "p": 33,
     "q": "A plot of land is 65 m long, with a swimming pool in the middle of width $x$ m and length 3 times its width; the pool is 4 m and 5 m from the two long sides. Find the polynomial for: a) the area of the pool; b) the area of the plot; c) the land around the pool.",
     "a": [
      "a) $3x \\cdot  x = 3x^2$ (m²).",
      "b) Width of the plot $4 + x + 5 = x + 9$, area $65(x + 9) = 65x + 585$ (m²).",
      "c) $-3x^2 + 65x + 585$ (m²)."
     ],
     "f": "A 0,0 nw; B 260,0 ne; C 260,130 se; D 0,130 sw; E 56,32 w; F 224,32 e; G 224,88 e; H 56,88 w; s A B C D A; s E F G H E; txt 130,-10 65 m; txt 30,18 4 m; txt 40,62 x; txt 140,22 3x; txt 30,110 5 m"
    }
   ]
  },
  {
   "id": "c7-lt1",
   "title": "Mixed practice",
   "ex": [
    {
     "n": "7.18",
     "p": 35,
     "q": "Given the monomials $2x^6$; $-5x^3$; $-3x^5$; $x^3$; $\\frac{3}{5}x^2$; $-\\frac{1}{2}x^2$; $8$; $-3x$, let A be their sum. a) Simplify and arrange. b) Find the leading coefficient, constant term and coefficient of $x^2$.",
     "a": [
      "a) $A = 2x^6 - 3x^5 - 4x^3 + \\frac{1}{10}x^2 - 3x + 8$.",
      "b) Leading coefficient 2; constant term 8; coefficient of $x^2$ is $\\frac{1}{10}$."
     ]
    },
    {
     "n": "7.19",
     "p": 35,
     "q": "A cuboid tank has height : width : length $= 1 : 2 : 3$ and holds $0.7$ m³ of water; its height is $x$ (m). Write the polynomial for the water still needed to fill it and give its degree.",
     "a": [
      "Volume of the tank $x \\cdot  2x \\cdot  3x = 6x^3$.",
      "$6x^3 - 0.7$ (m³) more is needed, a polynomial of degree 3."
     ]
    },
    {
     "n": "7.20",
     "p": 35,
     "q": "Temperature conversion: $T(x) = 1.8x + 32$ (°F). a) What Celsius temperature is 0°F? b) What is 35°C in Fahrenheit? c) What is 41°F in Celsius?",
     "a": [
      "a) $1.8x + 32 = 0$, so $x = -\\frac{160}{9} \\approx -17.8$ (°C).",
      "b) $T(35) = 95$ (°F).",
      "c) $1.8x + 32 = 41$, so $x = 5$ (°C)."
     ]
    },
    {
     "n": "7.21",
     "p": 35,
     "q": "Let $P = -5x^4 + 3x^3 + 7x^2 + x - 3$ and $Q = 5x^4 - 4x^3 - x^2 + 3x + 3$. a) Degrees of $P + Q$, $P - Q$. b) Evaluate at $x = 1$; $x = -1$. c) Which polynomial has $x = 0$ as a zero?",
     "a": [
      "a) $P + Q = -x^3 + 6x^2 + 4x$ (degree 3); $P - Q = -10x^4 + 7x^3 + 8x^2 - 2x - 6$ (degree 4).",
      "b) At $x = 1$: 9 and $-3$. At $x = -1$: 3 and $-13$.",
      "c) $P + Q$, because its constant term is 0."
     ]
    },
    {
     "n": "7.22",
     "p": 35,
     "q": "A coach drives from Hanoi to Yen Bai at 60 km/h; 25 minutes later a car follows the same road at 85 km/h. a) Write $D(x)$ (car) and $K(x)$ (coach) when the car has travelled for $x$ hours. b) Show that $f(x) = K(x) - D(x)$ has the zero $x = 1$ and say what it means.",
     "a": [
      "a) $D(x) = 85x$; $K(x) = 60\\left(x + \\frac{5}{12}\\right) = 60x + 25$ (km).",
      "b) $f(x) = -25x + 25$, $f(1) = 0$.",
      "After 1 hour the car catches up with the coach."
     ],
     "h": "25 minutes is 5/12 of an hour."
    }
   ]
  },
  {
   "id": "c7-b27",
   "title": "Lesson 27. Multiplying polynomials in one variable",
   "goals": [
    "Multiply a monomial by a polynomial.",
    "Multiply two polynomials.",
    "Simplify expressions and explain real-life problems."
   ],
   "know": [
    "Multiplying two monomials: multiply the coefficients and add the exponents: $ax^m \\cdot  bx^n = abx^{m+n}$.",
    "Monomial times polynomial: multiply the monomial by each term and add the results.",
    "Multiplying two polynomials: multiply each term of one by every term of the other, then simplify."
   ],
   "steps": [
    [
     "What is $(12x^3) \\cdot  (-5x^2)$?",
     "$-60x^5$."
    ],
    [
     "Distribute $2x$ over $3x^2 - 8x + 1$.",
     "$6x^3 - 16x^2 + 2x$."
    ],
    [
     "When multiplying $(2x - 3)$ by a polynomial, how many rounds of multiplication are there?",
     "Two rounds: by $2x$ and by $-3$, then add."
    ]
   ],
   "example": [
    "Calculate $(x + 1)^2 - (x - 1)^2$.",
    "$(x + 1)^2 = x^2 + 2x + 1$; $(x - 1)^2 = x^2 - 2x + 1$.",
    "The difference equals $4x$."
   ],
   "mistakes": [
    "Adding the coefficients and multiplying the exponents (the reverse of the rule).",
    "Forgetting to multiply by the constant term.",
    "Sign errors when multiplying by a negative term."
   ],
   "check": [
    [
     "$x(x - 5)$?",
     "$x^2 - 5x$."
    ],
    [
     "$(x + 2)(x - 2)$?",
     "$x^2 - 4$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 36,
     "q": "Recall how to multiply two monomials and calculate $(12x^3) \\cdot  (-5x^2)$.",
     "a": [
      "Multiply coefficient by coefficient and power by power: $-60x^5$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 36,
     "q": "Calculate $2x \\cdot  (3x^2 - 8x + 1)$.",
     "a": [
      "$6x^3 - 16x^2 + 2x$."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 36,
     "q": "Calculate $(-2x^2) \\cdot  (3x - 4x^3 + 7 - x^2)$.",
     "a": [
      "$8x^5 + 2x^4 - 6x^3 - 14x^2$."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 37,
     "q": "a) Simplify $P(x) = 7x^2(x^2 - 5x + 2) - 5x(x^3 - 7x^2 + 3x)$. b) Calculate $P\\left(-\\frac{1}{2}\\right)$.",
     "a": [
      "a) $P(x) = 2x^4 - x^2$.",
      "b) $P\\left(-\\frac{1}{2}\\right) = \\frac{1}{8} - \\frac{1}{4} = -\\frac{1}{8}$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 37,
     "q": "Simplify $x^3(x + 2) - x(x^3 + 2^3) - 2x(x^2 - 2^2)$.",
     "a": [
      "$x^4 + 2x^3 - x^4 - 8x - 2x^3 + 8x = 0$."
     ]
    },
    {
     "n": "HĐ3",
     "p": 37,
     "q": "Calculate $(2x - 3)(x^2 - 5x + 1)$: multiply the polynomial by $2x$ and by $-3$, then add.",
     "a": [
      "$2x^3 - 10x^2 + 2x$ and $-3x^2 + 15x - 3$.",
      "Product: $2x^3 - 13x^2 + 17x - 3$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 38,
     "q": "Calculate $(x^3 - 2x^2 + x - 1)(3x - 2)$ in two ways.",
     "a": [
      "Method 1 distributes, method 2 uses columns; both give $3x^4 - 8x^3 + 7x^2 - 5x + 2$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 38,
     "q": "Simplify $(x - 2)(2x^3 - x^2 + 1) + (x - 2)x^2(1 - 2x)$.",
     "a": [
      "Take out $(x - 2)$ as a common factor: $(x - 2)(2x^3 - x^2 + 1 + x^2 - 2x^3)$",
      "$= x - 2$."
     ]
    },
    {
     "n": "Vận dụng 3",
     "p": 38,
     "q": "Explain an age-guessing trick: take the square of (age + 1) minus the square of (age − 1). Call the age $x$; write the two results, the final result and how to find $x$.",
     "a": [
      "$(x + 1)^2 = x^2 + 2x + 1$; $(x - 1)^2 = x^2 - 2x + 1$.",
      "Final result: $4x$.",
      "Divide the number you are told by 4 to get the age."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.23",
     "p": 38,
     "q": "Multiply: a) $6x^2 \\cdot  (2x^3 - 3x^2 + 5x - 4)$; b) $(-1.2x^2) \\cdot  (2.5x^4 - 2x^3 + x^2 - 1.5)$.",
     "a": [
      "a) $12x^5 - 18x^4 + 30x^3 - 24x^2$.",
      "b) $-3x^6 + 2.4x^5 - 1.2x^4 + 1.8x^2$."
     ]
    },
    {
     "n": "7.24",
     "p": 38,
     "q": "Simplify: a) $4x^2(5x^2 + 3) - 6x(3x^3 - 2x + 1) - 5x^3(2x - 1)$; b) $\\frac{3}{2}x\\left(x^2 - \\frac{2}{3}x + 2\\right) - \\frac{5}{3}x^2\\left(x + \\frac{6}{5}\\right)$.",
     "a": [
      "a) $-8x^4 + 5x^3 + 24x^2 - 6x$.",
      "b) $-\\frac{1}{6}x^3 - 3x^2 + 3x$."
     ]
    },
    {
     "n": "7.25",
     "p": 38,
     "q": "Multiply: a) $(x^2 - x)(2x^2 - x - 10)$; b) $(0.2x^2 - 3x) \\cdot  5(x^2 - 7x + 3)$.",
     "a": [
      "a) $2x^4 - 3x^3 - 9x^2 + 10x$.",
      "b) $(x^2 - 15x)(x^2 - 7x + 3) = x^4 - 22x^3 + 108x^2 - 45x$."
     ]
    },
    {
     "n": "7.26",
     "p": 38,
     "q": "a) Calculate $(x^2 - 2x + 5)(x - 2)$. b) Hence find $(x^2 - 2x + 5)(2 - x)$.",
     "a": [
      "a) $x^3 - 4x^2 + 9x - 10$.",
      "b) Since $2 - x = -(x - 2)$, the product is $-x^3 + 4x^2 - 9x + 10$."
     ]
    },
    {
     "n": "7.27",
     "p": 38,
     "q": "A cuboid has dimensions $x$; $x + 1$; $x - 1$ (cm), $x > 1$. Find the polynomial for its volume.",
     "a": [
      "$V = x(x + 1)(x - 1) = x^3 - x$ (cm³)."
     ]
    },
    {
     "n": "7.28",
     "p": 38,
     "q": "Multiply: a) $5x^3 - 2x^2 + 4x - 4$ and $x^3 + 3x^2 - 5$; b) $-2.5x^4 + 0.5x^2 + 1$ and $4x^3 - 2x + 6$.",
     "a": [
      "a) $5x^6 + 13x^5 - 2x^4 - 17x^3 - 2x^2 - 20x + 20$.",
      "b) $-10x^7 + 7x^5 - 15x^4 + 3x^3 + 3x^2 - 2x + 6$."
     ]
    },
    {
     "n": "7.29",
     "p": 38,
     "q": "A rectangular garden is fenced with a post at each corner and consecutive posts 0.1 m apart. There are 20 more posts along the length than along the width; the width uses $x$ posts. Find the polynomial for the area of the garden.",
     "a": [
      "$x$ posts make $x - 1$ gaps, so the width is $0.1(x - 1)$ m; the length is $0.1(x + 19)$ m.",
      "Area $0.01(x - 1)(x + 19) = 0.01x^2 + 0.18x - 0.19$ (m²)."
     ],
     "h": "The number of gaps is 1 less than the number of posts."
    }
   ]
  },
  {
   "id": "c7-b28",
   "title": "Lesson 28. Dividing polynomials in one variable",
   "goals": [
    "Divide a monomial by a monomial and a polynomial by a monomial.",
    "Long division of two arranged polynomials.",
    "Write $A = B \\cdot  Q + R$."
   ],
   "know": [
    "$ax^m : bx^n = \\frac{a}{b}x^{m-n}$ when $m \\ge n$.",
    "Dividing a polynomial by a monomial: divide each term.",
    "Long division: divide the highest-degree terms, multiply back, subtract, and repeat until the remainder has lower degree than the divisor.",
    "We always have $A = B \\cdot  Q + R$, with $R = 0$ or the degree of $R$ less than that of $B$. $R = 0$ means the division is exact."
   ],
   "steps": [
    [
     "The first term of the quotient $(5x^3 - 3x^2 - x + 7) : (x^2 + 1)$?",
     "$5x^3 : x^2 = 5x$."
    ],
    [
     "What is left after subtracting?",
     "$-3x^2 - 6x + 7$."
    ],
    [
     "When do you stop?",
     "When the remainder $-6x + 10$ has degree 1, which is less than 2."
    ]
   ],
   "example": [
    "Divide $(9x^2 - 4) : (3x + 2)$.",
    "$9x^2 : 3x = 3x$; subtracting $9x^2 + 6x$ leaves $-6x - 4$.",
    "$-6x : 3x = -2$; subtracting leaves 0. Quotient $3x - 2$."
   ],
   "mistakes": [
    "Not leaving room for a missing degree in the layout.",
    "Sign errors when subtracting the product.",
    "Stopping while the remainder still has the same degree as the divisor."
   ],
   "check": [
    [
     "$12x^3 : 4x$?",
     "$3x^2$."
    ],
    [
     "The remainder when $x^2 + 3$ is divided by $x$?",
     "$3$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 40,
     "q": "Find the quotient: a) $12x^3 : 4x$; b) $(-2x^4) : x^4$; c) $2x^5 : 5x^2$.",
     "a": [
      "a) $3x^2$.",
      "b) $-2$.",
      "c) $\\frac{2}{5}x^3$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 40,
     "q": "For $x \\ne 0$: a) when is the quotient of two powers of $x$ a power with a positive integer exponent? b) What is the quotient of two powers of the same degree?",
     "a": [
      "a) When the exponent of the dividend is greater than that of the divisor.",
      "b) It equals 1."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 40,
     "q": "Divide: a) $3x^7 : x^4$; b) $(-2x) : x$; c) $0.25x^5 : (-5x^2)$.",
     "a": [
      "a) $3x^3$.",
      "b) $-2$.",
      "c) $-0.05x^3$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 41,
     "q": "Check the exact division: with $A = 2x^4 - 13x^3 + 15x^2 + 11x - 3$ and $B = x^2 - 4x - 3$ we have $A = B \\cdot  (2x^2 - 5x + 1)$.",
     "a": [
      "Multiply: $(x^2 - 4x - 3)(2x^2 - 5x + 1) = 2x^4 - 13x^3 + 15x^2 + 11x - 3 = A$. Correct."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 41,
     "q": "Divide: a) $(-x^6 + 5x^4 - 2x^3) : 0.5x^2$; b) $(9x^2 - 4) : (3x + 2)$.",
     "a": [
      "a) $-2x^4 + 10x^2 - 4x$.",
      "b) $3x - 2$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 41,
     "q": "Find $P$ such that $A = B \\cdot  P$ with $A = 2x^4 - 3x^3 - 3x^2 + 6x - 2$, $B = x^2 - 2$.",
     "a": [
      "Long division: the terms of the quotient are $2x^2$, $-3x$, $1$, with remainder 0.",
      "$P = 2x^2 - 3x + 1$."
     ]
    },
    {
     "n": "HĐ3",
     "p": 42,
     "q": "Describe the steps in dividing $D = 5x^3 - 3x^2 - x + 7$ by $E = x^2 + 1$.",
     "a": [
      "$5x^3 : x^2 = 5x$; $D - 5x \\cdot  E = -3x^2 - 6x + 7$.",
      "$-3x^2 : x^2 = -3$; subtracting gives the second remainder $-6x + 10$."
     ]
    },
    {
     "n": "HĐ4",
     "p": 42,
     "q": "The second remainder $G = -6x + 10$ has degree 1. Can you keep dividing?",
     "a": [
      "No, because the degree of $G$ is less than the degree of $E$."
     ]
    },
    {
     "n": "HĐ5",
     "p": 42,
     "q": "Check the equality $D = E \\cdot  (5x - 3) + G$.",
     "a": [
      "$(x^2 + 1)(5x - 3) + (-6x + 10) = 5x^3 - 3x^2 - x + 7 = D$."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 42,
     "q": "Find the quotient $Q$ and remainder $R$ when $A = 3x^4 - 6x - 5$ is divided by $B = x^2 + 3x - 1$.",
     "a": [
      "$Q = 3x^2 - 9x + 30$, $R = -105x + 25$.",
      "$A = B(3x^2 - 9x + 30) - 105x + 25$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 42,
     "q": "Why can Vuong see at once that the remainder of $(x^3 - 3x^2 + x - 1) : (x^2 - 3x)$ is $x - 1$?",
     "a": [
      "Because $x^3 - 3x^2 + x - 1 = x(x^2 - 3x) + (x - 1)$, and $x - 1$ has degree less than 2."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.30",
     "p": 43,
     "q": "Calculate: a) $8x^5 : 4x^3$; b) $120x^7 : (-24x^5)$; c) $\\frac{3}{4}(-x^3) : \\frac{1}{8}x$; d) $-3.72x^4 : (-4x^2)$.",
     "a": [
      "a) $2x^2$.",
      "b) $-5x^2$.",
      "c) $-6x^2$.",
      "d) $0.93x^2$."
     ]
    },
    {
     "n": "7.31",
     "p": 43,
     "q": "Divide: a) $(-5x^3 + 15x^2 + 18x) : (-5x)$; b) $(-2x^5 - 4x^3 + 3x^2) : 2x^2$.",
     "a": [
      "a) $x^2 - 3x - \\frac{18}{5}$.",
      "b) $-x^3 - 2x + \\frac{3}{2}$."
     ]
    },
    {
     "n": "7.32",
     "p": 43,
     "q": "Long division: a) $(6x^3 - 2x^2 - 9x + 3) : (3x - 1)$; b) $(4x^4 + 14x^3 - 21x - 9) : (2x^2 - 3)$.",
     "a": [
      "a) $2x^2 - 3$.",
      "b) $2x^2 + 7x + 3$."
     ]
    },
    {
     "n": "7.33",
     "p": 43,
     "q": "Divide $0.5x^5 + 3.2x^3 - 2x^2$ by $0.25x^n$ when: a) $n = 2$; b) $n = 3$.",
     "a": [
      "a) $2x^3 + 12.8x - 8$.",
      "b) The division is not exact: quotient $2x^2 + 12.8$, remainder $-2x^2$."
     ]
    },
    {
     "n": "7.34",
     "p": 43,
     "q": "Find the quotient and remainder and write $F = G \\cdot  Q + R$: a) $F = 6x^4 - 3x^3 + 15x^2 + 2x - 1$; $G = 3x^2$. b) $F = 12x^4 + 10x^3 - x - 3$; $G = 3x^2 + x + 1$.",
     "a": [
      "a) $Q = 2x^2 - x + 5$, $R = 2x - 1$.",
      "b) $Q = 4x^2 + 2x - 2$, $R = -x - 1$."
     ]
    },
    {
     "n": "7.35",
     "p": 43,
     "q": "Find the quotient and remainder when $21x - 4$ is divided by $3x^2$.",
     "a": [
      "The degree of the dividend (1) is less than that of the divisor (2).",
      "Quotient $0$, remainder $21x - 4$."
     ]
    }
   ]
  },
  {
   "id": "c7-lt2",
   "title": "Mixed practice",
   "ex": [
    {
     "n": "7.36",
     "p": 45,
     "q": "Simplify $(5x^3 - 4x^2) : 2x^2 + (3x^4 + 6x) : 3x - x(x^2 - 1)$.",
     "a": [
      "$\\left(\\frac{5}{2}x - 2\\right) + (x^3 + 2) - x^3 + x = \\frac{7}{2}x$."
     ]
    },
    {
     "n": "7.37",
     "p": 45,
     "q": "Simplify: a) $2x(x + 3) - 3x^2(x + 2) + x(3x^2 + 4x - 6)$; b) $3x(2x^2 - x) - 2x^2(3x + 1) + 5(x^2 - 1)$.",
     "a": [
      "a) $0$.",
      "b) $-5$."
     ]
    },
    {
     "n": "7.38",
     "p": 45,
     "q": "Find $x$: a) $3x^2 - 3x(x - 2) = 36$; b) $5x(4x^2 - 2x + 1) - 2x(10x^2 - 5x + 2) = -36$.",
     "a": [
      "a) $6x = 36$, so $x = 6$.",
      "b) The left side simplifies to $x$, so $x = -36$."
     ]
    },
    {
     "n": "7.39",
     "p": 45,
     "q": "Calculate: a) $(x^3 - 8) : (x - 2)$; b) $(x - 1)(x + 1)(x^2 + 1)$.",
     "a": [
      "a) $x^2 + 2x + 4$.",
      "b) $x^4 - 1$."
     ]
    },
    {
     "n": "7.40",
     "p": 45,
     "q": "Let $P(x) = x^2(7x - 5) - (28x^5 - 20x^4 - 12x^3) : 4x^2$. How can Vuong see at once that $P(5) = 15$?",
     "a": [
      "Simplify: $P(x) = 7x^3 - 5x^2 - (7x^3 - 5x^2 - 3x) = 3x$.",
      "Just multiply the number given by 3."
     ]
    },
    {
     "n": "7.41",
     "p": 45,
     "q": "Find $b$ such that $x^3 - 3x^2 + 2x - b$ is divisible by $x - 3$.",
     "a": [
      "Dividing gives quotient $x^2 + 2$, remainder $6 - b$.",
      "The division is exact when $b = 6$."
     ]
    }
   ]
  },
  {
   "id": "c7-cc",
   "title": "Chapter VII review exercises",
   "ex": [
    {
     "n": "7.42",
     "p": 46,
     "q": "Taxi fare: the first 0.5 km costs 8 000 dong, then each km costs 11 000 dong. For a trip of $x$ km ($x > 0.5$). a) Show that the fare is a polynomial and find its degree, leading coefficient and constant term. b) What does the value at $x = 9$ tell you?",
     "a": [
      "a) $8000 + 11000(x - 0.5) = 11000x + 2500$: a polynomial of degree 1; leading coefficient 11 000; constant term 2 500.",
      "b) At $x = 9$ the value is $101500$: a 9 km trip costs 101 500 dong."
     ]
    },
    {
     "n": "7.43",
     "p": 46,
     "q": "Let $F(x) = ax^2 + bx + c$ ($a \\ne 0$). a) Given $a + b + c = 0$, explain why $x = 1$ is a zero. b) Find a zero of $2x^2 - 5x + 3$.",
     "a": [
      "a) $F(1) = a + b + c = 0$.",
      "b) $2 - 5 + 3 = 0$, so $x = 1$."
     ]
    },
    {
     "n": "7.44",
     "p": 46,
     "q": "Let $A = x^4 + x^3 - 2x - 2$. Find: a) $B$ with $A + B = x^3 + 3x + 1$; b) $C$ with $A - C = x^5$; c) $D = (2x^2 - 3) \\cdot  A$; d) $P$ with $A = (x + 1) \\cdot  P$. e) Is there a polynomial $Q$ with $A = (x^2 + 1) \\cdot  Q$?",
     "a": [
      "a) $B = -x^4 + 5x + 3$.",
      "b) $C = -x^5 + x^4 + x^3 - 2x - 2$.",
      "c) $D = 2x^6 + 2x^5 - 3x^4 - 7x^3 - 4x^2 + 6x + 6$.",
      "d) $P = x^3 - 2$.",
      "e) No, because dividing $A$ by $x^2 + 1$ leaves remainder $-3x - 1$."
     ]
    },
    {
     "n": "7.45",
     "p": 46,
     "q": "Explain: if $P(x) = (x - 3) \\cdot  Q(x)$, then $x = 3$ is a zero of $P(x)$.",
     "a": [
      "$P(3) = (3 - 3) \\cdot  Q(3) = 0$."
     ]
    },
    {
     "n": "7.46",
     "p": 46,
     "q": "Vuong: $x^3 + 1$ can be written as the sum of two quadratic polynomials. Tron: it cannot, but it can be written as the sum of two polynomials of degree four. What do you think?",
     "a": [
      "Vuong is wrong: the sum of two quadratic polynomials has degree at most 2.",
      "Tron is right, for example $x^3 + 1 = (x^4 + x^3) + (-x^4 + 1)$."
     ]
    }
   ]
  }
 ]
});
