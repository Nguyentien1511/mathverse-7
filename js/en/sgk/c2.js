/* Chương II. Số thực – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chapter II. Real numbers",
 "tap": 1,
 "sections": [
  {
   "id": "c2-b5",
   "title": "Bài 5. Làm quen với số thập phân vô hạn tuần hoàn",
   "goals": [
    "Nhận biết số thập phân hữu hạn và số thập phân vô hạn tuần hoàn, chu kì.",
    "Viết gọn số thập phân vô hạn tuần hoàn.",
    "Làm tròn số thập phân đến một hàng hoặc với độ chính xác cho trước."
   ],
   "know": [
    "Phép chia tử cho mẫu có thể dừng lại (số thập phân hữu hạn) hoặc lặp mãi một nhóm chữ số (số thập phân vô hạn tuần hoàn).",
    "Nhóm chữ số lặp lại gọi là chu kì, viết trong ngoặc: $\\frac{2}{11} = 0{,}(18)$.",
    "Mỗi số hữu tỉ viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.",
    "Làm tròn đến một hàng: chữ số ngay sau hàng đó nhỏ hơn 5 thì giữ nguyên, từ 5 trở lên thì cộng thêm 1. Độ chính xác 0,05 ứng với làm tròn đến hàng phần mười, 0,005 ứng với hàng phần trăm."
   ],
   "steps": [
    [
     "Chia $1$ cho $9$. Em thấy gì?",
     "$0{,}111\\ldots = 0{,}(1)$: chữ số 1 lặp mãi."
    ],
    [
     "Viết gọn $0{,}2373737\\ldots$",
     "$0{,}2(37)$, chu kì là 37."
    ],
    [
     "Làm tròn $2{,}4(6)$ đến hàng phần trăm.",
     "$2{,}4666\\ldots \\approx 2{,}47$."
    ]
   ],
   "example": [
    "Làm tròn $7{,}3(25)$ với độ chính xác 0,005.",
    "$7{,}3(25) = 7{,}32525\\ldots$",
    "Độ chính xác 0,005 nên làm tròn đến hàng phần trăm: $7{,}33$."
   ],
   "mistakes": [
    "Cho rằng mọi số thập phân vô hạn đều tuần hoàn.",
    "Đặt ngoặc sai chu kì, ví dụ viết $0{,}1666\\ldots$ thành $0{,}(16)$.",
    "Làm tròn hai lần liên tiếp."
   ],
   "check": [
    [
     "$\\frac{3}{8}$ viết thành số thập phân nào?",
     "$0{,}375$ (hữu hạn)."
    ],
    [
     "$\\frac{1}{3}$ có chu kì là gì?",
     "Chu kì 3: $0{,}(3)$."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 27,
     "q": "Kết quả của phép chia 1 cho 9 là số thập phân hữu hạn hay vô hạn tuần hoàn?",
     "a": [
      "Phép chia không dừng, chữ số 1 lặp mãi: $1 : 9 = 0{,}(1)$, là số thập phân vô hạn tuần hoàn."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 27,
     "q": "Viết $\\frac{1}{4}$ và $-\\frac{2}{11}$ dưới dạng số thập phân, cho biết loại số; nếu tuần hoàn thì chỉ ra chu kì và viết gọn.",
     "a": [
      "$\\frac{1}{4} = 0{,}25$: số thập phân hữu hạn.",
      "$-\\frac{2}{11} = -0{,}1818\\ldots = -0{,}(18)$: vô hạn tuần hoàn, chu kì 18."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 28,
     "q": "Làm tròn số $3{,}14159$ với độ chính xác $0{,}005$.",
     "a": [
      "Làm tròn đến hàng phần trăm: $3{,}14159 \\approx 3{,}14$."
     ]
    },
    {
     "n": "Vận dụng",
     "p": 28,
     "q": "Ước lượng $31{,}(81) \\cdot  4{,}9$ bằng cách làm tròn hai thừa số đến hàng đơn vị.",
     "a": [
      "$31{,}(81) \\approx 32$ và $4{,}9 \\approx 5$.",
      "Tích xấp xỉ $32 \\cdot  5 = 160$."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.1",
     "p": 28,
     "q": "Trong các số $0{,}1$; $-1{,}(23)$; $11{,}2(3)$; $-6{,}725$, số nào là số thập phân hữu hạn, số nào vô hạn tuần hoàn?",
     "a": [
      "Hữu hạn: $0{,}1$; $-6{,}725$.",
      "Vô hạn tuần hoàn: $-1{,}(23)$; $11{,}2(3)$."
     ]
    },
    {
     "n": "2.2",
     "p": 28,
     "q": "Viết gọn số $0{,}010101\\ldots$ bằng chu kì.",
     "a": [
      "Chu kì là 01: $0{,}(01)$."
     ]
    },
    {
     "n": "2.3",
     "p": 28,
     "q": "Tìm chữ số thập phân thứ năm của $3{,}2(31)$ rồi làm tròn số đó đến chữ số thập phân thứ năm.",
     "a": [
      "$3{,}2(31) = 3{,}2313131\\ldots$ Chữ số thập phân thứ năm là 1.",
      "Chữ số tiếp theo là 3 (< 5) nên làm tròn được $3{,}23131$."
     ]
    },
    {
     "n": "2.4",
     "p": 28,
     "q": "Số $0{,}1010010001000010\\ldots$ (viết liên tiếp 10, 100, 1000, … sau dấu phẩy) có phải số thập phân vô hạn tuần hoàn không?",
     "a": [
      "Không. Số chữ số 0 giữa hai chữ số 1 tăng dần nên không có nhóm chữ số nào lặp lại mãi."
     ]
    },
    {
     "n": "2.5",
     "p": 28,
     "q": "Làm tròn số $3{,}14159\\ldots$: a) đến chữ số thập phân thứ ba; b) với độ chính xác $0{,}005$.",
     "a": [
      "a) $3{,}142$.",
      "b) $3{,}14$."
     ]
    }
   ]
  },
  {
   "id": "c2-b6",
   "title": "Bài 6. Số vô tỉ. Căn bậc hai số học",
   "goals": [
    "Nhận biết số vô tỉ.",
    "Hiểu và tính căn bậc hai số học.",
    "Dùng máy tính cầm tay tính gần đúng căn bậc hai và giải bài toán diện tích."
   ],
   "know": [
    "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn, ví dụ $\\pi$, $\\sqrt{2}$. Tập số vô tỉ kí hiệu là $I$.",
    "Căn bậc hai số học của số $a \\ge 0$, kí hiệu $\\sqrt{a}$, là số $x \\ge 0$ sao cho $x^2 = a$.",
    "Hình vuông diện tích $S$ có cạnh $\\sqrt{S}$.",
    "Chỉ số không âm mới có căn bậc hai số học."
   ],
   "steps": [
    [
     "Số nào bình phương lên được 49?",
     "Cả $7$ và $-7$, nhưng $\\sqrt{49} = 7$ (lấy số không âm)."
    ],
    [
     "Phân tích $324$ ra thừa số nguyên tố để tính $\\sqrt{324}$.",
     "$324 = 2^2 \\cdot  3^4 = 18^2$ nên $\\sqrt{324} = 18$."
    ],
    [
     "Một hình vuông diện tích $2$ dm² có cạnh bao nhiêu?",
     "$\\sqrt{2} \\approx 1{,}41$ dm."
    ]
   ],
   "example": [
    "Sàn hình vuông diện tích $144$ m². Tính chu vi.",
    "Cạnh là $\\sqrt{144} = 12$ (m).",
    "Chu vi $4 \\cdot  12 = 48$ (m)."
   ],
   "mistakes": [
    "Viết $\\sqrt{25} = \\pm 5$. Đúng là $\\sqrt{25} = 5$.",
    "Viết $\\sqrt{a^2 + b^2} = a + b$.",
    "Cho rằng mọi căn bậc hai đều là số vô tỉ (ví dụ $\\sqrt{81} = 9$)."
   ],
   "check": [
    [
     "$\\sqrt{0{,}49}$ bằng?",
     "$0{,}7$."
    ],
    [
     "$\\sqrt{10}$ nằm giữa hai số nguyên nào?",
     "Giữa 3 và 4."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 29,
     "q": "Cắt một hình vuông cạnh 2 dm theo hai đường chéo thành bốn tam giác vuông bằng nhau (Hình 2.2a). Tính diện tích mỗi tam giác.",
     "a": [
      "Hình vuông có diện tích $4$ dm² nên mỗi tam giác có diện tích $4 : 4 = 1$ (dm²)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 29,
     "q": "Ghép hai trong bốn tam giác trên thành một hình vuông (Hình 2.2b). Tính diện tích hình vuông đó.",
     "a": [
      "$2 \\cdot  1 = 2$ (dm²)."
     ]
    },
    {
     "n": "HĐ3",
     "p": 29,
     "q": "Đo độ dài cạnh hình vuông ở HĐ2 bằng thước, được bao nhiêu đềximét?",
     "a": [
      "Khoảng $1{,}4$ dm (chính xác là $\\sqrt{2}$ dm)."
     ]
    },
    {
     "n": "Vận dụng 1",
     "p": 30,
     "q": "Người xưa tính đường kính thân cây theo quy tắc “quân bát, phát tam, tồn ngũ, quân nhị”: chia chu vi làm 8 phần, bớt 3 phần, còn 5 phần rồi chia đôi. Người xưa đã lấy số $\\pi$ xấp xỉ bằng bao nhiêu?",
     "a": [
      "Đường kính $d = \\frac{5}{8}C : 2 = \\frac{5}{16}C$.",
      "Mà $\\pi = \\frac{C}{d} = \\frac{16}{5} = 3{,}2$."
     ],
     "h": "Viết đường kính theo chu vi $C$."
    },
    {
     "n": "Luyện tập 1",
     "p": 30,
     "q": "Tính: a) $\\sqrt{16}$; b) $\\sqrt{81}$; c) $\\sqrt{2021^2}$.",
     "a": [
      "a) $4$.",
      "b) $9$.",
      "c) $2021$."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 30,
     "q": "Sàn thi đấu cử tạ hình vuông có diện tích $144$ m². Tính chu vi sàn.",
     "a": [
      "Cạnh sàn $\\sqrt{144} = 12$ (m), chu vi $48$ m."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 31,
     "q": "Dùng máy tính tính (độ chính xác $0{,}005$ nếu cần): a) $\\sqrt{15}$; b) $\\sqrt{2{,}56}$; c) $\\sqrt{17256}$; d) $\\sqrt{793881}$.",
     "a": [
      "a) $\\approx 3{,}87$.",
      "b) $= 1{,}6$.",
      "c) $\\approx 131{,}36$.",
      "d) $= 891$."
     ]
    },
    {
     "n": "Vận dụng 3",
     "p": 31,
     "q": "Đáy kim tự tháp Kheops là hình vuông diện tích $52198{,}16$ m². Tính độ dài cạnh đáy, làm tròn đến chữ số thập phân thứ nhất.",
     "a": [
      "Cạnh đáy $\\sqrt{52198{,}16} \\approx 228{,}5$ (m)."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.6",
     "p": 32,
     "q": "Biết $153^2 = 23409$. Tính $\\sqrt{23409}$.",
     "a": [
      "$\\sqrt{23409} = 153$."
     ]
    },
    {
     "n": "2.7",
     "p": 32,
     "q": "Từ bình phương của 12 số tự nhiên đầu tiên, tìm căn bậc hai số học của: a) 9; b) 16; c) 81; d) 121.",
     "a": [
      "a) 3; b) 4; c) 9; d) 11."
     ]
    },
    {
     "n": "2.8",
     "p": 32,
     "q": "Biết $324 = 2^2 \\cdot  3^4 = 18^2$ nên $\\sqrt{324} = 18$. Tính $\\sqrt{129600}$.",
     "a": [
      "$129600 = 2^6 \\cdot  3^4 \\cdot  5^2 = (2^3 \\cdot  3^2 \\cdot  5)^2 = 360^2$.",
      "Vậy $\\sqrt{129600} = 360$."
     ]
    },
    {
     "n": "2.9",
     "p": 32,
     "q": "Tính cạnh hình vuông có diện tích: a) $81$ dm²; b) $3600$ m²; c) $1$ ha.",
     "a": [
      "a) $9$ dm.",
      "b) $60$ m.",
      "c) $1$ ha $= 10000$ m² nên cạnh $100$ m."
     ]
    },
    {
     "n": "2.10",
     "p": 32,
     "q": "Dùng máy tính tìm căn bậc hai số học rồi làm tròn (độ chính xác $0{,}005$): a) 3; b) 41; c) 2021.",
     "a": [
      "a) $\\approx 1{,}73$.",
      "b) $\\approx 6{,}40$.",
      "c) $\\approx 44{,}96$."
     ]
    },
    {
     "n": "2.11",
     "p": 32,
     "q": "Bình phương đường chéo hình chữ nhật bằng tổng bình phương hai cạnh. Hình chữ nhật dài 8 dm, rộng 5 dm thì đường chéo dài bao nhiêu (làm tròn đến hàng phần mười)?",
     "a": [
      "$\\sqrt{8^2 + 5^2} = \\sqrt{89} \\approx 9{,}4$ (dm)."
     ]
    },
    {
     "n": "2.12",
     "p": 32,
     "q": "Lát sân hình vuông $100$ m² bằng gạch vuông cạnh 50 cm cần bao nhiêu viên?",
     "a": [
      "Mỗi viên $0{,}25$ m².",
      "Cần $100 : 0{,}25 = 400$ viên."
     ]
    }
   ]
  },
  {
   "id": "c2-b7",
   "title": "Bài 7. Tập hợp các số thực",
   "goals": [
    "Nhận biết số thực, tập hợp $\\mathbb{R}$ và trục số thực.",
    "Tìm số đối, so sánh các số thực.",
    "Tính giá trị tuyệt đối của một số thực."
   ],
   "know": [
    "Số hữu tỉ và số vô tỉ gọi chung là số thực. Tập số thực kí hiệu là $\\mathbb{R}$.",
    "Mỗi số thực được biểu diễn bởi một điểm trên trục số và ngược lại.",
    "Hai số đối nhau cách đều điểm gốc O. So sánh số thực bằng cách so sánh dạng thập phân của chúng.",
    "Giá trị tuyệt đối $|a|$ là khoảng cách từ điểm $a$ đến O: $|a| = a$ nếu $a \\ge 0$, $|a| = -a$ nếu $a < 0$. Luôn có $|a| \\ge 0$."
   ],
   "steps": [
    [
     "$\\sqrt{3}$ có thuộc $\\mathbb{Q}$ không? Có thuộc $\\mathbb{R}$ không?",
     "Không thuộc $\\mathbb{Q}$ (là số vô tỉ) nhưng thuộc $\\mathbb{R}$."
    ],
    [
     "So sánh $1{,}(41)$ và $\\sqrt{2}$.",
     "$1{,}4141\\ldots < 1{,}41421\\ldots$ nên $1{,}(41) < \\sqrt{2}$."
    ],
    [
     "Tìm $x$ biết $|x| = 4$.",
     "$x = 4$ hoặc $x = -4$."
    ]
   ],
   "example": [
    "Tính $|{-}\\sqrt{5}| + |2 - 7|$.",
    "$|{-}\\sqrt{5}| = \\sqrt{5}$, $|2 - 7| = |{-}5| = 5$.",
    "Tổng bằng $\\sqrt{5} + 5$."
   ],
   "mistakes": [
    "Cho rằng $|a|$ luôn bằng $a$.",
    "Khi giải $|x| = a$ chỉ lấy nghiệm dương.",
    "Nhầm kí hiệu $I$ (vô tỉ) với $\\mathbb{Z}$."
   ],
   "check": [
    [
     "Số đối của $\\sqrt{7}$?",
     "$-\\sqrt{7}$."
    ],
    [
     "$|{-}0{,}(3)|$ bằng?",
     "$0{,}(3)$."
    ]
   ],
   "inner": [
    {
     "n": "Luyện tập 1",
     "p": 33,
     "q": "a) Cách viết nào đúng: $\\sqrt{2} \\in \\mathbb{Q}$; $\\pi \\in I$; $15 \\in \\mathbb{R}$? b) Viết số đối của $5{,}08(299)$ và $-\\sqrt{5}$.",
     "a": [
      "a) Đúng: $\\pi \\in I$ và $15 \\in \\mathbb{R}$. Sai: $\\sqrt{2} \\in \\mathbb{Q}$.",
      "b) $-5{,}08(299)$ và $\\sqrt{5}$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 34,
     "q": "Điểm nào trên Hình 2.4 biểu diễn số $-\\sqrt{2}$? Nhận xét về điểm biểu diễn hai số đối nhau.",
     "a": [
      "Điểm N biểu diễn $-\\sqrt{2}$.",
      "Điểm biểu diễn hai số đối nhau nằm ở hai phía và cách đều O."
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
     "q": "Tam giác vuông có hai cạnh góc vuông 1 và 3 thì cạnh huyền bằng $\\sqrt{10}$. Hãy vẽ điểm biểu diễn $-\\sqrt{10}$ trên trục số.",
     "a": [
      "Dựng tam giác vuông có cạnh góc vuông 1 và 3 đơn vị, cạnh huyền OM dài $\\sqrt{10}$.",
      "Vẽ đường tròn tâm O bán kính OM, cắt trục số ở phía trước O tại N. Điểm N biểu diễn $-\\sqrt{10}$."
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
     "q": "So sánh: a) $1{,}313233\\ldots$ và $1{,}(32)$; b) $\\sqrt{5}$ và $2{,}36$.",
     "a": [
      "a) $1{,}(32) = 1{,}3232\\ldots > 1{,}3132\\ldots$",
      "b) $\\sqrt{5} \\approx 2{,}236 < 2{,}36$."
     ]
    },
    {
     "n": "HĐ1",
     "p": 35,
     "q": "Biểu diễn $3$ và $-2$ trên trục số; mỗi điểm cách O bao nhiêu đơn vị?",
     "a": [
      "Điểm biểu diễn 3 cách O 3 đơn vị; điểm biểu diễn $-2$ cách O 2 đơn vị."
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
     "q": "Không vẽ hình, cho biết khoảng cách từ các điểm $-4; -1; 0; 1; 4$ đến O.",
     "a": [
      "Lần lượt là $4; 1; 0; 1; 4$ đơn vị."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 35,
     "q": "Tìm giá trị tuyệt đối của $3; -2; 0; 4; -4$.",
     "a": [
      "$|3| = 3$, $|{-}2| = 2$, $|0| = 0$, $|4| = |{-}4| = 4$."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 36,
     "q": "Minh viết $|{-}2{,}5| = -2{,}5$. Đúng hay sai?",
     "a": [
      "Sai. $|{-}2{,}5| = 2{,}5$ vì giá trị tuyệt đối không âm."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 36,
     "q": "Tính: a) $|{-}2{,}3|$; b) $\\left|\\frac{7}{5}\\right|$; c) $|{-}11|$; d) $|{-}\\sqrt{8}|$.",
     "a": [
      "a) $2{,}3$; b) $\\frac{7}{5}$; c) $11$; d) $\\sqrt{8}$."
     ]
    },
    {
     "n": "Thử thách nhỏ",
     "p": 36,
     "q": "Liệt kê các phần tử của $A = \\{x \\mid x \\in \\mathbb{Z}, |x| < 5\\}$.",
     "a": [
      "$A = \\{-4; -3; -2; -1; 0; 1; 2; 3; 4\\}$."
     ]
    }
   ],
   "ex": [
    {
     "n": "2.13",
     "p": 36,
     "q": "Cho $A = \\{7{,}1; -2{,}(61); 0; 5{,}14; \\frac{4}{7}; \\sqrt{15}; -\\sqrt{81}\\}$. Viết tập B gồm các số hữu tỉ và tập C gồm các số vô tỉ thuộc A.",
     "a": [
      "$B = \\{7{,}1; -2{,}(61); 0; 5{,}14; \\frac{4}{7}; -\\sqrt{81}\\}$ (chú ý $-\\sqrt{81} = -9$).",
      "$C = \\{\\sqrt{15}\\}$."
     ]
    },
    {
     "n": "2.14",
     "p": 36,
     "q": "Gọi $A'$ là tập các số đối của các số trong tập A ở bài 2.13. Liệt kê $A'$.",
     "a": [
      "$A' = \\{-7{,}1; 2{,}(61); 0; -5{,}14; -\\frac{4}{7}; -\\sqrt{15}; \\sqrt{81}\\}$."
     ]
    },
    {
     "n": "2.15",
     "p": 36,
     "q": "Các điểm A, B, C, D trên hai trục số (mỗi đoạn lớn chia thành 10 phần) biểu diễn những số thực nào?",
     "a": [
      "A: $0{,}65$; B: $0{,}95$.",
      "C: $4{,}615$; D: $4{,}65$."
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
     "q": "Tính: a) $|{-}3{,}5|$; b) $\\left|\\frac{-4}{9}\\right|$; c) $|0|$; d) $|2{,}0(3)|$.",
     "a": [
      "a) $3{,}5$; b) $\\frac{4}{9}$; c) $0$; d) $2{,}0(3)$."
     ]
    },
    {
     "n": "2.17",
     "p": 36,
     "q": "Xác định dấu và giá trị tuyệt đối của: a) $a = 1{,}25$; b) $b = -4{,}1$; c) $c = -1{,}414213562\\ldots$",
     "a": [
      "a) Dấu dương, $|a| = 1{,}25$.",
      "b) Dấu âm, $|b| = 4{,}1$.",
      "c) Dấu âm, $|c| = 1{,}414213562\\ldots$"
     ]
    },
    {
     "n": "2.18",
     "p": 36,
     "q": "Tìm tất cả số thực $x$ sao cho $|x| = 2{,}5$.",
     "a": [
      "$x = 2{,}5$ hoặc $x = -2{,}5$."
     ]
    }
   ]
  },
  {
   "id": "c2-lt1",
   "title": "Luyện tập chung (sau bài 7)",
   "ex": [
    {
     "n": "2.19",
     "p": 38,
     "q": "Cho $\\frac{17}{80}; \\frac{611}{125}; \\frac{133}{91}; \\frac{9}{8}$. a) Phân số nào không viết được dưới dạng số thập phân hữu hạn? b) So sánh phân số đó với $\\sqrt{2} = 1{,}414213562\\ldots$",
     "a": [
      "a) $\\frac{133}{91} = \\frac{19}{13}$, mẫu 13 có ước nguyên tố khác 2 và 5 nên không viết được dạng hữu hạn.",
      "b) $\\frac{19}{13} = 1{,}4615\\ldots > \\sqrt{2}$."
     ]
    },
    {
     "n": "2.20",
     "p": 38,
     "q": "a) Viết $\\frac{1}{9}$ và $\\frac{1}{99}$ dưới dạng số thập phân vô hạn tuần hoàn, nhận xét. b) Dự đoán dạng thập phân của $\\frac{1}{999}$.",
     "a": [
      "a) $\\frac{1}{9} = 0{,}(1)$; $\\frac{1}{99} = 0{,}(01)$. Mẫu có $n$ chữ số 9 thì chu kì có $n$ chữ số, kết thúc bằng 1.",
      "b) $\\frac{1}{999} = 0{,}(001)$."
     ]
    },
    {
     "n": "2.21",
     "p": 38,
     "q": "Viết $\\frac{5}{9}$ và $\\frac{5}{99}$ dưới dạng số thập phân vô hạn tuần hoàn.",
     "a": [
      "$\\frac{5}{9} = 5 \\cdot  0{,}(1) = 0{,}(5)$.",
      "$\\frac{5}{99} = 5 \\cdot  0{,}(01) = 0{,}(05)$."
     ]
    },
    {
     "n": "2.22",
     "p": 38,
     "q": "Trên trục số có ba điểm A, B, C. a) A, B biểu diễn số thập phân nào? b) Làm tròn số được biểu diễn bởi C với độ chính xác $0{,}05$.",
     "a": [
      "a) A: $13{,}4$; B: $14{,}2$.",
      "b) Số biểu diễn bởi C khoảng $14{,}58$, làm tròn được $14{,}6$."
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
     "q": "Thay “?” bằng chữ số thích hợp: a) $-7{,}02 < -7{,}?(1)$; b) $-15{,}3?021 < -15{,}3819$.",
     "a": [
      "a) $-7{,}0(1) > -7{,}02$ nên ? $= 0$.",
      "b) Cần $15{,}3?021 > 15{,}3819$ nên ? $= 9$."
     ]
    },
    {
     "n": "2.24",
     "p": 38,
     "q": "So sánh: a) $12{,}26$ và $12{,}(24)$; b) $31{,}3(5)$ và $29{,}9(8)$.",
     "a": [
      "a) $12{,}26 > 12{,}2424\\ldots$",
      "b) $31{,}3(5) > 29{,}9(8)$ vì $31 > 29$."
     ]
    },
    {
     "n": "2.25",
     "p": 38,
     "q": "Tính: a) $\\sqrt{1}$; b) $\\sqrt{1 + 2 + 1}$; c) $\\sqrt{1 + 2 + 3 + 2 + 1}$.",
     "a": [
      "a) $1$; b) $\\sqrt{4} = 2$; c) $\\sqrt{9} = 3$."
     ]
    },
    {
     "n": "2.26",
     "p": 38,
     "q": "Tính: a) $(\\sqrt{3})^2$; b) $(\\sqrt{21})^2$.",
     "a": [
      "a) $3$; b) $21$."
     ]
    }
   ]
  },
  {
   "id": "c2-cc",
   "title": "Bài tập cuối chương II",
   "ex": [
    {
     "n": "2.27",
     "p": 39,
     "q": "Dùng máy tính làm tròn $a = \\sqrt{2}$, $b = \\sqrt{5}$ đến chữ số thập phân thứ nhất rồi tính tổng.",
     "a": [
      "$a \\approx 1{,}4$; $b \\approx 2{,}2$; tổng $3{,}6$."
     ]
    },
    {
     "n": "2.28",
     "p": 39,
     "q": "Đo độ dài đường gấp khúc ABC trên Hình 2.8 (ba ô vuông cạnh 1 cm liền nhau; B ở đỉnh trên sau hai ô, C ở góc dưới bên phải), làm tròn đến chữ số thập phân thứ nhất và so sánh với bài 2.27.",
     "a": [
      "AB ≈ $2{,}2$ cm ($= \\sqrt{5}$), BC ≈ $1{,}4$ cm ($= \\sqrt{2}$).",
      "Đường gấp khúc dài khoảng $3{,}6$ cm, trùng kết quả bài 2.27."
     ],
     "f": "A 10,80 w; B 130,20 n; C 190,80 e; _1 10,20; _2 70,20; _3 190,20; _4 70,80; _5 130,80; d A _1 _3 C; d _2 _4; d B _5; s A B C A; txt -6,50 1 cm"
    },
    {
     "n": "2.29",
     "p": 39,
     "q": "Chia sợi dây 10 m thành 7 đoạn bằng nhau. a) Viết độ dài mỗi đoạn dưới dạng số thập phân vô hạn tuần hoàn. b) Ghép 4 đoạn thành hình vuông; tính chu vi theo cách đo thước và theo công thức $C = 4 \\cdot  \\frac{10}{7}$ rồi so sánh.",
     "a": [
      "a) $\\frac{10}{7} = 1{,}(428571)$ m.",
      "b) Đo: mỗi đoạn khoảng 1,43 m nên chu vi khoảng 5,72 m. Tính: $C = \\frac{40}{7} \\approx 5{,}71$ m.",
      "Hai kết quả chênh nhau rất ít."
     ]
    },
    {
     "n": "2.30",
     "p": 39,
     "q": "a) Cho $a = -1{,}25$, $b = -2{,}3$. So sánh $a$ với $b$, $|a|$ với $|b|$. b) Áp dụng nhận xét “trong hai số âm, số có giá trị tuyệt đối lớn hơn thì bé hơn” để so sánh $-12{,}7$ và $-7{,}12$.",
     "a": [
      "a) $a > b$ còn $|a| < |b|$.",
      "b) $12{,}7 > 7{,}12$ nên $-12{,}7 < -7{,}12$."
     ]
    },
    {
     "n": "2.31",
     "p": 39,
     "q": "Cho $a = 2{,}1$, $b = -5{,}2$. a) Nhận xét về $ab$ và $-|a| \\cdot  |b|$. b) Áp dụng quy tắc nhân hai số khác dấu để tính $(-2{,}5) \\cdot  3$.",
     "a": [
      "a) $ab = -10{,}92 = -|a| \\cdot  |b|$.",
      "b) $(-2{,}5) \\cdot  3 = -(2{,}5 \\cdot  3) = -7{,}5$."
     ]
    }
   ]
  }
 ]
});
