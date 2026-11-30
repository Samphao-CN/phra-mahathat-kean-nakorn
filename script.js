(function () {
  'use strict';

  var ref = function (n) {
    return '<sup class="ref"><a href="#ref-' + n + '">[' + n + ']</a></sup>';
  };

  /* ---------- ข้อมูลแต่ละชั้น ---------- */
  var floors = [
    {
      n: 1, name: 'หอประชุม',
      body: '<p>เมื่อเดินเข้าภายในพระธาตุ ชั้นแรกเป็นหอประชุม มีพระบรมสารีริกธาตุประดิษฐานอยู่บนบุษบก ส่วนอุรังคธาตุ (ส่วนอก) และพระธาตุของพระสาวกประมาณ 100 องค์ และมีพระประธาน 3 องค์อยู่ตรงกลาง</p>' +
        '<p>ถัดมาทางซ้ายมือประมาณสองเมตรเป็นโต๊ะสำหรับ “ตักบาตร 108” โดยใช้เหรียญในการตักบาตร</p>' +
        '<p>บานประตูหน้าต่างแกะสลักภาพนิทานเรื่องจำปาสี่ต้น โดยเฉพาะบานประตูเป็นภาพแกะสลัก 3 มิติ และมีจิตรกรรมฝาผนังเกี่ยวกับประวัติศาสตร์เมืองขอนแก่น' + ref(6) + '</p>'
    },
    {
      n: 2, name: 'หอพิพิธภัณฑ์อีสาน',
      body: '<p>พิพิธภัณฑ์ของชาวอีสาน เก็บรวบรวมข้าวของเครื่องใช้ในอดีตที่หาดูได้ยากในปัจจุบัน พร้อมภาพวาดบนผนังเกี่ยวกับข้อห้ามของคนอีสานที่เรียกว่า “คะลำ” ซึ่งเป็นแนวประพฤติตนในการอยู่ร่วมกัน แต่ละภาพหมายถึงข้อห้ามแต่ละข้อ รวมทั้งหมด 35 ข้อ</p>' +
        '<p>บานประตูหน้าต่างเป็นลวดลายเบญจรงค์ และมีนิทานเรื่อง “สินไซ”' + ref(6) + '</p>' +
        '<p>วิวจากชั้นนี้มองเห็นโรงเรียนการกุศลวัดหนองแวง ซึ่งเปิดสอนฟรีตั้งแต่ชั้นอนุบาลจนถึงมัธยมปลาย</p>'
    },
    {
      n: 3, name: 'หอปริยัติธรรม',
      body: '<p>บานประตูหน้าต่างเขียนลวดลายเบญจรงค์และภาพนิทานเรื่อง “นางผมหอม” นิทานเล่าสืบต่อกันมาแต่โบราณของชาวอีสาน สอนให้ผู้หญิงรักนวลสงวนตัว ซื่อสัตย์ต่อครอบครัวและสามี</p>' +
        '<p>จิตรกรรมฝาผนังด้านบนเป็นเวสสันดรชาดก ปางกัณฑ์มัทรี สอนเรื่องความรักและความเสียสละอันยิ่งใหญ่ของมารดา ควบคู่กับการบำเพ็ญทานบารมี</p>' +
        '<p>ชั้นนี้รวบรวมตาลปัตร พัดยศ และเครื่องอัฐบริขารของพระภิกษุสงฆ์ที่มีชื่อเสียงในจังหวัดขอนแก่น</p>'
    },
    {
      n: 4, name: 'หอปฏิบัติธรรม',
      body: '<p>มีพิพิธภัณฑ์รวบรวมของเก่า บานประตูหน้าต่างมีภาพพระประจำวันเกิดและเทพประจำทิศ</p>' +
        '<p>ภาพจิตรกรรมฝาผนังเล่าชีวประวัติของพระธรรมวิสุทธาจารย์ (คูณ ขนฺติโก) หรือหลวงปู่คูณ ตั้งแต่วัยเยาว์ เกิดที่บ้านอุปราช ต.ท่าสองคอน อ.เมือง จ.มหาสารคาม จนเป็นเจ้าอาวาสวัดหนองแวง ผู้ริเริ่มสร้างพระมหาธาตุแก่นนคร วาดภาพโดยครูธรรมรงค์ แก้วโบราณ</p>'
    },
    {
      n: 5, name: 'หอพิพิธภัณฑ์สงฆ์',
      body: '<p>จัดแสดงอัฐบริขารของหลวงปู่พระครูปลัดบุษบา สุมโน อดีตเจ้าอาวาสวัด</p><p>บานประตูหน้าต่างแกะสลักภาพพุทธชาดก</p>'
    },
    {
      n: 6, name: 'หออุปัชฌายาจารย์',
      body: '<p>บานประตูหน้าต่างแกะสลักนิทานชาดกเรื่องเวสสันดร</p>'
    },
    {
      n: 7, name: 'หอพระอรหันตสาวก',
      body: '<p>บานประตูหน้าต่างแกะสลักนิทานเรื่องพระเตมีย์ใบ้</p>'
    },
    {
      n: 8, name: 'หอพระธรรม',
      body: '<p>รวบรวมพระธรรมคัมภีร์สำคัญทางพระพุทธศาสนา มีพระไตรปิฎก บานประตูแกะสลักรูปพรหม 16 ชั้น</p>'
    },
    {
      n: 9, name: 'หอพระพุทธ',
      body: '<p>ตรงกลางมีบุษบกบรรจุพระบรมสารีริกธาตุของพระพุทธเจ้า บานประตูแกะสลักภาพ 3 มิติรูปพรหม 16 ชั้น' + ref(7) + '</p>' +
        '<p>จากชั้นนี้ชมทัศนียภาพตัวเมืองขอนแก่นได้ทั้ง 4 ด้าน โดยเฉพาะทิศตะวันออกที่มองเห็นบึงแก่นนครอย่างสวยงาม</p>'
    }
  ];

  var abbots = [
    ['พระครูลูกแก้ว', '2422 – 2436'],
    ['พระอาจารย์เม้า', '2436 – 2439'],
    ['พระอาจารย์เหลา', '2439 – 2441'],
    ['พระอาจารย์น้อย', '2441 – 2443'],
    ['พระอาจารย์บุญตา', '2443 – 2452'],
    ['พระครูปลัดบุษบา สุมโน', '2452 – 2498'],
    ['พระธรรมวิสุทธาจารย์ (คูณ ขนฺติโก)', '2498 – 2563'],
    ['พระครูปริยัติธรรมวงศ์ (สุพล ธมฺมวํโส)', '2563 – 2566'],
    ['พระธรรมวชิรสารเมธี (ถนอม ชินวํโส)', '2566 – ปัจจุบัน']
  ];

  /* ---------- รายนามเจ้าอาวาส ---------- */
  var ab = document.getElementById('abbot-list');
  abbots.forEach(function (a, i) {
    var li = document.createElement('li');
    if (i === abbots.length - 1) li.className = 'now';
    li.innerHTML = '<span class="no">' + (i + 1) + '</span><span class="name">' + a[0] +
      '</span><span class="yr">พ.ศ. ' + a[1] + '</span>';
    ab.appendChild(li);
  });

  /* ---------- แผนภาพพระธาตุ ---------- */
  var svg = document.getElementById('pagoda-svg');
  var NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ยอด
  var spire = el('g', {}, svg);
  el('path', { d: 'M150 6 L158 40 L142 40 Z', fill: '#e0ab4a' }, spire);
  el('rect', { x: 144, y: 40, width: 12, height: 26, fill: '#d19a32' }, spire);
  el('path', { d: 'M132 70 L168 70 L160 40 L140 40 Z', fill: '#e0ab4a', opacity: .9 }, spire);

  var tiers = [];
  var H = 38, GAP = 4, TOP = 74;
  floors.slice().reverse().forEach(function (f, idx) {
    var w = 80 + idx * 20;               // ชั้น 9 แคบสุด
    var y = TOP + idx * (H + GAP);
    var x = 150 - w / 2;
    var g = el('g', { 'class': 'tier', tabindex: 0, role: 'button', 'aria-label': 'ชั้นที่ ' + f.n + ' ' + f.name }, svg);
    el('rect', { 'class': 'cap', x: x - 5, y: y - 3, width: w + 10, height: 5, rx: 2 }, g);
    el('rect', { 'class': 'body', x: x, y: y, width: w, height: H, rx: 3 }, g);
    var cols = Math.max(2, Math.floor(w / 26));
    for (var c = 0; c < cols; c++) {
      el('rect', { 'class': 'win', x: x + 8 + c * ((w - 16) / cols) + 2, y: y + 17, width: Math.max(6, (w - 16) / cols - 4), height: 16, rx: 1.5 }, g);
    }
    var t = el('text', { x: 150, y: y + 13, 'text-anchor': 'middle' }, g);
    t.textContent = 'ชั้น ' + f.n;
    g.addEventListener('click', function () { select(f.n); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(f.n); }
    });
    tiers[f.n] = g;
  });
  // ฐาน + พระจุลธาตุมุม
  var baseY = TOP + 9 * (H + GAP);
  el('rect', { x: 20, y: baseY, width: 260, height: 14, rx: 3, fill: '#b8862b' }, svg);
  [30, 262].forEach(function (cx) {
    el('path', { d: 'M' + cx + ' ' + (baseY - 34) + ' l8 34 h-16 z', fill: '#e0ab4a' }, svg);
  });
  el('rect', { x: 8, y: baseY + 14, width: 284, height: 10, rx: 3, fill: '#7a1620' }, svg);

  /* ---------- แผงรายละเอียด ---------- */
  var current = 1;
  var noEl = document.getElementById('floor-no');
  var titleEl = document.getElementById('floor-title');
  var bodyEl = document.getElementById('floor-body');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var list = document.getElementById('floor-list');
  var listBtns = [];

  floors.forEach(function (f) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'ชั้น ' + f.n;
    b.addEventListener('click', function () { select(f.n); });
    li.appendChild(b);
    list.appendChild(li);
    listBtns[f.n] = b;
  });

  function select(n) {
    current = n;
    var f = floors[n - 1];
    noEl.textContent = 'ชั้นที่ ' + f.n + ' จาก 9';
    titleEl.textContent = f.name;
    bodyEl.innerHTML = f.body;
    for (var i = 1; i <= 9; i++) {
      tiers[i].classList.toggle('active', i === n);
      listBtns[i].classList.toggle('active', i === n);
    }
    prev.disabled = n === 1;
    next.disabled = n === 9;
  }
  prev.addEventListener('click', function () { if (current > 1) select(current - 1); });
  next.addEventListener('click', function () { if (current < 9) select(current + 1); });
  select(1);

  /* ---------- เอฟเฟกต์เลื่อนเข้า ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (i) { io.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add('in'); });
  }
})();
