/* Chương VIII. Làm quen với biến cố và xác suất của biến cố – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chương VIII. Làm quen với biến cố và xác suất của biến cố",
 "tap": 2,
 "sections": [
  {
   "id": "c8-b29",
   "title": "Bài 29. Làm quen với biến cố",
   "goals": [
    "Nhận biết biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên.",
    "Phân loại được biến cố trong trò chơi và đời sống.",
    "Tạo ra ví dụ về từng loại biến cố."
   ],
   "know": [
    "Sự kiện, hiện tượng xảy ra trong tự nhiên hay trong một trò chơi gọi chung là biến cố.",
    "Biến cố chắc chắn: biết trước là luôn xảy ra.",
    "Biến cố không thể: biết trước là không bao giờ xảy ra.",
    "Biến cố ngẫu nhiên: không biết trước được nó có xảy ra hay không."
   ],
   "steps": [
    [
     "Gieo một con xúc xắc: “Số chấm bé hơn 7” có chắc xảy ra không?",
     "Có, vì mọi mặt đều từ 1 đến 6: biến cố chắc chắn."
    ],
    [
     "“Ngày mai Mặt Trời mọc ở đằng Tây”?",
     "Không bao giờ: biến cố không thể."
    ],
    [
     "“Gieo hai con xúc xắc được hai mặt 6”?",
     "Có thể xảy ra hoặc không: biến cố ngẫu nhiên."
    ]
   ],
   "example": [
    "Túi có 5 bi trắng, 5 bi đen. Phân loại: “Lấy được bi trắng”, “Lấy được bi trắng hoặc đen”, “Lấy được bi đỏ”.",
    "Xét mọi kết quả có thể: bi trắng hoặc bi đen.",
    "Lần lượt là: ngẫu nhiên; chắc chắn; không thể."
   ],
   "mistakes": [
    "Cho rằng biến cố khó xảy ra là biến cố không thể.",
    "Không liệt kê đủ các kết quả có thể.",
    "Coi biến cố hay xảy ra là chắc chắn."
   ],
   "check": [
    [
     "Gieo xúc xắc được mặt 0 chấm: loại biến cố nào?",
     "Không thể."
    ],
    [
     "“Ngày mai trời mưa” thuộc loại nào?",
     "Ngẫu nhiên."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 48,
     "q": "Sự kiện nào không biết trước được: (1) lũ sông Hồng tháng Bảy sang năm trên báo động 3; (2) ngày mai Mặt Trời mọc ở đằng Tây; (3) năm tới có sáu cơn bão đổ bộ; (4) gieo hai xúc xắc đều được 6 chấm; (5) gieo một xúc xắc được số chấm bé hơn 7?",
     "a": [
      "(1), (3), (4)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 48,
     "q": "Trong năm sự kiện trên, sự kiện nào biết trước được chắc chắn có xảy ra hay không?",
     "a": [
      "(2): chắc chắn không xảy ra.",
      "(5): chắc chắn xảy ra."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 48,
     "q": "Biến cố nào chắc chắn, không thể, ngẫu nhiên?",
     "a": [
      "Chắc chắn: (5). Không thể: (2). Ngẫu nhiên: (1), (3), (4)."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 49,
     "q": "Chọn từ (ngẫu nhiên, chắc chắn, không thể). Hai người gieo mỗi người một xúc xắc: A “tổng số chấm lớn hơn 1”, B “tổng bằng 7”. Túi cầu ghi 3; 6; 9; 12; 15; 18; 24: C “lấy được số chia hết cho 3”, D “lấy được số chia hết cho 7”.",
     "a": [
      "A chắc chắn; B ngẫu nhiên.",
      "C chắc chắn; D không thể."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 49,
     "q": "Lan chơi Vòng quay may mắn (Hình 8.1). Phân loại: A “quay được số điểm lớn hơn 500”, B “nhỏ hơn 100”, C “số điểm tròn trăm”.",
     "a": [
      "A ngẫu nhiên; B không thể; C chắc chắn."
     ],
     "f": {
      "spin": {
       "t": "Vòng quay may mắn",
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
     "q": "Túi I toàn bi đen. Lấy mỗi túi một viên, thắng nếu có bi đỏ. Túi II cần chứa bi thế nào để “Người chơi thắng” là biến cố: a) chắc chắn; b) không thể; c) ngẫu nhiên?",
     "a": [
      "a) Túi II chỉ có bi đỏ.",
      "b) Túi II không có bi đỏ.",
      "c) Túi II có cả bi đỏ và bi màu khác."
     ]
    }
   ],
   "ex": [
    {
     "n": "8.1",
     "p": 50,
     "q": "Túi có 5 bi trắng, 5 bi đen; lấy ngẫu nhiên một viên. Phân loại: A “bi trắng”, B “bi đen”, C “bi trắng hoặc đen”, D “bi đỏ”.",
     "a": [
      "A, B: ngẫu nhiên.",
      "C: chắc chắn.",
      "D: không thể."
     ]
    },
    {
     "n": "8.2",
     "p": 50,
     "q": "Hai hộp, mỗi hộp có thẻ số 1 đến 6; rút mỗi hộp một thẻ. Điền loại biến cố vào bảng.",
     "a": [
      "Chênh lệch bé hơn 3: ngẫu nhiên.",
      "Tổng bằng 7: ngẫu nhiên.",
      "Tổng lớn hơn 1: chắc chắn.",
      "Chênh lệch bằng 6: không thể (lớn nhất chỉ là 5)."
     ],
     "f": {
      "tab": [
       [
        "Biến cố",
        "Loại"
       ],
       [
        "Chênh lệch hai số bé hơn 3",
        "?"
       ],
       [
        "Tổng hai số bằng 7",
        "?"
       ],
       [
        "Tổng hai số lớn hơn 1",
        "?"
       ],
       [
        "Chênh lệch hai số bằng 6",
        "?"
       ]
      ]
     }
    },
    {
     "n": "8.3",
     "p": 50,
     "q": "Chọn ngẫu nhiên một số trong {2; 3; 5; 6; 7; 8; 10}. Phân loại: A “số nguyên tố”, B “bé hơn 11”, C “số chính phương”, D “số chẵn”, E “lớn hơn 1”.",
     "a": [
      "A, D: ngẫu nhiên.",
      "B, E: chắc chắn.",
      "C: không thể."
     ]
    }
   ]
  },
  {
   "id": "c8-b30",
   "title": "Bài 30. Làm quen với xác suất của biến cố",
   "goals": [
    "Nhận biết xác suất là số đo khả năng xảy ra của biến cố.",
    "So sánh khả năng xảy ra của các biến cố.",
    "Tính xác suất khi các kết quả đồng khả năng."
   ],
   "know": [
    "Xác suất của biến cố là số từ 0 đến 1 (hay 0% đến 100%) đo khả năng xảy ra của biến cố.",
    "Biến cố không thể có xác suất 0; biến cố chắc chắn có xác suất 1.",
    "Nếu có $k$ biến cố đồng khả năng và luôn xảy ra đúng một trong số đó thì mỗi biến cố có xác suất $\\frac{1}{k}$.",
    "Xác suất càng gần 1 thì càng dễ xảy ra."
   ],
   "steps": [
    [
     "Hộp 13 bi đỏ, 7 bi đen. Dễ lấy được màu nào hơn?",
     "Màu đỏ, vì bi đỏ nhiều hơn."
    ],
    [
     "Gieo một xúc xắc cân đối, có mấy kết quả đồng khả năng?",
     "Sáu kết quả."
    ],
    [
     "Vậy xác suất ra mặt 2 chấm?",
     "$\\frac{1}{6}$."
    ]
   ],
   "example": [
    "Chọn ngẫu nhiên một số trong 11; 12; 13; 14. Tính xác suất chọn được số nguyên tố.",
    "Số nguyên tố là 11 và 13: hai trong bốn khả năng như nhau.",
    "Xác suất bằng $\\frac{2}{4} = \\frac{1}{2}$."
   ],
   "mistakes": [
    "Dùng $\\frac{1}{k}$ khi các kết quả không đồng khả năng.",
    "Viết xác suất lớn hơn 1.",
    "Cho rằng gieo mãi không ra mặt 6 thì lần sau chắc ra 6."
   ],
   "check": [
    [
     "Xác suất gieo xúc xắc được mặt nhỏ hơn 7?",
     "1."
    ],
    [
     "Rút 1 trong 5 thẻ, mỗi thẻ một số khác nhau. Xác suất được một thẻ cụ thể?",
     "$\\frac{1}{5}$."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 51,
     "q": "Chọn cụm từ (không thể, ít khả năng, nhiều khả năng, chắc chắn): a) Tôi … đi bộ 20 km không nghỉ; b) … có tuyết rơi ở Hà Nội vào mùa đông; c) Anh An học giỏi, anh … đỗ thủ khoa kì thi THPT quốc gia.",
     "a": [
      "a) ít khả năng (hoặc không thể, tuỳ sức mỗi người).",
      "b) Ít khả năng.",
      "c) ít khả năng: thủ khoa cả nước chỉ có rất ít người, học giỏi chưa đủ chắc."
     ]
    },
    {
     "n": "HĐ2",
     "p": 51,
     "q": "Hộp có 13 bi đỏ, 7 bi đen. Nam lấy ngẫu nhiên một viên, khả năng được màu nào lớn hơn?",
     "a": [
      "Màu đỏ."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 52,
     "q": "Theo Hình 8.2 (dự báo Hà Nội từ 8/5 đến 12/5/2021), ngày nào xác suất mưa lớn nhất, nhỏ nhất?",
     "a": [
      "Lớn nhất: ngày 8/5 (40%).",
      "Nhỏ nhất: ngày 11/5 (13%)."
     ],
     "f": {
      "tab": [
       [
        "Ngày",
        "8/5",
        "9/5",
        "10/5",
        "11/5",
        "12/5"
       ],
       [
        "Khả năng mưa",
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
     "q": "Gieo đồng thời hai xúc xắc. Tìm xác suất: tổng số chấm nhỏ hơn 13; tổng số chấm bằng 1.",
     "a": [
      "Tổng lớn nhất là 12 nên “nhỏ hơn 13” chắc chắn: xác suất 1.",
      "Tổng nhỏ nhất là 2 nên “bằng 1” không thể: xác suất 0."
     ]
    },
    {
     "n": "Luyện tập 3",
     "p": 54,
     "q": "Trò Ô cửa bí mật: ba ô cửa, một ô có thưởng. Xác suất chọn được ô có thưởng?",
     "a": [
      "Ba cửa đồng khả năng nên xác suất là $\\frac{1}{3}$."
     ]
    },
    {
     "n": "Luyện tập 4",
     "p": 54,
     "q": "Gieo một xúc xắc cân đối. Xác suất được mặt 2 chấm?",
     "a": [
      "$\\frac{1}{6}$."
     ]
    }
   ],
   "ex": [
    {
     "n": "8.4",
     "p": 55,
     "q": "Mai và Việt mỗi người gieo một xúc xắc. Tìm xác suất: a) tổng số chấm lớn hơn 1; b) tích số chấm lớn hơn 36.",
     "a": [
      "a) Chắc chắn: 1.",
      "b) Không thể (tích lớn nhất là 36): 0."
     ]
    },
    {
     "n": "8.5",
     "p": 55,
     "q": "Bạch tuộc Paul chọn ngẫu nhiên một trong hai hộp thức ăn gắn cờ Hà Lan và Tây Ban Nha. Xác suất Paul đoán Tây Ban Nha thắng?",
     "a": [
      "Hai hộp đồng khả năng nên xác suất là $\\frac{1}{2}$."
     ]
    },
    {
     "n": "8.6",
     "p": 55,
     "q": "Tổ có 5 nam, 5 nữ; gọi ngẫu nhiên một bạn. A “gọi bạn nam”, B “gọi bạn nữ”. a) A, B có đồng khả năng không? b) Tính xác suất.",
     "a": [
      "a) Có, vì số nam bằng số nữ.",
      "b) Mỗi biến cố có xác suất $\\frac{1}{2}$."
     ]
    },
    {
     "n": "8.7",
     "p": 55,
     "q": "Gieo một xúc xắc cân đối. Tính xác suất: A “số chấm nhỏ hơn 7”, B “số chấm là 0”, C “số chấm là 6”.",
     "a": [
      "$P(A) = 1$; $P(B) = 0$; $P(C) = \\frac{1}{6}$."
     ]
    }
   ]
  },
  {
   "id": "c8-lt1",
   "title": "Luyện tập chung (sau bài 30)",
   "ex": [
    {
     "n": "8.8",
     "p": 57,
     "q": "Túi thẻ ghi 9; 12; 15; 18; 21; 24, rút một thẻ. Phân loại: A “số chẵn”, B “chia hết cho 3”, C “chia hết cho 10”.",
     "a": [
      "A ngẫu nhiên; B chắc chắn; C không thể."
     ]
    },
    {
     "n": "8.9",
     "p": 57,
     "q": "Vuông và Tròn mỗi người gieo một xúc xắc. Tính xác suất: a) hiệu số chấm bằng 6; b) số chấm trên hai con đều bé hơn 7.",
     "a": [
      "a) Hiệu lớn nhất là 5 nên xác suất 0.",
      "b) Chắc chắn, xác suất 1."
     ]
    },
    {
     "n": "8.10",
     "p": 57,
     "q": "Hộp có 15 cầu xanh, 15 cầu đỏ; lấy một quả. A “được cầu đỏ”, B “được cầu xanh”. a) Có đồng khả năng không? b) Tính xác suất.",
     "a": [
      "a) Có, vì số cầu hai màu bằng nhau.",
      "b) $P(A) = P(B) = \\frac{1}{2}$."
     ]
    },
    {
     "n": "8.11",
     "p": 57,
     "q": "Chọn ngẫu nhiên một trong bốn số 11; 12; 13; 14. Tìm xác suất chọn được: a) số chia hết cho 5; b) số có hai chữ số; c) số nguyên tố; d) số chia hết cho 6.",
     "a": [
      "a) 0.",
      "b) 1.",
      "c) $\\frac{1}{2}$ (số 11, 13).",
      "d) $\\frac{1}{4}$ (số 12)."
     ]
    }
   ]
  },
  {
   "id": "c8-cc",
   "title": "Bài tập cuối chương VIII",
   "ex": [
    {
     "n": "8.12",
     "p": 58,
     "q": "Túi cầu ghi 5; 10; 15; 20; 30; 35; 40. Phân loại: A “số chính phương”, B “chia hết cho 3”, C “chia hết cho 5”.",
     "a": [
      "A không thể; B ngẫu nhiên; C chắc chắn."
     ]
    },
    {
     "n": "8.13",
     "p": 58,
     "q": "Thùng có 5 bóng đỏ, 10 bóng xanh, 20 bóng vàng. Khả năng lấy được màu nào lớn nhất?",
     "a": [
      "Màu vàng, vì bóng vàng nhiều nhất."
     ]
    },
    {
     "n": "8.14",
     "p": 58,
     "q": "Hộp thẻ ghi 2; 3; 4; 5; 6; 7; 8, rút một thẻ. Tìm xác suất rút được thẻ: a) ghi số nhỏ hơn 10; b) ghi số 1; c) ghi số 8.",
     "a": [
      "a) 1.",
      "b) 0.",
      "c) $\\frac{1}{7}$."
     ]
    },
    {
     "n": "8.15",
     "p": 58,
     "q": "Tấm bìa tròn chia 8 phần bằng nhau ghi 1 đến 8, Việt quay. a) Tính xác suất mũi tên chỉ số lẻ; chỉ số 6. b) Ô 1–2 được 100 điểm, 3–4 được 200, 5–6 được 300, 7–8 được 400. Bốn biến cố A, B, C, D (được 100, 200, 300, 400 điểm) có đồng khả năng không? Tính xác suất.",
     "a": [
      "a) Số lẻ: $\\frac{4}{8} = \\frac{1}{2}$; số 6: $\\frac{1}{8}$.",
      "b) Có, mỗi biến cố ứng với 2 trong 8 phần bằng nhau.",
      "Mỗi biến cố có xác suất $\\frac{1}{4}$."
     ],
     "f": {
      "spin": {
       "t": "Tấm bìa quay",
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
