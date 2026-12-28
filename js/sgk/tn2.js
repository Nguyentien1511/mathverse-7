/* Hoạt động thực hành trải nghiệm – Toán 7, Kết nối tri thức. Đề tóm tắt theo SGK; lời giải do trang biên soạn. */
BOOK.push({
 "name": "Hoạt động thực hành trải nghiệm",
 "tap": 2,
 "sections": [
  {
   "id": "tn2-tile",
   "title": "Đại lượng tỉ lệ trong đời sống",
   "ex": [
    {
     "n": "HĐ1",
     "p": 104,
     "q": "Tượng Nữ thần Tự do cao 151 ft 1 in (không kể bệ). Biết 1 ft $= 12$ in, 1 in $= 2{,}54$ cm. Tính chiều cao theo mét, làm tròn đến hàng đơn vị.",
     "a": [
      "151 ft 1 in $= 151 \\cdot  12 + 1 = 1813$ in.",
      "$1813 \\cdot  0{,}0254 \\approx 46$ (m)."
     ]
    },
    {
     "n": "HĐ2",
     "p": 104,
     "q": "Đổi các khối lượng của tượng sang tấn (làm tròn đến chữ số thập phân thứ hai), biết 1 lb $\\approx 0{,}45359$ kg.",
     "a": [
      "Đồng: $60000 \\cdot  0{,}45359 \\approx 27215$ kg $\\approx 27{,}22$ tấn.",
      "Thép: $250000 \\cdot  0{,}45359 \\approx 113398$ kg $\\approx 113{,}40$ tấn.",
      "Cả tượng: $450000 \\cdot  0{,}45359 \\approx 204116$ kg $\\approx 204{,}12$ tấn."
     ],
     "f": {
      "tab": [
       [
        "Khối lượng đồng",
        "60 000 lb"
       ],
       [
        "Khối lượng thép",
        "250 000 lb"
       ],
       [
        "Tổng khối lượng",
        "450 000 lb"
       ]
      ]
     }
    },
    {
     "n": "Vận dụng 1",
     "p": 104,
     "q": "Đổi thông số máy bay sang mét (tầm bay sang kilômét) và kilôgam, làm tròn đến hàng đơn vị. Biết 1 nmi $= 1{,}852$ km.",
     "a": [
      "Chiều dài 2473 in $\\approx 63$ m; sải cánh 2367 in $\\approx 60$ m; chiều cao 670 in $\\approx 17$ m.",
      "Khối lượng rỗng $\\approx 128820$ kg; cất cánh tối đa $\\approx 254012$ kg.",
      "Tầm bay $7635 \\cdot  1{,}852 \\approx 14140$ km; độ cao bay $43000 \\cdot  12 \\cdot  0{,}0254 \\approx 13106$ m."
     ],
     "f": {
      "tab": [
       [
        "Chiều dài",
        "206 ft 1 in"
       ],
       [
        "Sải cánh",
        "197 ft 3 in"
       ],
       [
        "Chiều cao",
        "55 ft 10 in"
       ],
       [
        "Khối lượng rỗng",
        "284 000 lb"
       ],
       [
        "Khối lượng cất cánh tối đa",
        "560 000 lb"
       ],
       [
        "Tầm bay",
        "7 635 nmi"
       ],
       [
        "Độ cao bay",
        "43 000 ft"
       ]
      ]
     }
    },
    {
     "n": "HĐ3",
     "p": 105,
     "q": "Cửa hàng giảm giá 15% mọi sản phẩm. a) Viết công thức tính giá mới theo giá cũ. b) Áo giá 300 nghìn đồng sau khi giảm còn bao nhiêu?",
     "a": [
      "a) Giá mới $y = 0{,}85x$ ($x$ là giá cũ): tỉ lệ thuận với hệ số $0{,}85$.",
      "b) $0{,}85 \\cdot  300 = 255$ (nghìn đồng)."
     ]
    },
    {
     "n": "HĐ4",
     "p": 105,
     "q": "Quy tắc 72: số năm để tiền gửi tăng gấp đôi là $t = \\frac{72}{r}$ với lãi suất kép $r$% mỗi năm. a) $r = 6$ thì bao lâu? b) Muốn gấp đôi sau 5 năm thì lãi suất bao nhiêu?",
     "a": [
      "a) $t = 72 : 6 = 12$ (năm).",
      "b) $r = 72 : 5 = 14{,}4$, tức $14{,}4$% mỗi năm."
     ]
    },
    {
     "n": "Vận dụng 2",
     "p": 105,
     "q": "Lãi suất kì hạn 12 tháng là 5,6%/năm. a) Viết công thức tiền lãi một năm. b) Gửi 120 triệu đồng, sau một năm nhận cả gốc lẫn lãi bao nhiêu? c) Ước lượng số năm để số tiền tăng gấp đôi.",
     "a": [
      "a) Tiền lãi $L = 0{,}056a$ ($a$ là tiền gốc).",
      "b) $120 + 0{,}056 \\cdot  120 = 126{,}72$ (triệu đồng).",
      "c) $72 : 5{,}6 \\approx 12{,}9$, tức khoảng 13 năm."
     ]
    }
   ]
  },
  {
   "id": "tn2-vongquay",
   "title": "Vòng quay may mắn",
   "ex": [
    {
     "n": "Vòng quay 1",
     "p": 0,
     "q": "Hoạt động gợi ý (trang biên soạn): làm một vòng quay chia 8 phần bằng nhau, 3 phần ghi “Thưởng”, 5 phần ghi “Cố lên”. Trước khi quay, tính xác suất kim chỉ ô “Thưởng”.",
     "a": [
      "Tám ô đồng khả năng, có 3 ô thưởng nên xác suất là $\\frac{3}{8}$."
     ]
    },
    {
     "n": "Vòng quay 2",
     "p": 0,
     "q": "Hoạt động gợi ý (trang biên soạn): mỗi nhóm quay 40 lần, ghi số lần trúng “Thưởng”, so tỉ lệ trúng với $\\frac{3}{8}$; sau đó gộp số liệu cả lớp.",
     "a": [
      "Mỗi nhóm có thể lệch khá nhiều so với $\\frac{3}{8} = 0{,}375$.",
      "Gộp nhiều lần quay hơn thì tỉ lệ trúng thường sát $0{,}375$ hơn."
     ]
    }
   ],
   "sims": [
    [
     "vong-quay",
     {
      "n": 8,
      "k": 3
     },
     "Vòng quay và xác suất"
    ]
   ]
  },
  {
   "id": "tn2-hopqua",
   "title": "Hộp quà và chân đế lịch để bàn của em",
   "ex": [
    {
     "n": "Hộp quà",
     "p": 108,
     "q": "HĐ1. Làm hộp đựng quà hình lập phương từ bìa cứng: vẽ hình khai triển có chừa mép dán, cắt, gấp, dán rồi trang trí.",
     "a": [
      "Vẽ sáu hình vuông bằng nhau theo một hình khai triển của hình lập phương, chừa mép dán.",
      "Cắt theo nét liền, gấp theo nét đứt, dán các mép (trừ nắp).",
      "Gấp nắp, trang trí. Kiểm tra: các cạnh bằng nhau, các mặt khít nhau."
     ]
    },
    {
     "n": "Chân đế lịch",
     "p": 109,
     "q": "HĐ2. Làm chân đế lịch để bàn từ bìa cứng: vẽ, cắt, gấp theo nét đứt và dán thành hình lăng trụ đứng tam giác.",
     "a": [
      "Vẽ hình khai triển theo mẫu trong SGK: ba mặt bên hình chữ nhật và mép dán.",
      "Gấp theo nét đứt, dán hai mép để được lăng trụ đứng tam giác.",
      "Dán thời khoá biểu hoặc lịch lên mặt ngoài."
     ]
    }
   ],
   "sims": [
    [
     "hinh-hop",
     {
      "mo": 100
     },
     "Hình khai triển của hộp"
    ],
    [
     "lang-tru-tam-giac",
     {
      "day": "can",
      "mo": 100
     },
     "Khai triển chân đế"
    ]
   ]
  }
 ]
});
