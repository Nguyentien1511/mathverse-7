/* Biểu tượng nét (lấy màu theo chữ) và ảnh dùng chung. */
const Art = (() => {
  const ICONS = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    book: '<path d="M12 6c-2-1.6-5-2-9-1.6V19c4-.4 7 0 9 1.6 2-1.6 5-2 9-1.6V4.4C17 4 14 4.4 12 6zM12 6v14.6"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
    chip: '<path d="M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',
    game: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3.5 3.5 0 0 1-6.3 2.1L14.8 15H9.2l-.9 1.1A3.5 3.5 0 0 1 2 14v-1a5 5 0 0 1 5-5zM7 10.5v3M5.5 12h3M16 11h.01M18.5 13h.01"/>',
    folder: '<path d="M3 6h6l2 2.5h10V19H3z"/>',
    test: '<path d="M9 4h6v3H9zM9 5.500H6V21h12V5.500h-3M9 13l2 2 4-4"/>',
    bot: '<path d="M12 3v4M6 7h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3zM8.500 12.500h.01M15.500 12.500h.01M9 16h6"/>',
    chart: '<path d="M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-7"/>',
    send: '<path d="M21 3L3 11l7 2.500L13 21zM10 13.500L21 3"/>',
    check: '<path d="M12 3a9 9 0 1 0 .01 0zM8 12.500l3 3 5-6"/>',
    play: '<path d="M12 3a9 9 0 1 0 .01 0zM10 8.500v7l6-3.500z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    spark: '<path d="M11 4l1.800 5.200L18 11l-5.200 1.800L11 18l-1.800-5.200L4 11l5.200-1.800zM19 3v4M17 5h4"/>',
    sound: '<path d="M4 9.500h4l5-4v13l-5-4H4zM16 9q2 3 0 6M18.500 7q3.500 5 0 10"/>'
  };
  const icon = name => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  /* Ảnh bìa bài học: một số bài là hình vẽ SVG, còn lại là ảnh. */
  const cover = n => `img/bai-${n}.${(n >= 8 && n <= 16) || n === 34 || n === 36 ? 'jpg' : 'svg'}`;
  const lessonNo = id => +(id.match(/-b(\d+)$/) || [])[1] || 0;
  return { icon, cover, lessonNo };
})();
