/* Hoạt động thực hành trải nghiệm – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Hoạt động thực hành trải nghiệm",
 "tap": 1,
 "sections": [
  {
   "id": "tn1-geogebra",
   "title": "Vẽ hình đơn giản với phần mềm GeoGebra",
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
    }
   ]
  },
  {
   "id": "tn1-danso",
   "title": "Dân số và cơ cấu dân số Việt Nam",
   "ex": [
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
  }
 ]
});
