/* Chương VII. Biểu thức đại số và đa thức một biến – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chapter VII. Algebraic expressions and polynomials in one variable",
 "tap": 2,
 "sections": [
  {
   "id": "c7-b24",
   "title": "Bài 24. Biểu thức đại số",
   "goals": [
    "Nhận biết biểu thức số, biểu thức đại số và biến.",
    "Viết biểu thức đại số biểu thị một đại lượng.",
    "Tính giá trị của biểu thức tại giá trị cho trước của biến."
   ],
   "know": [
    "Biểu thức số chỉ gồm số và phép tính. Biểu thức đại số có thể gồm cả chữ đại diện cho số.",
    "Chữ đại diện cho số tuỳ ý gọi là biến.",
    "Muốn tính giá trị của biểu thức: thay giá trị của biến vào rồi thực hiện phép tính theo đúng thứ tự.",
    "Có thể viết $3x$ thay cho $3 \\cdot  x$, $xy$ thay cho $x \\cdot  y$."
   ],
   "steps": [
    [
     "Hình chữ nhật rộng $x$ cm, dài hơn rộng 3 cm. Chiều dài là gì?",
     "$x + 3$ (cm)."
    ],
    [
     "Chu vi được viết thế nào?",
     "$2(x + x + 3) = 4x + 6$ (cm)."
    ],
    [
     "Khi $x = 5$ chu vi bằng bao nhiêu?",
     "$4 \\cdot  5 + 6 = 26$ (cm)."
    ]
   ],
   "example": [
    "Tính $y^2 - 2y + 1$ tại $y = -3$.",
    "Thay $y = -3$, nhớ đặt số âm trong ngoặc: $(-3)^2 - 2 \\cdot  (-3) + 1$.",
    "$= 9 + 6 + 1 = 16$."
   ],
   "mistakes": [
    "Thay số âm mà quên ngoặc: viết $-3^2$ thay cho $(-3)^2$.",
    "Nhầm $2x$ với $x^2$.",
    "“Nửa tổng” viết thành $\\frac{x}{2} + y$."
   ],
   "check": [
    [
     "Biểu thức “bình phương của tổng $a$ và $b$”?",
     "$(a + b)^2$."
    ],
    [
     "$3x + 2$ tại $x = -1$?",
     "$-1$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 23,
     "q": "Biểu thức nào là biểu thức số, biểu thức nào chứa chữ: a) $23 + 8 \\cdot  9$; b) $3a + 7$; c) $(3^4 - 5) : 8$; d) $\\left(\\frac{3}{x} - y^2\\right) + 2$?",
     "a": [
      "Biểu thức số: a), c).",
      "Biểu thức chứa chữ: b), d)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 23,
     "q": "Viết biểu thức chu vi hình chữ nhật có chiều rộng $x$ cm, chiều dài hơn chiều rộng 3 cm.",
     "a": [
      "$2(x + x + 3) = 4x + 6$ (cm)."
     ]
    },
    {
     "n": "Luyện tập",
     "p": 23,
     "q": "Chỉ ra các biến: a) $3x^2 - 1$; b) $3a + b$.",
     "a": [
      "a) Biến $x$.",
      "b) Biến $a$ và $b$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 24,
     "q": "Đi ô tô 40 km/h trong $x$ giờ rồi đi bộ 5 km/h trong $y$ giờ. a) Viết biểu thức tổng quãng đường. b) Tính khi $x = 2{,}5$; $y = 0{,}5$.",
     "a": [
      "a) $40x + 5y$ (km).",
      "b) $40 \\cdot  2{,}5 + 5 \\cdot  0{,}5 = 102{,}5$ (km)."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.1",
     "p": 24,
     "q": "Viết biểu thức đại số: a) nửa tổng của $x$ và $y$; b) tổng của $x$ và $y$ nhân với tích của $x$ và $y$.",
     "a": [
      "a) $\\frac{x + y}{2}$.",
      "b) $(x + y)xy$."
     ]
    },
    {
     "n": "7.2",
     "p": 24,
     "q": "Viết biểu thức diện tích hình thang có hai đáy $a$, $b$ và chiều cao $h$.",
     "a": [
      "$S = \\frac{(a + b)h}{2}$."
     ]
    },
    {
     "n": "7.3",
     "p": 24,
     "q": "Tính giá trị: a) $4x + 3$ tại $x = 5{,}8$; b) $y^2 - 2y + 1$ tại $y = 2$; c) $(2m + n)(m - n)$ tại $m = 5{,}4$; $n = 3{,}2$.",
     "a": [
      "a) $26{,}2$.",
      "b) $1$.",
      "c) $14 \\cdot  2{,}2 = 30{,}8$."
     ]
    },
    {
     "n": "7.4",
     "p": 24,
     "q": "Máy bơm thứ nhất mỗi giờ bơm $5$ m³, máy thứ hai $3{,}5$ m³. a) Viết biểu thức lượng nước khi máy 1 chạy $x$ giờ, máy 2 chạy $y$ giờ. b) Tính khi $x = 2$, $y = 3$.",
     "a": [
      "a) $5x + 3{,}5y$ (m³).",
      "b) $5 \\cdot  2 + 3{,}5 \\cdot  3 = 20{,}5$ (m³)."
     ]
    }
   ]
  },
  {
   "id": "c7-b25",
   "title": "Bài 25. Đa thức một biến",
   "goals": [
    "Nhận biết đơn thức, đa thức một biến, hệ số và bậc.",
    "Thu gọn và sắp xếp đa thức theo luỹ thừa giảm của biến.",
    "Tính giá trị và tìm nghiệm của đa thức."
   ],
   "know": [
    "Đơn thức một biến có dạng $ax^n$: $a$ là hệ số, $n$ là bậc. Đa thức là tổng các đơn thức cùng một biến.",
    "Thu gọn: cộng các hạng tử cùng bậc. Sau đó sắp xếp theo bậc giảm dần.",
    "Bậc của đa thức là bậc của hạng tử bậc cao nhất; hệ số của hạng tử đó là hệ số cao nhất; hạng tử bậc 0 là hệ số tự do.",
    "Số $a$ là nghiệm của đa thức $F(x)$ nếu $F(a) = 0$."
   ],
   "steps": [
    [
     "Thu gọn $5x^3 + x^3$.",
     "$6x^3$: cộng hệ số, giữ nguyên bậc."
    ],
    [
     "Bậc của $-3x^4 + 5x^2 - 2x + 1$ là mấy?",
     "Bậc 4, hệ số cao nhất $-3$, hệ số tự do $1$."
    ],
    [
     "Làm sao biết $x = 2$ có là nghiệm của $x^2 - 4$?",
     "Tính $2^2 - 4 = 0$, nên đúng là nghiệm."
    ]
   ],
   "example": [
    "Thu gọn $P = 2x^3 - 5x^2 + 4x^3 + 4x + 9 + x$.",
    "Nhóm: $(2x^3 + 4x^3) - 5x^2 + (4x + x) + 9$.",
    "$P = 6x^3 - 5x^2 + 5x + 9$."
   ],
   "mistakes": [
    "Xác định bậc khi chưa thu gọn.",
    "Cộng luôn số mũ khi cộng các hạng tử cùng bậc.",
    "Tìm được một nghiệm rồi dừng, bỏ sót nghiệm khác."
   ],
   "check": [
    [
     "$7$ có là đa thức không? Bậc mấy?",
     "Có, bậc 0."
    ],
    [
     "Nghiệm của $2x - 6$?",
     "$x = 3$."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 25,
     "q": "Cho biết hệ số và bậc của: a) $2x^6$; b) $-\\frac{1}{5}x^2$; c) $-8$; d) $3^2x$.",
     "a": [
      "a) hệ số 2, bậc 6.",
      "b) hệ số $-\\frac{1}{5}$, bậc 2.",
      "c) hệ số $-8$, bậc 0.",
      "d) hệ số 9, bậc 1."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 26,
     "q": "Mỗi số thực có phải là một đa thức không? Vì sao?",
     "a": [
      "Có. Một số thực là đơn thức bậc 0 (số 0 là đa thức không), nên cũng là đa thức."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 26,
     "q": "Tính: a) $5x^3 + x^3$; b) $\\frac{7}{4}x^5 - \\frac{3}{4}x^5$; c) $(-0{,}25x^2) \\cdot  (8x^3)$.",
     "a": [
      "a) $6x^3$.",
      "b) $x^5$.",
      "c) $-2x^5$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 26,
     "q": "Liệt kê các hạng tử của $B = 2x^4 - 3x^2 + x + 1$.",
     "a": [
      "$2x^4$; $-3x^2$; $x$; $1$."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 27,
     "q": "Thu gọn $P = 2x^3 - 5x^2 + 4x^3 + 4x + 9 + x$.",
     "a": [
      "$P = 6x^3 - 5x^2 + 5x + 9$."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 27,
     "q": "Thu gọn và sắp xếp: a) $A = 3x - 4x^4 + x^3$; b) $B = -2x^3 - 5x^2 + 2x^3 + 4x + x^2 - 5$; c) $C = x^5 - \\frac{1}{2}x^3 + \\frac{3}{4}x - x^5 + 6x^2 - 2$.",
     "a": [
      "a) $A = -4x^4 + x^3 + 3x$.",
      "b) $B = -4x^2 + 4x - 5$.",
      "c) $C = -\\frac{1}{2}x^3 + 6x^2 + \\frac{3}{4}x - 2$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 28,
     "q": "Cho $P = -3x^4 + 5x^2 - 2x + 1$. Xác định bậc của các hạng tử.",
     "a": [
      "Lần lượt là 4; 2; 1; 0."
     ]
    },
    {
     "n": "HĐ2",
     "p": 28,
     "q": "Trong $P$, hạng tử nào có bậc cao nhất? Cho biết hệ số và bậc.",
     "a": [
      "$-3x^4$: hệ số $-3$, bậc 4."
     ]
    },
    {
     "n": "HĐ3",
     "p": 28,
     "q": "Trong $P$, hạng tử nào có bậc bằng 0?",
     "a": [
      "Hạng tử $1$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 28,
     "q": "Một số khác 0 cũng là đa thức. Bậc của nó bằng bao nhiêu?",
     "a": [
      "Bằng 0."
     ]
    },
    {
     "n": "Luyện tập 5",
     "p": 28,
     "q": "Tìm bậc, hệ số cao nhất, hệ số tự do: a) $5x^2 - 2x + 1 - 3x^4$; b) $1{,}5x^2 - 3{,}4x^4 + 0{,}5x^2 - 1$.",
     "a": [
      "a) $-3x^4 + 5x^2 - 2x + 1$: bậc 4; hệ số cao nhất $-3$; tự do $1$.",
      "b) $-3{,}4x^4 + 2x^2 - 1$: bậc 4; hệ số cao nhất $-3{,}4$; tự do $-1$."
     ]
    },
    {
     "n": "HĐ4",
     "p": 29,
     "q": "Cho $G(x) = x^2 - 4$. Tính $G(-2)$, $G(-1)$, $G(0)$, $G(1)$, $G(2)$.",
     "a": [
      "Lần lượt là $0; -3; -4; -3; 0$."
     ]
    },
    {
     "n": "HĐ5",
     "p": 29,
     "q": "Với giá trị nào của $x$ thì $G(x) = 0$?",
     "a": [
      "$x = 2$ hoặc $x = -2$."
     ]
    },
    {
     "n": "Luyện tập 6",
     "p": 29,
     "q": "1. Tính $F(x) = 2x^2 - 3x - 2$ tại $x = -1; 0; 1; 2$, từ đó tìm một nghiệm. 2. Tìm nghiệm của $E(x) = x^2 + x$.",
     "a": [
      "1. $F(-1) = 3$; $F(0) = -2$; $F(1) = -3$; $F(2) = 0$. Vậy $x = 2$ là một nghiệm.",
      "2. $E(x) = x(x + 1)$ nên có nghiệm $x = 0$ và $x = -1$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 29,
     "q": "Độ cao vật ném lên: $H(x) = -5x^2 + 15x$ (mét, sau $x$ giây). a) Bậc, hệ số cao nhất, tự do. b) Vì sao $x = 0$ là nghiệm? c) Tính $H(1), H(2), H(3)$ và cho biết sau bao lâu vật rơi xuống đất.",
     "a": [
      "a) Bậc 2; hệ số cao nhất $-5$; hệ số tự do $0$.",
      "b) $H(0) = 0$: lúc chưa ném, vật ở mặt đất.",
      "c) $H(1) = 10$, $H(2) = 10$, $H(3) = 0$. Sau 3 giây vật rơi trở lại mặt đất."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.5",
     "p": 30,
     "q": "Tính rồi cho biết hệ số, bậc: a) $\\left(\\frac{1}{2}x^3\\right) \\cdot  (-4x^2)$; b) $\\frac{1}{2}x^3 - \\frac{5}{2}x^3$.",
     "a": [
      "a) $-2x^5$: hệ số $-2$, bậc 5.",
      "b) $-2x^3$: hệ số $-2$, bậc 3."
     ]
    },
    {
     "n": "7.6",
     "p": 30,
     "q": "Cho $A(x) = x^3 + \\frac{3}{2}x - 7x^4 + \\frac{1}{2}x - 4x^2 + 9$ và $B(x) = x^5 - 3x^2 + 8x^4 - 5x^2 - x^5 + x - 7$. a) Thu gọn, sắp xếp. b) Tìm bậc, hệ số cao nhất, hệ số tự do.",
     "a": [
      "a) $A(x) = -7x^4 + x^3 - 4x^2 + 2x + 9$; $B(x) = 8x^4 - 8x^2 + x - 7$.",
      "b) A: bậc 4, hệ số cao nhất $-7$, tự do $9$. B: bậc 4, hệ số cao nhất $8$, tự do $-7$."
     ]
    },
    {
     "n": "7.7",
     "p": 30,
     "q": "Cho $P(x) = 5x^3 + 2x^4 - x^2 + 3x^2 - x^3 - 2x^4 - 4x^3$ và $Q(x) = 3x - 4x^3 + 8x^2 - 5x + 4x^3 + 5$. a) Thu gọn. b) Tính $P(1), P(0), Q(-1), Q(0)$.",
     "a": [
      "a) $P(x) = 2x^2$; $Q(x) = 8x^2 - 2x + 5$.",
      "b) $P(1) = 2$; $P(0) = 0$; $Q(-1) = 15$; $Q(0) = 5$."
     ]
    },
    {
     "n": "7.8",
     "p": 30,
     "q": "Máy 1 bơm 22 m³/h, máy 2 bơm 16 m³/h. Cả hai chạy $x$ giờ, sau đó máy 2 chạy thêm 0,5 giờ thì đầy bể; lúc đầu bể có 1,5 m³. Viết đa thức biểu thị dung tích bể, tìm hệ số cao nhất và hệ số tự do.",
     "a": [
      "$V(x) = 1{,}5 + 22x + 16x + 16 \\cdot  0{,}5 = 38x + 9{,}5$.",
      "Hệ số cao nhất 38; hệ số tự do $9{,}5$."
     ]
    },
    {
     "n": "7.9",
     "p": 30,
     "q": "Viết đa thức $F(x)$ bậc 3, hệ số của $x^2$ và của $x$ cùng bằng 2, hệ số cao nhất $-6$, hệ số tự do 3.",
     "a": [
      "$F(x) = -6x^3 + 2x^2 + 2x + 3$."
     ]
    },
    {
     "n": "7.10",
     "p": 30,
     "q": "a) $x = -\\frac{1}{8}$ có là nghiệm của $P(x) = 4x + \\frac{1}{2}$ không? b) Trong $1; -1; 2$, số nào là nghiệm của $Q(x) = x^2 + x - 2$?",
     "a": [
      "a) $P\\left(-\\frac{1}{8}\\right) = 0$, nên có.",
      "b) $Q(1) = 0$, $Q(-1) = -2$, $Q(2) = 4$. Nghiệm là $x = 1$."
     ]
    },
    {
     "n": "7.11",
     "p": 30,
     "q": "Quỳnh có 100 nghìn đồng, mua bộ dụng cụ 37 nghìn và một cuốn sách giá $x$ nghìn đồng. a) Viết đa thức số tiền còn lại, tìm bậc. b) Mua xong thì vừa hết tiền; sách giá bao nhiêu?",
     "a": [
      "a) $100 - 37 - x = -x + 63$, bậc 1.",
      "b) $-x + 63 = 0$ nên $x = 63$ (nghìn đồng)."
     ]
    }
   ]
  },
  {
   "id": "c7-b26",
   "title": "Bài 26. Phép cộng và phép trừ đa thức một biến",
   "goals": [
    "Cộng, trừ hai đa thức theo hàng ngang và theo cột dọc.",
    "Cộng, trừ nhiều đa thức.",
    "Vận dụng vào bài toán thực tế."
   ],
   "know": [
    "Cộng: nhóm các hạng tử cùng bậc rồi cộng hệ số.",
    "Trừ: bỏ dấu ngoặc (đổi dấu mọi hạng tử của đa thức bị trừ đi), rồi thu gọn.",
    "Đặt tính: viết các hạng tử cùng bậc thẳng cột; thiếu bậc nào thì chừa trống hoặc viết 0."
   ],
   "steps": [
    [
     "Bỏ ngoặc $-(-x^3 + 4x^2 - 2x + 1)$ được gì?",
     "$x^3 - 4x^2 + 2x - 1$."
    ],
    [
     "Hạng tử nào đứng cùng cột với $3x^3$?",
     "Các hạng tử bậc 3."
    ],
    [
     "Kiểm tra kết quả phép trừ thế nào?",
     "Lấy hiệu cộng với đa thức trừ, phải được đa thức bị trừ."
    ]
   ],
   "example": [
    "Tính tổng $x^3 - 5x + 2$ và $x^3 - x^2 + 6x - 4$.",
    "$(x^3 + x^3) - x^2 + (-5x + 6x) + (2 - 4)$.",
    "$= 2x^3 - x^2 + x - 2$."
   ],
   "mistakes": [
    "Chỉ đổi dấu hạng tử đầu khi bỏ ngoặc có dấu trừ.",
    "Đặt tính lệch cột giữa các bậc.",
    "Cộng hai hạng tử khác bậc."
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
     "q": "Tìm tổng của $x^3 - 5x + 2$ và $x^3 - x^2 + 6x - 4$.",
     "a": [
      "$2x^3 - x^2 + x - 2$."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 32,
     "q": "Cho $M = 0{,}5x^4 - 4x^3 + 2x - 2{,}5$ và $N = 2x^3 + x^2 + 1{,}5$. Tính $M + N$ bằng hai cách.",
     "a": [
      "Cách 1 nhóm hạng tử, cách 2 đặt cột; đều được $M + N = 0{,}5x^4 - 2x^3 + x^2 + 2x - 1$."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 32,
     "q": "Đặt tính cộng: $A = 2x^3 - 5x^2 + x - 7$; $B = x^2 - 2x + 6$; $C = -x^3 + 4x^2 - 1$.",
     "a": [
      "$A + B + C = x^3 - x - 2$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 32,
     "q": "Cho $P = x^4 + 3x^3 - 5x^2 + 7x$ và $Q = -x^3 + 4x^2 - 2x + 1$. Tìm $P - Q$ bằng cách bỏ ngoặc.",
     "a": [
      "$P - Q = x^4 + 3x^3 - 5x^2 + 7x + x^3 - 4x^2 + 2x - 1$",
      "$= x^4 + 4x^3 - 9x^2 + 9x - 1$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 32,
     "q": "Tìm $P - Q$ bằng cách đặt tính trừ.",
     "a": [
      "Viết $Q$ dưới $P$, thẳng cột theo bậc, trừ từng cột.",
      "Kết quả: $x^4 + 4x^3 - 9x^2 + 9x - 1$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 32,
     "q": "Tính $M - N$ với $M, N$ ở Luyện tập 1.",
     "a": [
      "$M - N = 0{,}5x^4 - 6x^3 - x^2 + 2x - 4$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 33,
     "q": "Cho $A = x^4 - 3x^2 - 2x + 1$. Tìm $B, C$ sao cho $A + B = 2x^5 + 5x^3 - 2$ và $A - C = x^3$.",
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
     "q": "Tìm tổng của $x^2 - 3x + 2$ và $4x^3 - x^2 + x - 1$ bằng cách nhóm hạng tử cùng bậc.",
     "a": [
      "$4x^3 + (x^2 - x^2) + (-3x + x) + (2 - 1) = 4x^3 - 2x + 1$."
     ]
    },
    {
     "n": "7.13",
     "p": 33,
     "q": "Đặt tính trừ: $(-x^3 - 5x + 2) - (3x + 8)$.",
     "a": [
      "$-x^3 - 8x - 6$."
     ]
    },
    {
     "n": "7.14",
     "p": 33,
     "q": "Cho $A = 6x^4 - 4x^3 + x - \\frac{1}{3}$ và $B = -3x^4 - 2x^3 - 5x^2 + x + \\frac{2}{3}$. Tính $A + B$, $A - B$.",
     "a": [
      "$A + B = 3x^4 - 6x^3 - 5x^2 + 2x + \\frac{1}{3}$.",
      "$A - B = 9x^4 - 2x^3 + 5x^2 - 1$."
     ]
    },
    {
     "n": "7.15",
     "p": 33,
     "q": "Cho $A = 3x^4 - 2x^3 - x + 1$; $B = -2x^3 + 4x^2 + 5x$; $C = -3x^4 + 2x^2 + 5$. Tính $A + B + C$; $A - B + C$; $A - B - C$.",
     "a": [
      "$A + B + C = -4x^3 + 6x^2 + 4x + 6$.",
      "$A - B + C = -2x^2 - 6x + 6$.",
      "$A - B - C = 6x^4 - 6x^2 - 6x - 4$."
     ]
    },
    {
     "n": "7.16",
     "p": 33,
     "q": "Giá mỗi cuốn: truyện tranh 15 000đ, sách tham khảo 12 500đ, sách khoa học 21 500đ. Nam mua $x$ cuốn khoa học, $x + 8$ tham khảo, $x + 5$ truyện. a) Viết đa thức tiền từng loại. b) Tổng số tiền.",
     "a": [
      "a) Khoa học: $21500x$; tham khảo: $12500(x + 8)$; truyện: $15000(x + 5)$ (đồng).",
      "b) Tổng: $49000x + 175000$ (đồng)."
     ],
     "f": {
      "tab": [
       [
        "Loại sách",
        "Truyện tranh",
        "Tham khảo",
        "Khoa học"
       ],
       [
        "Giá (đồng)",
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
     "q": "Mảnh đất dài 65 m, ở giữa làm bể bơi rộng $x$ m, dài gấp 3 lần rộng; bể cách hai cạnh dài 4 m và 5 m. Tìm đa thức: a) diện tích bể; b) diện tích đất; c) phần đất quanh bể.",
     "a": [
      "a) $3x \\cdot  x = 3x^2$ (m²).",
      "b) Chiều rộng đất $4 + x + 5 = x + 9$, diện tích $65(x + 9) = 65x + 585$ (m²).",
      "c) $-3x^2 + 65x + 585$ (m²)."
     ],
     "f": "A 0,0 nw; B 260,0 ne; C 260,130 se; D 0,130 sw; E 56,32 w; F 224,32 e; G 224,88 e; H 56,88 w; s A B C D A; s E F G H E; txt 130,-10 65 m; txt 30,18 4 m; txt 40,62 x; txt 140,22 3x; txt 30,110 5 m"
    }
   ]
  },
  {
   "id": "c7-lt1",
   "title": "Luyện tập chung (sau bài 26)",
   "ex": [
    {
     "n": "7.18",
     "p": 35,
     "q": "Cho các đơn thức $2x^6$; $-5x^3$; $-3x^5$; $x^3$; $\\frac{3}{5}x^2$; $-\\frac{1}{2}x^2$; $8$; $-3x$, A là tổng của chúng. a) Thu gọn và sắp xếp. b) Tìm hệ số cao nhất, hệ số tự do, hệ số của $x^2$.",
     "a": [
      "a) $A = 2x^6 - 3x^5 - 4x^3 + \\frac{1}{10}x^2 - 3x + 8$.",
      "b) Hệ số cao nhất 2; tự do 8; hệ số của $x^2$ là $\\frac{1}{10}$."
     ]
    },
    {
     "n": "7.19",
     "p": 35,
     "q": "Bể hình hộp chữ nhật có cao : rộng : dài $= 1 : 2 : 3$, đang có $0{,}7$ m³ nước; chiều cao $x$ (m). Viết đa thức số nước cần bơm thêm cho đầy, xác định bậc.",
     "a": [
      "Thể tích bể $x \\cdot  2x \\cdot  3x = 6x^3$.",
      "Cần bơm thêm $6x^3 - 0{,}7$ (m³), đa thức bậc 3."
     ]
    },
    {
     "n": "7.20",
     "p": 35,
     "q": "Đổi nhiệt độ: $T(x) = 1{,}8x + 32$ (°F). a) 0°F ứng với bao nhiêu độ C? b) 35°C là bao nhiêu độ F? c) 41°F là bao nhiêu độ C?",
     "a": [
      "a) $1{,}8x + 32 = 0$ nên $x = -\\frac{160}{9} \\approx -17{,}8$ (°C).",
      "b) $T(35) = 95$ (°F).",
      "c) $1{,}8x + 32 = 41$ nên $x = 5$ (°C)."
     ]
    },
    {
     "n": "7.21",
     "p": 35,
     "q": "Cho $P = -5x^4 + 3x^3 + 7x^2 + x - 3$ và $Q = 5x^4 - 4x^3 - x^2 + 3x + 3$. a) Bậc của $P + Q$, $P - Q$. b) Tính tại $x = 1$; $x = -1$. c) Đa thức nào có nghiệm $x = 0$?",
     "a": [
      "a) $P + Q = -x^3 + 6x^2 + 4x$ (bậc 3); $P - Q = -10x^4 + 7x^3 + 8x^2 - 2x - 6$ (bậc 4).",
      "b) Tại $x = 1$: 9 và $-3$. Tại $x = -1$: 3 và $-13$.",
      "c) $P + Q$, vì hệ số tự do bằng 0."
     ]
    },
    {
     "n": "7.22",
     "p": 35,
     "q": "Xe khách đi Hà Nội – Yên Bái 60 km/h; 25 phút sau xe du lịch đi cùng đường 85 km/h. a) Viết $D(x)$ (xe du lịch) và $K(x)$ (xe khách) khi xe du lịch đã đi $x$ giờ. b) Chứng tỏ $f(x) = K(x) - D(x)$ có nghiệm $x = 1$, nêu ý nghĩa.",
     "a": [
      "a) $D(x) = 85x$; $K(x) = 60\\left(x + \\frac{5}{12}\\right) = 60x + 25$ (km).",
      "b) $f(x) = -25x + 25$, $f(1) = 0$.",
      "Sau 1 giờ, xe du lịch đuổi kịp xe khách."
     ],
     "h": "25 phút bằng 5/12 giờ."
    }
   ]
  },
  {
   "id": "c7-b27",
   "title": "Bài 27. Phép nhân đa thức một biến",
   "goals": [
    "Nhân đơn thức với đa thức.",
    "Nhân hai đa thức.",
    "Rút gọn biểu thức và giải thích bài toán thực tế."
   ],
   "know": [
    "Nhân hai đơn thức: nhân hệ số, cộng số mũ: $ax^m \\cdot  bx^n = abx^{m+n}$.",
    "Nhân đơn thức với đa thức: nhân đơn thức với từng hạng tử rồi cộng lại.",
    "Nhân hai đa thức: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi thu gọn."
   ],
   "steps": [
    [
     "$(12x^3) \\cdot  (-5x^2)$ bằng?",
     "$-60x^5$."
    ],
    [
     "Phân phối $2x$ vào $3x^2 - 8x + 1$.",
     "$6x^3 - 16x^2 + 2x$."
    ],
    [
     "Khi nhân $(2x - 3)$ với một đa thức, có mấy lượt nhân?",
     "Hai lượt: với $2x$ và với $-3$, rồi cộng lại."
    ]
   ],
   "example": [
    "Tính $(x + 1)^2 - (x - 1)^2$.",
    "$(x + 1)^2 = x^2 + 2x + 1$; $(x - 1)^2 = x^2 - 2x + 1$.",
    "Hiệu bằng $4x$."
   ],
   "mistakes": [
    "Cộng hệ số, nhân số mũ (ngược quy tắc).",
    "Quên nhân với hạng tử tự do.",
    "Sai dấu khi nhân với hạng tử âm."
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
     "q": "Nhắc lại cách nhân hai đơn thức và tính $(12x^3) \\cdot  (-5x^2)$.",
     "a": [
      "Nhân hệ số với hệ số, luỹ thừa với luỹ thừa: $-60x^5$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 36,
     "q": "Tính $2x \\cdot  (3x^2 - 8x + 1)$.",
     "a": [
      "$6x^3 - 16x^2 + 2x$."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 36,
     "q": "Tính $(-2x^2) \\cdot  (3x - 4x^3 + 7 - x^2)$.",
     "a": [
      "$8x^5 + 2x^4 - 6x^3 - 14x^2$."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 37,
     "q": "a) Rút gọn $P(x) = 7x^2(x^2 - 5x + 2) - 5x(x^3 - 7x^2 + 3x)$. b) Tính $P\\left(-\\frac{1}{2}\\right)$.",
     "a": [
      "a) $P(x) = 2x^4 - x^2$.",
      "b) $P\\left(-\\frac{1}{2}\\right) = \\frac{1}{8} - \\frac{1}{4} = -\\frac{1}{8}$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 37,
     "q": "Rút gọn $x^3(x + 2) - x(x^3 + 2^3) - 2x(x^2 - 2^2)$.",
     "a": [
      "$x^4 + 2x^3 - x^4 - 8x - 2x^3 + 8x = 0$."
     ]
    },
    {
     "n": "HĐ3",
     "p": 37,
     "q": "Tính $(2x - 3)(x^2 - 5x + 1)$: nhân $2x$, nhân $-3$ với đa thức rồi cộng.",
     "a": [
      "$2x^3 - 10x^2 + 2x$ và $-3x^2 + 15x - 3$.",
      "Tích: $2x^3 - 13x^2 + 17x - 3$."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 38,
     "q": "Tính $(x^3 - 2x^2 + x - 1)(3x - 2)$ bằng hai cách.",
     "a": [
      "Cách 1 phân phối, cách 2 đặt cột; đều được $3x^4 - 8x^3 + 7x^2 - 5x + 2$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 38,
     "q": "Rút gọn $(x - 2)(2x^3 - x^2 + 1) + (x - 2)x^2(1 - 2x)$.",
     "a": [
      "Đặt $(x - 2)$ làm thừa số chung: $(x - 2)(2x^3 - x^2 + 1 + x^2 - 2x^3)$",
      "$= x - 2$."
     ]
    },
    {
     "n": "Vận dụng 3",
     "p": 38,
     "q": "Giải thích trò đoán tuổi: lấy bình phương (tuổi + 1) trừ bình phương (tuổi − 1). Gọi tuổi là $x$, viết hai kết quả, kết quả cuối và cách tìm $x$.",
     "a": [
      "$(x + 1)^2 = x^2 + 2x + 1$; $(x - 1)^2 = x^2 - 2x + 1$.",
      "Kết quả cuối: $4x$.",
      "Lấy số được báo chia cho 4 là ra tuổi."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.23",
     "p": 38,
     "q": "Nhân: a) $6x^2 \\cdot  (2x^3 - 3x^2 + 5x - 4)$; b) $(-1{,}2x^2) \\cdot  (2{,}5x^4 - 2x^3 + x^2 - 1{,}5)$.",
     "a": [
      "a) $12x^5 - 18x^4 + 30x^3 - 24x^2$.",
      "b) $-3x^6 + 2{,}4x^5 - 1{,}2x^4 + 1{,}8x^2$."
     ]
    },
    {
     "n": "7.24",
     "p": 38,
     "q": "Rút gọn: a) $4x^2(5x^2 + 3) - 6x(3x^3 - 2x + 1) - 5x^3(2x - 1)$; b) $\\frac{3}{2}x\\left(x^2 - \\frac{2}{3}x + 2\\right) - \\frac{5}{3}x^2\\left(x + \\frac{6}{5}\\right)$.",
     "a": [
      "a) $-8x^4 + 5x^3 + 24x^2 - 6x$.",
      "b) $-\\frac{1}{6}x^3 - 3x^2 + 3x$."
     ]
    },
    {
     "n": "7.25",
     "p": 38,
     "q": "Nhân: a) $(x^2 - x)(2x^2 - x - 10)$; b) $(0{,}2x^2 - 3x) \\cdot  5(x^2 - 7x + 3)$.",
     "a": [
      "a) $2x^4 - 3x^3 - 9x^2 + 10x$.",
      "b) $(x^2 - 15x)(x^2 - 7x + 3) = x^4 - 22x^3 + 108x^2 - 45x$."
     ]
    },
    {
     "n": "7.26",
     "p": 38,
     "q": "a) Tính $(x^2 - 2x + 5)(x - 2)$. b) Suy ra $(x^2 - 2x + 5)(2 - x)$.",
     "a": [
      "a) $x^3 - 4x^2 + 9x - 10$.",
      "b) Vì $2 - x = -(x - 2)$ nên tích bằng $-x^3 + 4x^2 - 9x + 10$."
     ]
    },
    {
     "n": "7.27",
     "p": 38,
     "q": "Hình hộp chữ nhật có ba kích thước $x$; $x + 1$; $x - 1$ (cm), $x > 1$. Tìm đa thức biểu thị thể tích.",
     "a": [
      "$V = x(x + 1)(x - 1) = x^3 - x$ (cm³)."
     ]
    },
    {
     "n": "7.28",
     "p": 38,
     "q": "Nhân: a) $5x^3 - 2x^2 + 4x - 4$ và $x^3 + 3x^2 - 5$; b) $-2{,}5x^4 + 0{,}5x^2 + 1$ và $4x^3 - 2x + 6$.",
     "a": [
      "a) $5x^6 + 13x^5 - 2x^4 - 17x^3 - 2x^2 - 20x + 20$.",
      "b) $-10x^7 + 7x^5 - 15x^4 + 3x^3 + 3x^2 - 2x + 6$."
     ]
    },
    {
     "n": "7.29",
     "p": 38,
     "q": "Rào vườn hình chữ nhật, mỗi góc một cọc, hai cọc liên tiếp cách nhau 0,1 m. Số cọc dọc chiều dài nhiều hơn dọc chiều rộng 20 cọc; chiều rộng dùng $x$ cọc. Tìm đa thức diện tích vườn.",
     "a": [
      "$x$ cọc tạo $x - 1$ khoảng nên rộng $0{,}1(x - 1)$ m; dài $0{,}1(x + 19)$ m.",
      "Diện tích $0{,}01(x - 1)(x + 19) = 0{,}01x^2 + 0{,}18x - 0{,}19$ (m²)."
     ],
     "h": "Số khoảng cách ít hơn số cọc 1."
    }
   ]
  },
  {
   "id": "c7-b28",
   "title": "Bài 28. Phép chia đa thức một biến",
   "goals": [
    "Chia đơn thức cho đơn thức, đa thức cho đơn thức.",
    "Đặt tính chia hai đa thức đã sắp xếp.",
    "Viết $A = B \\cdot  Q + R$."
   ],
   "know": [
    "$ax^m : bx^n = \\frac{a}{b}x^{m-n}$ khi $m \\ge n$.",
    "Chia đa thức cho đơn thức: chia từng hạng tử.",
    "Đặt tính chia: chia hạng tử bậc cao nhất, nhân ngược, trừ, lặp lại đến khi dư có bậc nhỏ hơn bậc đa thức chia.",
    "Luôn có $A = B \\cdot  Q + R$, với $R = 0$ hoặc bậc của $R$ nhỏ hơn bậc của $B$. $R = 0$ là phép chia hết."
   ],
   "steps": [
    [
     "Hạng tử đầu của thương $(5x^3 - 3x^2 - x + 7) : (x^2 + 1)$?",
     "$5x^3 : x^2 = 5x$."
    ],
    [
     "Trừ xong còn gì?",
     "$-3x^2 - 6x + 7$."
    ],
    [
     "Khi nào dừng?",
     "Khi dư $-6x + 10$ có bậc 1, nhỏ hơn bậc 2."
    ]
   ],
   "example": [
    "Chia $(9x^2 - 4) : (3x + 2)$.",
    "$9x^2 : 3x = 3x$, trừ $9x^2 + 6x$ còn $-6x - 4$.",
    "$-6x : 3x = -2$, trừ còn 0. Thương $3x - 2$."
   ],
   "mistakes": [
    "Không chừa chỗ cho bậc bị khuyết khi đặt tính.",
    "Sai dấu khi trừ tích.",
    "Dừng khi dư vẫn còn bậc bằng bậc đa thức chia."
   ],
   "check": [
    [
     "$12x^3 : 4x$?",
     "$3x^2$."
    ],
    [
     "Dư khi chia $x^2 + 3$ cho $x$?",
     "$3$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 40,
     "q": "Tìm thương: a) $12x^3 : 4x$; b) $(-2x^4) : x^4$; c) $2x^5 : 5x^2$.",
     "a": [
      "a) $3x^2$.",
      "b) $-2$.",
      "c) $\\frac{2}{5}x^3$."
     ]
    },
    {
     "n": "HĐ2",
     "p": 40,
     "q": "Với $x \\ne 0$: a) khi nào thương hai luỹ thừa của $x$ là luỹ thừa với số mũ nguyên dương? b) Thương hai luỹ thừa cùng bậc bằng bao nhiêu?",
     "a": [
      "a) Khi số mũ của số bị chia lớn hơn số mũ của số chia.",
      "b) Bằng 1."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 40,
     "q": "Chia: a) $3x^7 : x^4$; b) $(-2x) : x$; c) $0{,}25x^5 : (-5x^2)$.",
     "a": [
      "a) $3x^3$.",
      "b) $-2$.",
      "c) $-0{,}05x^3$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 41,
     "q": "Kiểm tra phép chia hết: với $A = 2x^4 - 13x^3 + 15x^2 + 11x - 3$ và $B = x^2 - 4x - 3$ thì $A = B \\cdot  (2x^2 - 5x + 1)$.",
     "a": [
      "Nhân: $(x^2 - 4x - 3)(2x^2 - 5x + 1) = 2x^4 - 13x^3 + 15x^2 + 11x - 3 = A$. Đúng."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 41,
     "q": "Chia: a) $(-x^6 + 5x^4 - 2x^3) : 0{,}5x^2$; b) $(9x^2 - 4) : (3x + 2)$.",
     "a": [
      "a) $-2x^4 + 10x^2 - 4x$.",
      "b) $3x - 2$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 41,
     "q": "Tìm $P$ sao cho $A = B \\cdot  P$ với $A = 2x^4 - 3x^3 - 3x^2 + 6x - 2$, $B = x^2 - 2$.",
     "a": [
      "Đặt tính chia: thương lần lượt $2x^2$, $-3x$, $1$, dư 0.",
      "$P = 2x^2 - 3x + 1$."
     ]
    },
    {
     "n": "HĐ3",
     "p": 42,
     "q": "Mô tả các bước chia $D = 5x^3 - 3x^2 - x + 7$ cho $E = x^2 + 1$.",
     "a": [
      "$5x^3 : x^2 = 5x$; $D - 5x \\cdot  E = -3x^2 - 6x + 7$.",
      "$-3x^2 : x^2 = -3$; trừ tiếp được dư thứ hai $-6x + 10$."
     ]
    },
    {
     "n": "HĐ4",
     "p": 42,
     "q": "Dư thứ hai $G = -6x + 10$ bậc 1. Có chia tiếp được không?",
     "a": [
      "Không, vì bậc của $G$ nhỏ hơn bậc của $E$."
     ]
    },
    {
     "n": "HĐ5",
     "p": 42,
     "q": "Kiểm tra đẳng thức $D = E \\cdot  (5x - 3) + G$.",
     "a": [
      "$(x^2 + 1)(5x - 3) + (-6x + 10) = 5x^3 - 3x^2 - x + 7 = D$."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 42,
     "q": "Tìm thương $Q$, dư $R$ khi chia $A = 3x^4 - 6x - 5$ cho $B = x^2 + 3x - 1$.",
     "a": [
      "$Q = 3x^2 - 9x + 30$, $R = -105x + 25$.",
      "$A = B(3x^2 - 9x + 30) - 105x + 25$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 42,
     "q": "Vì sao Vuông thấy ngay dư của $(x^3 - 3x^2 + x - 1) : (x^2 - 3x)$ là $x - 1$?",
     "a": [
      "Vì $x^3 - 3x^2 + x - 1 = x(x^2 - 3x) + (x - 1)$, và $x - 1$ có bậc nhỏ hơn 2."
     ]
    }
   ],
   "ex": [
    {
     "n": "7.30",
     "p": 43,
     "q": "Tính: a) $8x^5 : 4x^3$; b) $120x^7 : (-24x^5)$; c) $\\frac{3}{4}(-x^3) : \\frac{1}{8}x$; d) $-3{,}72x^4 : (-4x^2)$.",
     "a": [
      "a) $2x^2$.",
      "b) $-5x^2$.",
      "c) $-6x^2$.",
      "d) $0{,}93x^2$."
     ]
    },
    {
     "n": "7.31",
     "p": 43,
     "q": "Chia: a) $(-5x^3 + 15x^2 + 18x) : (-5x)$; b) $(-2x^5 - 4x^3 + 3x^2) : 2x^2$.",
     "a": [
      "a) $x^2 - 3x - \\frac{18}{5}$.",
      "b) $-x^3 - 2x + \\frac{3}{2}$."
     ]
    },
    {
     "n": "7.32",
     "p": 43,
     "q": "Đặt tính chia: a) $(6x^3 - 2x^2 - 9x + 3) : (3x - 1)$; b) $(4x^4 + 14x^3 - 21x - 9) : (2x^2 - 3)$.",
     "a": [
      "a) $2x^2 - 3$.",
      "b) $2x^2 + 7x + 3$."
     ]
    },
    {
     "n": "7.33",
     "p": 43,
     "q": "Chia $0{,}5x^5 + 3{,}2x^3 - 2x^2$ cho $0{,}25x^n$ khi: a) $n = 2$; b) $n = 3$.",
     "a": [
      "a) $2x^3 + 12{,}8x - 8$.",
      "b) Không chia hết: thương $2x^2 + 12{,}8$, dư $-2x^2$."
     ]
    },
    {
     "n": "7.34",
     "p": 43,
     "q": "Tìm thương, dư và viết $F = G \\cdot  Q + R$: a) $F = 6x^4 - 3x^3 + 15x^2 + 2x - 1$; $G = 3x^2$. b) $F = 12x^4 + 10x^3 - x - 3$; $G = 3x^2 + x + 1$.",
     "a": [
      "a) $Q = 2x^2 - x + 5$, $R = 2x - 1$.",
      "b) $Q = 4x^2 + 2x - 2$, $R = -x - 1$."
     ]
    },
    {
     "n": "7.35",
     "p": 43,
     "q": "Tìm thương và dư khi chia $21x - 4$ cho $3x^2$.",
     "a": [
      "Bậc đa thức bị chia (1) nhỏ hơn bậc đa thức chia (2).",
      "Thương $0$, dư $21x - 4$."
     ]
    }
   ]
  },
  {
   "id": "c7-lt2",
   "title": "Luyện tập chung (sau bài 28)",
   "ex": [
    {
     "n": "7.36",
     "p": 45,
     "q": "Rút gọn $(5x^3 - 4x^2) : 2x^2 + (3x^4 + 6x) : 3x - x(x^2 - 1)$.",
     "a": [
      "$\\left(\\frac{5}{2}x - 2\\right) + (x^3 + 2) - x^3 + x = \\frac{7}{2}x$."
     ]
    },
    {
     "n": "7.37",
     "p": 45,
     "q": "Rút gọn: a) $2x(x + 3) - 3x^2(x + 2) + x(3x^2 + 4x - 6)$; b) $3x(2x^2 - x) - 2x^2(3x + 1) + 5(x^2 - 1)$.",
     "a": [
      "a) $0$.",
      "b) $-5$."
     ]
    },
    {
     "n": "7.38",
     "p": 45,
     "q": "Tìm $x$: a) $3x^2 - 3x(x - 2) = 36$; b) $5x(4x^2 - 2x + 1) - 2x(10x^2 - 5x + 2) = -36$.",
     "a": [
      "a) $6x = 36$ nên $x = 6$.",
      "b) Vế trái thu gọn còn $x$, nên $x = -36$."
     ]
    },
    {
     "n": "7.39",
     "p": 45,
     "q": "Tính: a) $(x^3 - 8) : (x - 2)$; b) $(x - 1)(x + 1)(x^2 + 1)$.",
     "a": [
      "a) $x^2 + 2x + 4$.",
      "b) $x^4 - 1$."
     ]
    },
    {
     "n": "7.40",
     "p": 45,
     "q": "Cho $P(x) = x^2(7x - 5) - (28x^5 - 20x^4 - 12x^3) : 4x^2$. Vuông tính ngay được $P(5) = 15$ bằng cách nào?",
     "a": [
      "Rút gọn: $P(x) = 7x^3 - 5x^2 - (7x^3 - 5x^2 - 3x) = 3x$.",
      "Chỉ cần nhân số được đọc với 3."
     ]
    },
    {
     "n": "7.41",
     "p": 45,
     "q": "Tìm $b$ để $x^3 - 3x^2 + 2x - b$ chia hết cho $x - 3$.",
     "a": [
      "Chia được thương $x^2 + 2$, dư $6 - b$.",
      "Chia hết khi $b = 6$."
     ]
    }
   ]
  },
  {
   "id": "c7-cc",
   "title": "Bài tập cuối chương VII",
   "ex": [
    {
     "n": "7.42",
     "p": 46,
     "q": "Cước taxi: 0,5 km đầu giá 8 000đ, sau đó mỗi km 11 000đ. Đi $x$ km ($x > 0{,}5$). a) Chứng tỏ số tiền là một đa thức, tìm bậc, hệ số cao nhất, hệ số tự do. b) Giá trị tại $x = 9$ cho biết gì?",
     "a": [
      "a) $8000 + 11000(x - 0{,}5) = 11000x + 2500$: đa thức bậc 1; hệ số cao nhất 11 000; hệ số tự do 2 500.",
      "b) Tại $x = 9$ được $101500$: đi 9 km phải trả 101 500 đồng."
     ]
    },
    {
     "n": "7.43",
     "p": 46,
     "q": "Cho $F(x) = ax^2 + bx + c$ ($a \\ne 0$). a) Biết $a + b + c = 0$, giải thích vì sao $x = 1$ là nghiệm. b) Tìm một nghiệm của $2x^2 - 5x + 3$.",
     "a": [
      "a) $F(1) = a + b + c = 0$.",
      "b) $2 - 5 + 3 = 0$ nên $x = 1$."
     ]
    },
    {
     "n": "7.44",
     "p": 46,
     "q": "Cho $A = x^4 + x^3 - 2x - 2$. Tìm: a) $B$ để $A + B = x^3 + 3x + 1$; b) $C$ để $A - C = x^5$; c) $D = (2x^2 - 3) \\cdot  A$; d) $P$ để $A = (x + 1) \\cdot  P$. e) Có đa thức $Q$ để $A = (x^2 + 1) \\cdot  Q$ không?",
     "a": [
      "a) $B = -x^4 + 5x + 3$.",
      "b) $C = -x^5 + x^4 + x^3 - 2x - 2$.",
      "c) $D = 2x^6 + 2x^5 - 3x^4 - 7x^3 - 4x^2 + 6x + 6$.",
      "d) $P = x^3 - 2$.",
      "e) Không, vì chia $A$ cho $x^2 + 1$ còn dư $-3x - 1$."
     ]
    },
    {
     "n": "7.45",
     "p": 46,
     "q": "Giải thích: nếu $P(x) = (x - 3) \\cdot  Q(x)$ thì $x = 3$ là nghiệm của $P(x)$.",
     "a": [
      "$P(3) = (3 - 3) \\cdot  Q(3) = 0$."
     ]
    },
    {
     "n": "7.46",
     "p": 46,
     "q": "Vuông: $x^3 + 1$ viết được thành tổng hai đa thức bậc hai. Tròn: không thể, nhưng viết được thành tổng hai đa thức bậc bốn. Ý kiến em?",
     "a": [
      "Vuông sai: tổng hai đa thức bậc hai có bậc không quá 2.",
      "Tròn đúng, ví dụ $x^3 + 1 = (x^4 + x^3) + (-x^4 + 1)$."
     ]
    }
   ]
  }
 ]
});
