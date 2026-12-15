(() => {
  const INK = '#10241c', PAPER = '#f8f1e0', MID = '#8fa297', TONE = 'url(#tone)';
  const pine = (x, y, s, fill = INK) => `<use href="#pine" fill="${fill}" transform="translate(${x} ${y}) scale(${s})"/>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PAPER}"/>`;
  const petal = (x, y, r) => `<path d="M0 0Q9-9 20-3Q12 8 0 0Z" fill="#ec8d8e" transform="translate(${x} ${y}) rotate(${r})"/>`;
  const fox = (x, y, s, eyes = 'open') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M66 112C108 118 122 78 98 54C100 78 84 88 64 92Z" fill="${PAPER}"/><path d="M98 54C101 68 96 78 88 83L108 88C114 75 108 62 98 54Z" fill="${INK}"/>
    <path d="M32 46C22 70 24 98 22 114H72C78 92 72 64 58 46Z" fill="${PAPER}"/><path d="M38 114V92M54 114V92" fill="none"/>
    <path d="M22 4 37 16Q45 13 54 16L69 4 68 30Q62 46 46 56Q29 46 23 30Z" fill="${PAPER}"/><path d="M22 4 37 16 25 24ZM69 4 54 16 66 24Z" fill="${INK}"/>
    ${eyes === 'open' ? `<circle cx="37" cy="32" r="2"/><circle cx="55" cy="32" r="2"/>` : '<path d="M32 32Q37 37 41 32M51 32Q55 37 60 32" fill="none"/>'}
    <path d="M43 46H49L46 50Z" fill="${INK}"/></g>`;
  const book = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <path d="M0 14Q32-4 60 14Q88-4 120 14V62Q88 44 60 62Q32 44 0 62Z"/><path d="M60 14V62M12 24Q32 14 50 25M12 36Q32 26 50 37M70 25Q88 14 108 24M70 37Q88 26 108 36" fill="none"/></g>`;
  const panel = (id, x, y, w, h, bg, art) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${art}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const say = (x, y, lines, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` +
    lines.map((line, i) => `<text x="${x}" y="${y + 5 + (i - (lines.length - 1) / 2) * 17}" text-anchor="middle" font-family="TroubleSide, sans-serif" font-size="15" fill="${INK}">${line}</text>`).join('');

  const pages = [
    ['Cover. The night forest: a fox sits before a full moon.', `<rect width="320" height="480" fill="#1b4332"/>${moon(176, 196, 108)}
      ${pine(-30, 170, 1.5, '#24563f')}${pine(220, 190, 1.4, '#24563f')}${pine(-60, 250, 1.5, '#0e2a20')}${pine(250, 260, 1.3, '#0e2a20')}
      <path d="M0 400Q160 340 320 400V480H0Z" fill="#0e2a20"/>${fox(128, 252, 1.05)}${petal(70, 110, 20)}${petal(250, 80, -30)}${petal(216, 330, 60)}
      <text x="160" y="50" text-anchor="middle" font-family="TroubleSide, sans-serif" font-size="27" fill="#f3e7ce">The night forest</text>
      <text x="160" y="452" text-anchor="middle" font-family="Hiragino Mincho ProN, Yu Mincho, serif" font-size="26" fill="#f3e7ce">夜森</text>`],
    ['Page 2. Trees at night. The fox hears a sound: something is glowing in there.', panel('a1', 14, 34, 292, 190, INK, `${moon(84, 92, 34)}${pine(120, 60, 1.1, MID)}${pine(210, 50, 1.25, MID)}${pine(0, 110, .9, '#3a5347')}${pine(170, 100, 1, '#3a5347')}<path d="M14 214Q160 180 306 212V224H14Z" fill="${PAPER}"/>`)
      + panel('a2', 168, 236, 138, 214, PAPER, `<rect x="168" y="236" width="138" height="214" fill="${TONE}"/>${fox(186, 322, 1.05)}${say(237, 272, ['A light?'], 48, 22)}`)
      + panel('a3', 14, 236, 142, 214, INK, `<g stroke="${PAPER}" stroke-width="2">${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12; return `<path d="M${85 + 46 * Math.cos(a)} ${343 + 46 * Math.sin(a)}L${85 + 150 * Math.cos(a)} ${343 + 150 * Math.sin(a)}"/>`; }).join('')}</g><circle cx="85" cy="343" r="30" fill="${PAPER}"/>`)],
    ['Page 3. The fox finds an open book under the trees. Somebody left a story here.', panel('b1', 14, 34, 292, 270, PAPER, `<rect x="14" y="34" width="292" height="270" fill="${TONE}"/>${pine(-10, 40, 1.5)}${pine(226, 30, 1.6)}<path d="M14 262Q160 238 306 262V304H14Z" fill="${INK}"/><circle cx="160" cy="226" r="66" fill="${PAPER}"/>${book(100, 204, 1)}${petal(140, 160, 10)}${petal(186, 178, -40)}`)
      + panel('b2', 14, 316, 292, 134, PAPER, `${fox(206, 334, .95)}${say(112, 378, ['Somebody left', 'a story here.'], 76, 34)}`)],
    ['Page 4. The fox turns a page, and the forest grows quiet.', panel('c1', 168, 34, 138, 200, INK, `${moon(237, 92, 36)}${pine(176, 120, .7, MID)}${pine(240, 110, .8, MID)}`)
      + panel('c2', 14, 34, 142, 200, PAPER, `${book(22, 130, 1.05)}${say(85, 76, ['Flip.'], 38, 20)}`)
      + panel('c3', 14, 246, 292, 204, PAPER, `<rect x="14" y="246" width="292" height="204" fill="${TONE}"/><path d="M14 420Q160 400 306 420V450H14Z" fill="${INK}"/>${fox(66, 304, 1)}${book(128, 378, .7)}${say(220, 296, ['Just one', 'more page.'], 62, 34)}`)],
    ['Page 5. Hours pass. The moon sets while the fox keeps reading.', panel('d1', 14, 34, 292, 126, INK, `${moon(238, 96, 42)}${pine(40, 76, .8, MID)}`)
      + panel('d2', 14, 172, 292, 126, '#3a5347', `${moon(160, 250, 42)}${pine(40, 214, .8, INK)}${pine(230, 206, .9, INK)}`)
      + panel('d3', 14, 310, 292, 140, PAPER, `<rect x="14" y="310" width="292" height="140" fill="${TONE}"/>${moon(70, 424, 42)}${pine(230, 330, .9)}${fox(130, 336, .9)}${petal(60, 340, 20)}${petal(270, 326, -20)}`)],
    ['Page 6. The fox sleeps beside the book. The end, for tonight.', `<rect width="320" height="480" fill="${PAPER}"/>` + panel('e1', 14, 34, 292, 330, PAPER, `<rect x="14" y="34" width="292" height="330" fill="${TONE}"/>${pine(-30, 60, 1.7)}${pine(220, 90, 1.5)}<path d="M14 318Q160 288 306 318V364H14Z" fill="${INK}"/>${fox(96, 190, 1.1, 'closed')}${book(170, 282, .75)}${petal(120, 130, 20)}${petal(200, 160, -30)}${petal(170, 90, 50)}`)
      + `<text x="160" y="408" text-anchor="middle" font-family="TroubleSide, sans-serif" font-size="24" fill="${INK}">The end, for tonight.</text><text x="160" y="442" text-anchor="middle" font-family="Hiragino Mincho ProN, Yu Mincho, serif" font-size="18" fill="${INK}">おわり</text>`]
  ];

  const screen = document.getElementById('reader');
  const form = document.querySelector('.controls');
  const direction = document.getElementById('direction');
  const slider = document.getElementById('page');
  const count = document.getElementById('count');
  const hint = document.getElementById('hint');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const last = pages.length - 1;
  let current = 0, rtl = true, vertical = false, celebrated = false;

  // Both layouts use this pattern, so it lives outside the reader, which is rebuilt on every change.
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.3" fill="${MID}"/></pattern></defs></svg>`);

  const draw = ([label, art]) => `<svg viewBox="0 0 320 480" role="img" aria-label="${label}">${art}</svg>`;

  function build() {
    screen.innerHTML = vertical
      ? `<div class="scroller">${pages.map(draw).join('')}</div>`
      : pages.map((page, i) => `<div class="sheet" style="z-index:${pages.length - i}">${draw(page)}</div>`).join('');
    screen.classList.toggle('ltr', !rtl);
    if (vertical) {
      const scroller = screen.firstChild;
      scroller.scrollTop = current * scroller.clientHeight;
      scroller.addEventListener('scroll', () => {
        const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        current = atEnd ? last : Math.round(scroller.scrollTop / scroller.clientHeight);
        update();
      }, { passive: true });
    }
    update();
  }

  function update() {
    if (!vertical) {
      [...screen.children].forEach((sheet, i) => {
        sheet.classList.toggle('turned', i < current);
        sheet.setAttribute('aria-hidden', String(i !== current));
      });
    }
    slider.value = current + 1;
    count.textContent = `${current + 1} of ${pages.length}`;
    if (vertical) hint.textContent = 'Scroll to read. Pages join into one strip.';
    else if (current === last) hint.textContent = 'The end. Tap the other side to go back.';
    else hint.textContent = `Tap the ${rtl ? 'left' : 'right'} side of the page to turn it.`;
    if (current === last && !celebrated) {
      celebrated = true;
      dropPetals(26, 0);
    }
  }

  function go(page) {
    const target = Math.max(0, Math.min(last, page));
    if (vertical) {
      const scroller = screen.firstChild;
      scroller.scrollTo({ top: target * scroller.clientHeight, behavior: reduced.matches ? 'auto' : 'smooth' });
      return;
    }
    current = target;
    update();
  }

  function dropPetals(amount, wait) {
    if (reduced.matches) return;
    const layer = document.querySelector('.petals');
    for (let i = 0; i < amount; i++) {
      const petal = document.createElement('i');
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--t', `${4 + Math.random() * 4}s`);
      petal.style.setProperty('--d', `${wait + Math.random() * 2.5}s`);
      petal.style.setProperty('--x', `${-60 - Math.random() * 200}px`);
      petal.style.setProperty('--y', `${layer.clientHeight * (.6 + Math.random() * .4)}px`);
      petal.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
      petal.addEventListener('animationend', () => petal.remove());
      layer.append(petal);
    }
  }

  let startX = null, swiped = false;
  screen.addEventListener('pointerdown', event => { startX = event.clientX; swiped = false; });
  screen.addEventListener('pointerup', event => {
    if (vertical || startX === null) return;
    const moved = event.clientX - startX;
    startX = null;
    if (Math.abs(moved) > 35) {
      swiped = true;
      go(current + ((moved > 0) === rtl ? 1 : -1));
    }
  });
  screen.addEventListener('click', event => {
    if (vertical || swiped) return;
    const box = screen.getBoundingClientRect();
    const left = event.clientX < box.left + box.width / 2;
    go(current + (left === rtl ? 1 : -1));
  });
  screen.addEventListener('keydown', event => {
    const steps = vertical
      ? { ArrowDown: 1, ArrowUp: -1 }
      : { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 };
    if (!(event.key in steps)) return;
    event.preventDefault();
    go(current + steps[event.key]);
  });
  slider.addEventListener('input', () => {
    if (vertical) {
      const scroller = screen.firstChild;
      scroller.scrollTop = (slider.value - 1) * scroller.clientHeight;
    } else go(slider.value - 1);
  });
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('change', event => {
    if (event.target.type !== 'radio') return;
    vertical = form.elements.layout.value === 'vertical';
    rtl = form.elements.direction.value === 'rtl';
    direction.disabled = vertical;
    slider.dir = rtl && !vertical ? 'rtl' : 'ltr';
    screen.setAttribute('aria-label', `Sample manga. Use the ${vertical ? 'up and down' : 'left and right'} arrow keys to turn pages.`);
    screen.classList.add('still');
    build();
    requestAnimationFrame(() => requestAnimationFrame(() => screen.classList.remove('still')));
  });

  const days = '001020130012002301120031020113200210312001203211302012310213021330212312032132313233';
  document.querySelector('.calendar').innerHTML = [...days].map(level => `<i class="l${level}"></i>`).join('');

  // Smooth scrolling starts after load, so links such as /privacy/ land on their section at once.
  addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('smooth'), 300));

  form.reset();
  form.hidden = false;
  build();

  let firstFall = true;
  new IntersectionObserver(([title]) => {
    if (!title.isIntersecting) return;
    const falling = document.querySelector('.petals').childElementCount;
    dropPetals(14 - falling, firstFall ? .6 : 0);
    firstFall = false;
  }).observe(document.getElementById('title'));
})();
