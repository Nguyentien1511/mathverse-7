/* Chương V. Thu thập và biểu diễn dữ liệu – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Chương V. Thu thập và biểu diễn dữ liệu",
 "tap": 1,
 "sections": [
  {
   "id": "c5-b17",
   "title": "Bài 17. Thu thập và phân loại dữ liệu",
   "goals": [
    "Thu thập dữ liệu bằng phỏng vấn, phiếu hỏi, quan sát hoặc từ nguồn có sẵn.",
    "Phân loại dữ liệu là số và không là số.",
    "Nhận biết tính đại diện của dữ liệu."
   ],
   "know": [
    "Dữ liệu là số gọi là số liệu, ví dụ số giờ xem ti vi. Số dùng làm tên, kí hiệu (số xe buýt, số áo) không phải số liệu.",
    "Dữ liệu không là số có loại sắp xếp được theo thứ tự (mức độ đồng ý, xếp loại), có loại không (môn thể thao yêu thích).",
    "Muốn kết luận cho cả tập thể, dữ liệu phải có tính đại diện: chọn ngẫu nhiên, đủ các nhóm đối tượng.",
    "Mẫu quá nhỏ hoặc chỉ lấy một nhóm (chỉ nam, chỉ câu lạc bộ) thì không đại diện."
   ],
   "steps": [
    [
     "“Bạn thích môn học nào?” cho dữ liệu loại gì?",
     "Dữ liệu không là số, không sắp thứ tự được."
    ],
    [
     "“Mức độ hài lòng: rất hài lòng, hài lòng, không hài lòng” thì sao?",
     "Không là số nhưng sắp thứ tự được."
    ],
    [
     "Muốn biết thời gian đọc sách của cả trường, có nên chỉ hỏi các bạn ở thư viện?",
     "Không, vì các bạn đó thường đọc nhiều hơn, mẫu không đại diện."
    ]
   ],
   "example": [
    "Để biết món ăn trưa yêu thích của 400 học sinh, An hỏi 10 bạn trong tổ. Dữ liệu có đại diện không?",
    "Mẫu chỉ 10 bạn cùng một tổ, quá nhỏ và không ngẫu nhiên.",
    "Nên chọn ngẫu nhiên vài bạn ở mỗi lớp."
   ],
   "mistakes": [
    "Coi mọi dãy có chữ số là số liệu.",
    "Kết luận cho “đa số học sinh” khi chỉ hỏi một nhóm riêng.",
    "Câu hỏi khảo sát gợi ý sẵn câu trả lời."
   ],
   "check": [
    [
     "Số điện thoại của các bạn có là số liệu không?",
     "Không, đó là dãy kí hiệu."
    ],
    [
     "Cách lấy mẫu nào đại diện hơn: chọn ngẫu nhiên hay tự nguyện?",
     "Chọn ngẫu nhiên."
    ]
   ],
   "inner": [
    {
     "n": "HĐ1",
     "p": 89,
     "q": "Phỏng vấn các bạn trong tổ: (1) mỗi ngày xem ti vi bao nhiêu giờ; (2) xem chương trình gì; (3) có thấy chương trình hiện nay hấp dẫn không (Rất đồng ý, Đồng ý, Không đồng ý, Rất không đồng ý).",
     "a": [
      "Ghi câu trả lời của từng bạn thành ba dãy dữ liệu, chẳng hạn giờ xem: 1; 2; 1,5; …; chương trình: thể thao, hoạt hình, …; ý kiến: Đồng ý, Rất đồng ý, …",
      "Kết quả tuỳ số liệu thật em thu được."
     ]
    },
    {
     "n": "HĐ2",
     "p": 89,
     "q": "Lập bảng thống kê cho ba dãy dữ liệu thu được.",
     "a": [
      "Với mỗi câu hỏi, lập bảng hai dòng: các giá trị (hoặc ý kiến) và số bạn chọn.",
      "Ví dụ: Rất đồng ý 2; Đồng ý 4; Không đồng ý 1; Rất không đồng ý 0."
     ]
    },
    {
     "n": "HĐ3",
     "p": 89,
     "q": "Trong ba dãy dữ liệu, dãy nào là số liệu, dãy nào không? Dãy nào sắp xếp được theo thứ tự?",
     "a": [
      "Dãy số giờ xem ti vi là số liệu.",
      "Dãy tên chương trình và dãy ý kiến không là số liệu.",
      "Sắp xếp được: dãy số giờ và dãy ý kiến (theo mức độ đồng ý)."
     ]
    },
    {
     "n": "Câu hỏi",
     "p": 89,
     "q": "Lấy ví dụ dữ liệu không là số nhưng sắp xếp được theo thứ tự.",
     "a": [
      "Ví dụ đánh giá phần mềm học trực tuyến từ 1 sao đến 5 sao; xếp loại học lực Tốt, Khá, Đạt."
     ]
    },
    {
     "n": "Luyện tập 1",
     "p": 90,
     "q": "a) Đặt câu hỏi phỏng vấn về (1) vật nuôi yêu thích, (2) số giờ hoạt động thể thao mỗi ngày. b) Cho biết mỗi dãy dữ liệu thuộc loại nào.",
     "a": [
      "a) (1) “Bạn thích vật nuôi nào nhất?” (2) “Mỗi ngày bạn dành mấy giờ cho thể thao?”",
      "b) (1) Không là số, không sắp thứ tự được. (2) Số liệu."
     ]
    },
    {
     "n": "Tranh luận",
     "p": 90,
     "q": "Các tuyến buýt An đã đi: 01; 02; 12; 15. Tròn bảo đây là dãy số liệu, Vuông bảo không. Em ủng hộ ai?",
     "a": [
      "Ủng hộ Vuông: các số chỉ dùng để gọi tên tuyến (như “01”), không đo, không đếm nên không phải số liệu."
     ]
    },
    {
     "n": "HĐ4",
     "p": 90,
     "q": "Muốn biết mức độ lên thư viện của học sinh toàn trường, Tròn phát phiếu cho các bạn đang ở thư viện; Vuông phát phiếu cho các bạn được chọn ngẫu nhiên trong trường. Cách nào đại diện hơn?",
     "a": [
      "Cách của Vuông đại diện hơn: chọn ngẫu nhiên trong toàn trường.",
      "Cách của Tròn chỉ hỏi các bạn hay đến thư viện nên kết quả bị lệch."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 91,
     "q": "Để đánh giá độ phù hợp của đề thi thử Toán, nhà trường cho các bạn câu lạc bộ Toán làm bài rồi xem kết quả. Cách này có đại diện không?",
     "a": [
      "Không. Các bạn câu lạc bộ Toán thường học tốt hơn mức chung nên không đại diện cho toàn trường."
     ]
    },
    {
     "n": "Tranh luận",
     "p": 92,
     "q": "Khảo sát thời gian dùng Internet cuối tuần của học sinh trong trường: Vuông chọn ngẫu nhiên một số bạn và gửi phiếu cho bố mẹ các bạn đó; Tròn gửi phiếu cho câu lạc bộ Tin học. Cách nào hợp lí hơn?",
     "a": [
      "Cách của Vuông hợp lí hơn: mẫu chọn ngẫu nhiên, có tính đại diện.",
      "Câu lạc bộ Tin học dùng máy tính nhiều nên không đại diện."
     ]
    }
   ],
   "ex": [
    {
     "n": "5.1",
     "p": 92,
     "q": "Cho biết loại dữ liệu thu được: a) “Đọc sách là thói quen tốt?” (Rất đồng ý, Đồng ý, Không đồng ý, Rất không đồng ý); b) “Ca sĩ Việt Nam bạn thích nhất?”",
     "a": [
      "a) Không là số, sắp xếp được theo mức độ.",
      "b) Không là số, không sắp thứ tự được."
     ]
    },
    {
     "n": "5.2",
     "p": 92,
     "q": "Vuông cho rằng “Đa phần học sinh trong trường thuận tay phải”. Đề xuất cách thu thập dữ liệu để kiểm tra.",
     "a": [
      "Chọn ngẫu nhiên một số học sinh ở tất cả các khối, lớp (đủ cả nam, nữ).",
      "Phỏng vấn hoặc quan sát tay thuận, đếm số bạn thuận tay phải rồi tính tỉ lệ."
     ]
    },
    {
     "n": "5.3",
     "p": 92,
     "q": "Kiểm tra nhận định “Học sinh nam thích chương trình thể thao hơn học sinh nữ”. Lập bảng hỏi và thu thập dữ liệu.",
     "a": [
      "Bảng hỏi: giới tính; “Mức độ yêu thích chương trình thể thao: rất thích, thích, không thích”.",
      "Hỏi số nam, nữ như nhau, chọn ngẫu nhiên ở nhiều lớp.",
      "So sánh tỉ lệ chọn “rất thích, thích” giữa nam và nữ rồi kết luận theo số liệu thu được."
     ]
    },
    {
     "n": "5.4",
     "p": 92,
     "q": "Dữ liệu có đại diện không? a) Khu dân cư 5000 hộ, đánh số 1–5000, ghi số ti vi của các hộ số 1, 11, …, 4991. b) Để đánh giá thể lực học sinh toàn trường, chỉ kiểm tra đội bóng rổ.",
     "a": [
      "a) Có: các hộ được chọn đều đặn từ toàn bộ danh sách (500 hộ).",
      "b) Không: đội bóng rổ thể lực tốt hơn mức chung."
     ]
    },
    {
     "n": "5.5",
     "p": 92,
     "q": "Bình phỏng vấn 50 bạn nam thấy 30 bạn thích bóng đá, kết luận “Đa phần học sinh thích bóng đá”. Có hợp lí không?",
     "a": [
      "Không. Mẫu chỉ có nam nên không đại diện cho học sinh cả nam và nữ."
     ]
    }
   ]
  },
  {
   "id": "c5-b18",
   "title": "Bài 18. Biểu đồ hình quạt tròn",
   "goals": [
    "Đọc và mô tả biểu đồ hình quạt tròn.",
    "Biểu diễn dữ liệu vào biểu đồ quạt cho trước.",
    "Phân tích số liệu để trả lời câu hỏi thực tế."
   ],
   "know": [
    "Biểu đồ quạt tròn dùng để so sánh các phần trong toàn bộ. Cả hình tròn ứng với 100%.",
    "Gồm: tiêu đề, hình tròn chia thành các hình quạt có ghi tỉ lệ, chú giải màu.",
    "Nửa hình tròn ứng với 50%, một phần tư ứng với 25%.",
    "Số lượng của một phần = tỉ lệ phần trăm × tổng số."
   ],
   "steps": [
    [
     "Hình quạt 25% chiếm bao nhiêu hình tròn?",
     "Một phần tư."
    ],
    [
     "Lớp 40 bạn, 30% đi xe đạp. Mấy bạn?",
     "$30\\% \\cdot  40 = 12$ bạn."
    ],
    [
     "Biết 8 bạn ứng với 20%, cả lớp có mấy bạn?",
     "$8 : 20\\% = 40$ bạn."
    ]
   ],
   "example": [
    "Khảo sát 200 bạn: 45% thích đọc sách hoặc nghe nhạc. Có bao nhiêu bạn?",
    "Lấy tỉ lệ nhân tổng số.",
    "$45\\% \\cdot  200 = 90$ bạn."
   ],
   "mistakes": [
    "Tổng các tỉ lệ không bằng 100% mà vẫn vẽ.",
    "Đọc tỉ lệ phần trăm như số lượng.",
    "Dùng biểu đồ quạt cho dữ liệu thay đổi theo thời gian."
   ],
   "check": [
    [
     "Tỉ lệ 12,5% ứng với góc ở tâm bao nhiêu độ?",
     "$45^\\circ$."
    ],
    [
     "Biểu đồ quạt dùng khi nào?",
     "Khi so sánh các phần trong một tổng thể."
    ]
   ],
   "inner": [
    {
     "n": "Câu hỏi",
     "p": 94,
     "q": "Từ biểu đồ Hình 5.4, lập bảng tỉ lệ các nguyên nhân gây tai nạn thương tích ở trẻ em.",
     "a": [
      "Đuối nước 48%; tai nạn giao thông 28%; ngã 2%; ngộ độc 2%; thương tích khác 20%."
     ],
     "f": {
      "pie": {
       "t": "Nguyên nhân tai nạn thương tích ở trẻ em",
       "d": [
        [
         "Đuối nước",
         48
        ],
        [
         "Tai nạn giao thông",
         28
        ],
        [
         "Ngã",
         2
        ],
        [
         "Ngộ độc",
         2
        ],
        [
         "Thương tích khác",
         20
        ]
       ]
      }
     }
    },
    {
     "n": "HĐ1",
     "p": 94,
     "q": "Biểu đồ Hình 5.6 về tỉ lệ huy chương. a) Hai loại nào có cùng tỉ lệ? b) Tỉ lệ không có huy chương là bao nhiêu, phần quạt đó thế nào?",
     "a": [
      "a) Huy chương bạc và đồng cùng 20%.",
      "b) 50%, ứng với nửa hình tròn."
     ],
     "f": {
      "pie": {
       "t": "Tỉ lệ trao huy chương",
       "d": [
        [
         "Vàng",
         10
        ],
        [
         "Bạc",
         20
        ],
        [
         "Đồng",
         20
        ],
        [
         "Không có",
         50
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 1",
     "p": 94,
     "q": "Biểu đồ Hình 5.7 về các loại kem bán trong một ngày. a) Chỉ ra các thành phần. b) Có mấy hình quạt, biểu diễn gì? c) Lập bảng thống kê.",
     "a": [
      "a) Tiêu đề, hình tròn chia quạt ghi tỉ lệ, chú giải.",
      "b) 4 hình quạt: đậu xanh, ốc quế, sô cô la, sữa dừa.",
      "c) Đậu xanh 16,7%; ốc quế 25%; sô cô la 33,3%; sữa dừa 25%."
     ],
     "f": {
      "pie": {
       "t": "Các loại kem bán được",
       "d": [
        [
         "Đậu xanh",
         16.7
        ],
        [
         "Ốc quế",
         25
        ],
        [
         "Sô cô la",
         33.3
        ],
        [
         "Sữa dừa",
         25
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 2",
     "p": 95,
     "q": "Dự đoán đội vô địch bóng đá khối 7: 7A 15%, 7B 30%, 7C 20%, 7D 35%. Vẽ vào hình tròn đã chia sẵn các phần 5%.",
     "a": [
      "Đổi ra số phần 5%: 7A 3 phần, 7B 6 phần, 7C 4 phần, 7D 7 phần (tổng 20 phần).",
      "Tô mỗi lớp một màu, ghi tỉ lệ và chú giải."
     ],
     "f": {
      "pie": {
       "t": "Dự đoán đội vô địch",
       "d": [
        [
         "7A",
         15
        ],
        [
         "7B",
         30
        ],
        [
         "7C",
         20
        ],
        [
         "7D",
         35
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 3",
     "p": 96,
     "q": "Tỉ lệ cỡ áo đồng phục lớp 7A: S 15%, M 50%, L 30%, XL 5%. Hoàn thiện biểu đồ.",
     "a": [
      "Hình quạt lớn nhất (nửa hình tròn) là cỡ M, tiếp theo L 30%, S 15%, XL 5%."
     ],
     "f": {
      "pie": {
       "t": "Tỉ lệ cỡ áo lớp 7A",
       "d": [
        [
         "S",
         15
        ],
        [
         "M",
         50
        ],
        [
         "L",
         30
        ],
        [
         "XL",
         5
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 4",
     "p": 97,
     "q": "Biểu đồ Hình 5.15 về sản lượng điện Việt Nam 2019. a) Ba nguồn chủ yếu? b) Tổng sản lượng $240{,}1 \\cdot  10^9$ kWh, lượng điện nhập khẩu là bao nhiêu?",
     "a": [
      "a) Điện than 41,6%; thuỷ điện 37,7%; điện khí 18,8%.",
      "b) $1{,}4\\% \\cdot  240{,}1 \\cdot  10^9 = 3{,}3614 \\cdot  10^9$ (kWh)."
     ],
     "f": {
      "pie": {
       "t": "Sản lượng điện theo nguồn, 2019",
       "d": [
        [
         "Thuỷ điện",
         37.7
        ],
        [
         "Điện than",
         41.6
        ],
        [
         "Điện khí",
         18.8
        ],
        [
         "Điện tái tạo",
         0.5
        ],
        [
         "Điện nhập khẩu",
         1.4
        ]
       ]
      }
     }
    },
    {
     "n": "Luyện tập 5",
     "p": 98,
     "q": "Biểu đồ Hình 5.16: trong 200 học sinh khối 7, khoảng bao nhiêu bạn thích đọc sách hoặc nghe nhạc lúc rảnh?",
     "a": [
      "Đọc sách 25% và nghe nhạc 20%, tổng 45%.",
      "$45\\% \\cdot  200 = 90$ bạn."
     ],
     "f": {
      "pie": {
       "t": "Bạn làm gì lúc rảnh?",
       "d": [
        [
         "Nghe nhạc",
         20
        ],
        [
         "Xem ti vi",
         10
        ],
        [
         "Chơi thể thao",
         30
        ],
        [
         "Đọc sách",
         25
        ],
        [
         "Khác",
         15
        ]
       ]
      }
     }
    },
    {
     "n": "Tranh luận",
     "p": 98,
     "q": "Hình 5.17: tật khúc xạ ở học sinh một số tỉnh, cận thị 32,8%. Tròn bảo trường 1000 học sinh chắc chắn có 328 bạn cận. Vuông bảo chỉ là ước lượng. Em đồng ý ai?",
     "a": [
      "Đồng ý với Vuông: số liệu lấy từ một số tỉnh, mỗi trường có thể khác nên 328 chỉ là con số ước lượng."
     ],
     "f": {
      "pie": {
       "t": "Thực trạng tật khúc xạ",
       "d": [
        [
         "Bình thường",
         66.4
        ],
        [
         "Cận thị",
         32.8
        ],
        [
         "Viễn/loạn thị",
         0.8
        ]
       ]
      }
     }
    }
   ],
   "ex": [
    {
     "n": "5.6",
     "p": 99,
     "q": "Biểu đồ dân số các châu lục (1-7-2020): a) nêu các thành phần; b) mấy hình quạt, biểu diễn gì; c) châu nào đông nhất, ít nhất; d) tổng 7773 triệu người, tính số dân mỗi châu.",
     "a": [
      "a) Tiêu đề, 5 hình quạt ghi tỉ lệ, chú giải.",
      "b) 5 hình quạt cho 5 châu lục.",
      "c) Đông nhất: châu Á; ít nhất: châu Úc.",
      "d) Á ≈ 4626,5; Phi ≈ 1337,7; Âu ≈ 747,0; Mỹ ≈ 1019,0; Úc ≈ 42,8 (triệu người)."
     ],
     "f": {
      "pie": {
       "t": "Tỉ lệ dân số các châu lục",
       "d": [
        [
         "Châu Á",
         59.52
        ],
        [
         "Châu Phi",
         17.21
        ],
        [
         "Châu Âu",
         9.61
        ],
        [
         "Châu Mỹ",
         13.11
        ],
        [
         "Châu Úc",
         0.55
        ]
       ]
      }
     }
    },
    {
     "n": "5.7",
     "p": 99,
     "q": "Thú nuôi được yêu thích trong lớp: chó 10, mèo 20, chim 7, cá 3 bạn. Hoàn thiện biểu đồ quạt.",
     "a": [
      "Tổng 40 bạn. Chó 25%, mèo 50%, chim 17,5%, cá 7,5%.",
      "Phần nửa hình tròn là mèo, phần một phần tư là chó, phần lớn hơn trong hai phần còn lại là chim, nhỏ nhất là cá."
     ],
     "f": {
      "pie": {
       "t": "Loài vật nuôi được yêu thích",
       "d": [
        [
         "Chó",
         25
        ],
        [
         "Mèo",
         50
        ],
        [
         "Cá",
         7.5
        ],
        [
         "Chim",
         17.5
        ]
       ]
      }
     }
    },
    {
     "n": "5.8",
     "p": 99,
     "q": "Đội hiến máu 200 người: nhóm A 20%, B 30%, AB 10%, O 40%. a) Mấy người nhóm A, nhóm B? b) Mấy người nhóm A hoặc O?",
     "a": [
      "a) A: 40 người; B: 60 người.",
      "b) $40 + 80 = 120$ người."
     ],
     "f": {
      "pie": {
       "t": "Tỉ lệ nhóm máu",
       "d": [
        [
         "A",
         20
        ],
        [
         "B",
         30
        ],
        [
         "AB",
         10
        ],
        [
         "O",
         40
        ]
       ]
      }
     }
    },
    {
     "n": "5.9",
     "p": 99,
     "q": "Kết quả phổ cập bơi: bơi thành thạo 50%, biết bơi chưa thành thạo 35%, chưa biết bơi 15%. Ước lượng trong 800 học sinh có bao nhiêu em bơi thành thạo, chưa biết bơi.",
     "a": [
      "Thành thạo: $50\\% \\cdot  800 = 400$ em.",
      "Chưa biết bơi: $15\\% \\cdot  800 = 120$ em."
     ],
     "f": {
      "pie": {
       "t": "Kết quả phổ cập bơi",
       "d": [
        [
         "Bơi thành thạo",
         50
        ],
        [
         "Chưa thành thạo",
         35
        ],
        [
         "Chưa biết bơi",
         15
        ]
       ]
      }
     }
    }
   ]
  },
  {
   "id": "c5-b19",
   "title": "Bài 19. Biểu đồ đoạn thẳng",
   "goals": [
    "Đọc và mô tả biểu đồ đoạn thẳng.",
    "Vẽ biểu đồ đoạn thẳng từ bảng số liệu.",
    "Nhận xét xu hướng tăng, giảm của số liệu theo thời gian."
   ],
   "know": [
    "Biểu đồ đoạn thẳng biểu diễn sự thay đổi của số liệu theo thời gian.",
    "Gồm: tiêu đề, trục ngang (thời gian), trục đứng (số liệu, có đơn vị), các điểm và đoạn thẳng nối chúng.",
    "Đường đi lên: tăng; đi xuống: giảm; đoạn càng dốc thì thay đổi càng nhanh.",
    "Cách vẽ: chia hai trục đều nhau, đánh dấu các điểm, nối lần lượt, ghi số liệu và tiêu đề."
   ],
   "steps": [
    [
     "Trục ngang của biểu đồ đoạn thẳng thường là gì?",
     "Thời gian."
    ],
    [
     "Đoạn nối hai điểm đi xuống cho biết điều gì?",
     "Số liệu giảm trong khoảng thời gian đó."
    ],
    [
     "Vì sao chọn gốc trục đứng khác 0 có thể làm biểu đồ “dốc” hơn?",
     "Vì khoảng chia được phóng to; khi so sánh phải để ý thang chia."
    ]
   ],
   "example": [
    "Thứ hạng bóng đá nam Việt Nam 2016–2020: 134, 112, 100, 94, 93. Nhận xét.",
    "Số thứ hạng giảm dần.",
    "Thứ hạng nhỏ hơn là vị trí tốt hơn, nên đội tuyển tiến bộ qua các năm."
   ],
   "mistakes": [
    "Vẽ trục đứng chia không đều.",
    "Quên ghi đơn vị, tiêu đề.",
    "Dùng biểu đồ đoạn thẳng cho dữ liệu không theo thời gian."
   ],
   "check": [
    [
     "Biểu đồ đoạn thẳng dùng để làm gì?",
     "Theo dõi sự thay đổi theo thời gian."
    ],
    [
     "Số dân 54,7 → 96,2 triệu là tăng hay giảm?",
     "Tăng."
    ]
   ],
   "inner": [
    {
     "n": "Luyện tập 1",
     "p": 101,
     "q": "Biểu đồ Hình 5.23: thứ hạng FIFA của bóng đá nam Việt Nam 2016–2020. a) Tên biểu đồ, trục, đơn vị; b) mỗi điểm cho biết gì?",
     "a": [
      "a) “Thứ hạng của bóng đá nam Việt Nam”; trục ngang: năm; trục đứng: thứ hạng.",
      "b) Mỗi điểm cho biết thứ hạng của đội tuyển trong một năm: 134, 112, 100, 94, 93."
     ],
     "f": {
      "line": {
       "t": "Thứ hạng bóng đá nam Việt Nam",
       "x": [
        "2016",
        "2017",
        "2018",
        "2019",
        "2020"
       ],
       "s": [
        [
         "Thứ hạng",
         [
          134,
          112,
          100,
          94,
          93
         ]
        ]
       ],
       "u": "",
       "lo": 80,
       "hi": 140
      }
     }
    },
    {
     "n": "HĐ1",
     "p": 101,
     "q": "Từ biểu đồ Hình 5.21, lập bảng số dân Việt Nam các năm 1979–2019.",
     "a": [
      "1979: 54,7; 1989: 64,4; 1999: 76,3; 2009: 85,8; 2019: 96,2 (triệu người)."
     ],
     "f": {
      "line": {
       "t": "Dân số Việt Nam qua các lần tổng điều tra",
       "x": [
        "1979",
        "1989",
        "1999",
        "2009",
        "2019"
       ],
       "s": [
        [
         "Số dân (triệu người)",
         [
          54.7,
          64.4,
          76.3,
          85.8,
          96.2
         ]
        ]
       ],
       "u": "triệu người",
       "lo": 0,
       "hi": 100
      }
     }
    },
    {
     "n": "HĐ2",
     "p": 101,
     "q": "Số dân Việt Nam tăng hay giảm từ 1979 đến 2019?",
     "a": [
      "Tăng đều qua các năm."
     ]
    },
    {
     "n": "Luyện tập 2",
     "p": 102,
     "q": "Hình 5.25: khách quốc tế đến Việt Nam. a) Năm 2018 có bao nhiêu lượt? b) 2015–2019 tăng hay giảm? c) Vì sao năm 2020 giảm mạnh?",
     "a": [
      "a) 15,5 triệu lượt.",
      "b) Tăng.",
      "c) Do dịch COVID-19, đi lại và du lịch bị hạn chế."
     ],
     "f": {
      "line": {
       "t": "Số lượt khách quốc tế đến Việt Nam",
       "x": [
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
        "2020"
       ],
       "s": [
        [
         "Khách (triệu lượt)",
         [
          8,
          10,
          12.9,
          15.5,
          18,
          4
         ]
        ]
       ],
       "u": "triệu lượt",
       "lo": 0,
       "hi": 20
      }
     }
    },
    {
     "n": "Luyện tập 3",
     "p": 103,
     "q": "Hình 5.27: tỉ lệ học sinh biết bơi của tỉnh A và tỉnh B 2016–2020. Nhận xét, tỉnh nào tăng nhanh hơn?",
     "a": [
      "Cả hai tỉnh đều tăng.",
      "Tỉnh A tăng nhanh hơn (37% → 90%, còn tỉnh B 25% → 45%)."
     ],
     "f": {
      "line": {
       "t": "Tỉ lệ học sinh biết bơi",
       "x": [
        "2016",
        "2017",
        "2018",
        "2019",
        "2020"
       ],
       "s": [
        [
         "Tỉnh A",
         [
          37,
          46,
          60,
          75,
          90
         ]
        ],
        [
         "Tỉnh B",
         [
          25,
          32,
          35,
          40,
          45
         ]
        ]
       ],
       "u": "%",
       "lo": 0,
       "hi": 100
      }
     }
    },
    {
     "n": "Thực hành",
     "p": 103,
     "q": "Vẽ biểu đồ đoạn thẳng cho chiều cao cây đậu: ngày 1–5 là 0,5; 0,75; 1; 1,4; 2,5 cm.",
     "a": [
      "Vẽ trục ngang (ngày), trục đứng (cm) chia mỗi vạch 0,5, lớn nhất 3.",
      "Đánh dấu năm điểm, nối lần lượt, ghi số liệu và tên biểu đồ."
     ],
     "f": {
      "line": {
       "t": "Chiều cao của cây đậu",
       "x": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "s": [
        [
         "Chiều cao (cm)",
         [
          0.5,
          0.75,
          1,
          1.4,
          2.5
         ]
        ]
       ],
       "u": "cm",
       "lo": 0,
       "hi": 3
      }
     }
    },
    {
     "n": "Luyện tập 4",
     "p": 104,
     "q": "Thành tích chạy 1500 m qua tuần 1–7: 8; 8; 8; 7; 6,5; 6,5; 6 (phút). Vẽ biểu đồ đoạn thẳng.",
     "a": [
      "Trục ngang: tuần 1–7; trục đứng: phút.",
      "Thời gian chạy giảm dần, tức thành tích tốt lên."
     ],
     "f": {
      "line": {
       "t": "Thành tích chạy 1500 m",
       "x": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7"
       ],
       "s": [
        [
         "Phút",
         [
          8,
          8,
          8,
          7,
          6.5,
          6.5,
          6
         ]
        ]
       ],
       "u": "phút",
       "lo": 0,
       "hi": 9
      }
     }
    },
    {
     "n": "Thử thách nhỏ",
     "p": 104,
     "q": "Hai biểu đồ C và D cùng biểu diễn tuổi thọ trung bình người Việt; D có trục đứng bắt đầu gần 65. Nên dùng biểu đồ nào để thấy rõ tuổi thọ tăng?",
     "a": [
      "Biểu đồ D: trục đứng chia từ gần giá trị nhỏ nhất nên đường dốc hơn, dễ thấy sự tăng."
     ]
    }
   ],
   "ex": [
    {
     "n": "5.10",
     "p": 105,
     "q": "Kỉ lục thế giới chạy 100 m: 1912: 10,6; 1930: 10,3; 1960: 10; 1991: 9,86; 2005: 9,77; 2009: 9,58 (giây). a) Kỉ lục đạt năm 1991? b) Từ 1912 đến 2009 kỉ lục giảm bao nhiêu giây?",
     "a": [
      "a) 9,86 giây.",
      "b) $10{,}6 - 9{,}58 = 1{,}02$ (giây)."
     ],
     "f": {
      "line": {
       "t": "Kỉ lục thế giới chạy 100 m",
       "x": [
        "1912",
        "1930",
        "1960",
        "1991",
        "2005",
        "2009"
       ],
       "s": [
        [
         "Giây",
         [
          10.6,
          10.3,
          10,
          9.86,
          9.77,
          9.58
         ]
        ]
       ],
       "u": "s",
       "lo": 9,
       "hi": 11
      }
     }
    },
    {
     "n": "5.11",
     "p": 105,
     "q": "Biểu đồ dân số châu Phi, châu Mỹ, châu Âu 1950–1980. a) Xu hướng mỗi châu; b) châu nào đông nhất, ít nhất; c) châu nào tăng chậm nhất?",
     "a": [
      "a) Cả ba châu đều tăng.",
      "b) Đông nhất: châu Âu; ít nhất: châu Phi (trong suốt 1950–1980).",
      "c) Châu Âu tăng chậm nhất (đường ít dốc nhất)."
     ],
     "f": {
      "line": {
       "t": "Dân số ba châu lục (khoảng)",
       "x": [
        "1950",
        "1955",
        "1960",
        "1965",
        "1970",
        "1975",
        "1980"
       ],
       "s": [
        [
         "Châu Phi",
         [
          228,
          253,
          284,
          322,
          366,
          416,
          480
         ]
        ],
        [
         "Châu Mỹ",
         [
          332,
          372,
          416,
          464,
          513,
          562,
          613
         ]
        ],
        [
         "Châu Âu",
         [
          549,
          577,
          606,
          636,
          657,
          677,
          694
         ]
        ]
       ],
       "u": "triệu người",
       "lo": 0,
       "hi": 800
      }
     }
    },
    {
     "n": "5.12",
     "p": 105,
     "q": "Nhiệt độ Hà Nội một ngày thu: 8 h: 23; 10 h: 25; 12 h: 34; 14 h: 32; 16 h: 26; 18 h: 22; 20 h: 18 (°C). Vẽ biểu đồ đoạn thẳng.",
     "a": [
      "Trục ngang: thời điểm; trục đứng: °C. Đánh dấu rồi nối 7 điểm như hình."
     ],
     "f": {
      "line": {
       "t": "Nhiệt độ Hà Nội trong ngày",
       "x": [
        "8",
        "10",
        "12",
        "14",
        "16",
        "18",
        "20"
       ],
       "s": [
        [
         "°C",
         [
          23,
          25,
          34,
          32,
          26,
          22,
          18
         ]
        ]
       ],
       "u": "°C",
       "lo": 0,
       "hi": 40
      }
     }
    },
    {
     "n": "5.13",
     "p": 105,
     "q": "Số trận thắng của một đội bóng 2013–2020: 36; 42; 15; 23; 25; 35; 32; 20. a) Vẽ biểu đồ đoạn thẳng; b) xu hướng tăng hay giảm?",
     "a": [
      "a) Như hình.",
      "b) Lên xuống thất thường, không có xu hướng tăng hay giảm rõ rệt."
     ],
     "f": {
      "line": {
       "t": "Số trận thắng",
       "x": [
        "2013",
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
        "2020"
       ],
       "s": [
        [
         "Trận",
         [
          36,
          42,
          15,
          23,
          25,
          35,
          32,
          20
         ]
        ]
       ],
       "u": "trận",
       "lo": 0,
       "hi": 50
      }
     }
    }
   ]
  },
  {
   "id": "c5-lt1",
   "title": "Luyện tập chung (sau bài 19)",
   "ex": [
    {
     "n": "5.14",
     "p": 107,
     "q": "Nêu cách thu thập dữ liệu và loại dữ liệu: a) mức độ thường xuyên tập thể dục buổi sáng của các bạn trong lớp; b) phương tiện các bạn dùng để đến trường.",
     "a": [
      "a) Phỏng vấn hoặc phiếu hỏi; không là số, sắp thứ tự được.",
      "b) Phỏng vấn hoặc quan sát; không là số, không sắp thứ tự được."
     ]
    },
    {
     "n": "5.15",
     "p": 107,
     "q": "Có đại diện không? a) Đo sức bật cao khối 7 bằng các bạn câu lạc bộ bóng rổ; b) phát phiếu cho học sinh khối 7 được chọn ngẫu nhiên.",
     "a": [
      "a) Không, các bạn chơi bóng rổ bật cao hơn mức chung.",
      "b) Có, vì chọn ngẫu nhiên."
     ]
    },
    {
     "n": "5.16",
     "p": 107,
     "q": "Báo cáo thể trạng THCS của tỉnh: béo phì 15%, bình thường 75%, còi xương 10%. Trường 1500 học sinh có khoảng bao nhiêu em béo phì?",
     "a": [
      "$15\\% \\cdot  1500 = 225$ (học sinh)."
     ],
     "f": {
      "pie": {
       "t": "Thể trạng học sinh THCS",
       "d": [
        [
         "Béo phì",
         15
        ],
        [
         "Bình thường",
         75
        ],
        [
         "Còi xương",
         10
        ]
       ]
      }
     }
    },
    {
     "n": "5.17",
     "p": 107,
     "q": "Nhiệt độ trung bình Hà Nội 2014–2019: 24,6; 25,3; 25,2; 25,1; 25,1; 25,9 (°C). Vẽ biểu đồ đoạn thẳng.",
     "a": [
      "Đánh dấu 6 điểm và nối lần lượt như hình."
     ],
     "f": {
      "line": {
       "t": "Nhiệt độ trung bình Hà Nội",
       "x": [
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019"
       ],
       "s": [
        [
         "°C",
         [
          24.6,
          25.3,
          25.2,
          25.1,
          25.1,
          25.9
         ]
        ]
       ],
       "u": "°C",
       "lo": 24,
       "hi": 26.5
      }
     }
    }
   ]
  },
  {
   "id": "c5-tn",
   "title": "Hoạt động trải nghiệm: GeoGebra và dân số Việt Nam",
   "ex": [
    {
     "n": "GeoGebra 1",
     "p": 110,
     "q": "Vẽ hai đường thẳng song song. Sau khi vẽ, chỉ có đúng một đường thẳng g đi qua điểm đã cho: điều này liên hệ với khẳng định nào?",
     "a": [
      "Vẽ đường thẳng AB, lấy điểm C ngoài AB, dùng công cụ “Đường song song” qua C.",
      "Chỉ có một đường g: đó là tiên đề Euclid."
     ]
    },
    {
     "n": "GeoGebra 2",
     "p": 111,
     "q": "Vẽ tia phân giác của góc BAC.",
     "a": [
      "Vẽ ba điểm B, A, C, dùng công cụ “Đường phân giác” chọn lần lượt B, A, C; giữ lại nửa đường thẳng xuất phát từ A."
     ]
    },
    {
     "n": "GeoGebra 3",
     "p": 112,
     "q": "Vẽ đường trung trực của đoạn thẳng AB.",
     "a": [
      "Vẽ đoạn AB, lấy trung điểm C, vẽ đường thẳng qua C vuông góc với AB (hoặc dùng công cụ “Đường trung trực”)."
     ]
    },
    {
     "n": "GeoGebra 4",
     "p": 113,
     "q": "Vẽ tam giác ABC có AB = 4 cm, BC = 5 cm, CA = 6 cm. Nếu AB cố định, vẽ được mấy tam giác?",
     "a": [
      "Vẽ AB = 4; vẽ đường tròn tâm A bán kính 6 và tâm B bán kính 5; C là giao điểm.",
      "Có hai giao điểm ở hai phía của AB nên vẽ được hai tam giác (bằng nhau)."
     ]
    },
    {
     "n": "GeoGebra 5",
     "p": 114,
     "q": "Vẽ tam giác ABC có AB = 6 cm, AC = 5 cm, góc BAC = 60°. Tam giác có phải tam giác nhọn không?",
     "a": [
      "Vẽ AB = 6, dựng góc 60° tại A, trên cạnh mới lấy C với AC = 5.",
      "Dùng công cụ “Góc” đo: ba góc đều nhỏ hơn 90° nên tam giác nhọn."
     ]
    },
    {
     "n": "GeoGebra 6",
     "p": 114,
     "q": "Vẽ tam giác ABC có AB = 6 cm, góc BAC = 50°, góc ABC = 60°; và tam giác vuông tại A có AB = 4 cm, BC = 6 cm.",
     "a": [
      "Tam giác thứ nhất: vẽ hai tia tạo góc 50° tại A, 60° tại B; C là giao điểm.",
      "Tam giác thứ hai: vẽ đường vuông góc với AB tại A, đường tròn tâm B bán kính 6 cắt nó tại C; đo được AC ≈ 4,47 cm."
     ]
    },
    {
     "n": "Dân số 1",
     "p": 115,
     "q": "Thu thập số dân Việt Nam 2011–2020 và lập bảng; lập bảng cơ cấu dân số 2020 theo giới tính và nơi sinh sống.",
     "a": [
      "Bảng dưới là một bộ số liệu tham khảo (triệu người). Số liệu giữa các nguồn chênh nhau đôi chút, em ghi rõ nguồn mình dùng, chẳng hạn gso.gov.vn.",
      "Giới tính 2020: nữ 50,2%, nam 49,8%. Nơi sinh sống: thành thị 36,8%, nông thôn 63,2%."
     ],
     "f": {
      "tab": [
       [
        "Năm",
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
        "Triệu người",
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
     "n": "Dân số 2",
     "p": 115,
     "q": "Vẽ biểu đồ đoạn thẳng số dân 2011–2020 và biểu đồ quạt cơ cấu dân số 2020.",
     "a": [
      "Vẽ như các hình dưới."
     ],
     "f": [
      {
       "line": {
        "t": "Dân số Việt Nam 2011–2020",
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
          "Triệu người",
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
        "u": "triệu người",
        "lo": 80,
        "hi": 100
       }
      },
      {
       "pie": {
        "t": "Theo giới tính (2020)",
        "d": [
         [
          "Nữ",
          50.2
         ],
         [
          "Nam",
          49.8
         ]
        ]
       }
      },
      {
       "pie": {
        "t": "Theo nơi sinh sống (2020)",
        "d": [
         [
          "Thành thị",
          36.8
         ],
         [
          "Nông thôn",
          63.2
         ]
        ]
       }
      }
     ]
    },
    {
     "n": "Dân số 3",
     "p": 115,
     "q": "Nhận xét xu thế dân số 2011–2020, cơ cấu dân số 2020 và tính số dân thành thị, nông thôn năm 2020.",
     "a": [
      "Dân số tăng liên tục.",
      "Nữ nhiều hơn nam một chút; phần lớn dân sống ở nông thôn.",
      "Thành thị: $36{,}8\\% \\cdot  97{,}58 \\approx 35{,}91$ triệu; nông thôn $\\approx 61{,}67$ triệu."
     ]
    }
   ]
  },
  {
   "id": "c5-cc",
   "title": "Bài tập cuối chương V",
   "ex": [
    {
     "n": "5.18",
     "p": 108,
     "q": "Mơ ước nghề nghiệp khối 7 (nam: bác sĩ 33%, công an 27%, giáo viên 13%, kĩ sư 20%, khác 7%; nữ: 29%, 8%, 42%, 17%, 4%). a) Lập bảng. b) Nghề nào nữ chọn nhiều hơn nam? c) Trường có 130 nam, 120 nữ, dự đoán số bạn muốn làm giáo viên.",
     "a": [
      "a) Bảng như đề: hai dòng nam, nữ, năm cột nghề.",
      "b) Chỉ giáo viên (42% so với 13%).",
      "c) $13\\% \\cdot  130 + 42\\% \\cdot  120 \\approx 17 + 50 = 67$ bạn."
     ],
     "f": {
      "tab": [
       [
        "",
        "Bác sĩ",
        "Công an",
        "Giáo viên",
        "Kĩ sư",
        "Khác"
       ],
       [
        "Nam",
        "33%",
        "27%",
        "13%",
        "20%",
        "7%"
       ],
       [
        "Nữ",
        "29%",
        "8%",
        "42%",
        "17%",
        "4%"
       ]
      ]
     }
    },
    {
     "n": "5.19",
     "p": 108,
     "q": "Hai biểu đồ: GDP Việt Nam qua các năm (2019: 261 tỉ đô la) và đóng góp của ba khu vực năm 2019 (dịch vụ 45%, nông nghiệp 5%, công nghiệp và xây dựng 50%). a) Mỗi biểu đồ cho biết gì? b) Mỗi khu vực đóng góp bao nhiêu?",
     "a": [
      "a) Biểu đồ đoạn thẳng cho biết sự tăng GDP theo năm; biểu đồ quạt cho biết tỉ lệ đóng góp của các khu vực.",
      "b) Dịch vụ $117{,}45$; công nghiệp và xây dựng $130{,}5$; nông nghiệp $13{,}05$ (tỉ đô la)."
     ],
     "f": [
      {
       "line": {
        "t": "GDP Việt Nam",
        "x": [
         "2014",
         "2015",
         "2016",
         "2017",
         "2018",
         "2019"
        ],
        "s": [
         [
          "Tỉ đô la",
          [
           186.2,
           193.2,
           205.3,
           223.8,
           245.2,
           261
          ]
         ]
        ],
        "u": "tỉ USD",
        "lo": 150,
        "hi": 270
       }
      },
      {
       "pie": {
        "t": "Đóng góp vào GDP 2019",
        "d": [
         [
          "Dịch vụ",
          45
         ],
         [
          "Nông nghiệp",
          5
         ],
         [
          "Công nghiệp, xây dựng",
          50
         ]
        ]
       }
      }
     ]
    },
    {
     "n": "5.20",
     "p": 109,
     "q": "Dân số Trung Quốc và Ấn Độ đến 2050 (Hình 5.40). a) Năm 2020 nước nào đông hơn? b) Khoảng năm nào bằng nhau? c) Xu thế.",
     "a": [
      "a) Trung Quốc, khoảng 1,44 tỉ (Ấn Độ khoảng 1,38 tỉ).",
      "b) Khoảng giữa 2020 và 2030 (chừng 2027).",
      "c) Ấn Độ tiếp tục tăng; Trung Quốc tăng đến khoảng 2030 rồi giảm."
     ],
     "f": {
      "line": {
       "t": "Dân số Trung Quốc và Ấn Độ",
       "x": [
        "2000",
        "2010",
        "2020",
        "2030",
        "2040",
        "2050"
       ],
       "s": [
        [
         "Trung Quốc",
         [
          1.29,
          1.37,
          1.44,
          1.46,
          1.45,
          1.4
         ]
        ],
        [
         "Ấn Độ",
         [
          1.06,
          1.23,
          1.38,
          1.5,
          1.59,
          1.64
         ]
        ]
       ],
       "u": "tỉ người",
       "lo": 1,
       "hi": 1.7
      }
     }
    },
    {
     "n": "5.21",
     "p": 109,
     "q": "Chọn loại biểu đồ: a) tỉ lệ đóng góp vào GDP của các thành phần kinh tế; b) sự thay đổi giá gạo xuất khẩu từ 2010 đến nay.",
     "a": [
      "a) Biểu đồ hình quạt tròn.",
      "b) Biểu đồ đoạn thẳng."
     ]
    }
   ]
  }
 ]
});
