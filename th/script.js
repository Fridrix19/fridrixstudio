/* FRIDRIX STUDIO — site scripts */
(function () {
    'use strict';

    /* ---------- Prices ----------
       Prices are calculated in rubles. Language versions show them in their own currency:
       i18n/i18n.cjs puts the Bank of Russia rate of the build date into CURRENCY. */
    const CURRENCY = {"code":"THB","rate":2.4644,"step":100,"locale":"th-TH"};
    const formatPrice = rubles => CURRENCY.code === 'RUB'
        ? Math.round(rubles).toLocaleString('th-TH') + ' ₽'
        : new Intl.NumberFormat(CURRENCY.locale, { style: 'currency', currency: CURRENCY.code, maximumFractionDigits: 0 })
            .format(Math.ceil(rubles / CURRENCY.rate / CURRENCY.step) * CURRENCY.step);

    /* ---------- New Year promo ----------
       −25% on every project until 15 January 2027 inclusive (Moscow time).
       After that date nothing below runs: the bar, the home block and the discounted prices disappear on their own. */
    const PROMO = { off: 0.25, until: new Date('2027-01-16T00:00:00+03:00') };
    const promoOn = Date.now() < PROMO.until.getTime();
    // Discounted rubles, rounded to a thousand like the calculator.
    const promoPrice = rubles => Math.round(rubles * (1 - PROMO.off) / 1000) * 1000;
    const promoDaysLeft = () => Math.max(1, Math.ceil((PROMO.until.getTime() - Date.now()) / 864e5));
    const promoDays = n => {
        const a = n % 10, b = n % 100;
        return a === 1 && b !== 11 ? 'วัน' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'วัน' : 'วัน';
    };

    if (promoOn) {
        document.documentElement.classList.add('has-promo');
        const bar = document.createElement('div');
        bar.className = 'promo-bar';
        bar.innerHTML = `<a class="promo-bar__link" href="services.html#calculator"><b>−25%</b><span class="promo-bar__text promo-bar__text--long">ส่วนลดปีใหม่ทุกโปรเจกต์ ถึง 15 มกราคม</span><span class="promo-bar__text promo-bar__text--short">ทุกโปรเจกต์ ถึง 15 ม.ค.</span><span class="promo-bar__cta">คำนวณ</span></a>`;
        const head = document.querySelector('.site-header');
        if (head) head.prepend(bar);

        // Home: a block right after the hero, before «Нам доверяют».
        const anchor = document.getElementById('clients');
        if (anchor) {
            const left = promoDaysLeft();
            const block = document.createElement('section');
            block.className = 'section section--dark promo-block';
            block.id = 'promo';
            block.setAttribute('aria-labelledby', 'promo-title');
            block.innerHTML = `<div class="wrap promo-grid">
                <div class="promo-figure" aria-hidden="true">−25%</div>
                <div class="promo-copy">
                    <p class="promo-eyebrow">โปรโมชันปีใหม่ · ถึง 15 มกราคม 2027</p>
                    <h2 class="h2" id="promo-title">ลด 25% ทุกโปรเจกต์ของสตูดิโอ</h2>
                    <p class="promo-lead">เว็บไซต์ ร้านค้าออนไลน์ เว็บเซอร์วิส อัตลักษณ์แบรนด์ หรือโมชัน — ทุกผลิตภัณฑ์ราคาลดลงหนึ่งในสี่ ส่วนลดรวมอยู่ในราคาบนหน้าบริการและในเครื่องคำนวณแล้ว</p>
                    <div class="promo-actions">
                        <a href="services.html#calculator" class="btn">คำนวณพร้อมส่วนลด</a>
                        <a href="contact.html" class="btn btn--outline-light">ส่งคำขอ</a>
                    </div>
                    <p class="promo-left">เหลือเวลาอีก: <b>${left} ${promoDays(left)}</b></p>
                </div>
            </div>`;
            anchor.before(block);
        }

        // Snowfall for the holidays: a canvas behind the header, ignores clicks,
        // off for reduced motion, paused while the tab is hidden.
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const cv = document.createElement('canvas');
            cv.className = 'snow';
            cv.setAttribute('aria-hidden', 'true');
            document.body.append(cv);
            const ctx = cv.getContext('2d');
            let w = 0, h = 0, dpr = 1, flakes = [];
            const make = top => ({
                x: Math.random() * w, y: top ? Math.random() * h : -20,
                r: 3 + Math.random() * 6, vy: 0.35 + Math.random() * 0.7,
                sway: Math.random() * Math.PI * 2, spin: Math.random() * Math.PI, vs: (Math.random() - .5) * .01,
                a: 0.35 + Math.random() * 0.45
            });
            const resize = () => {
                dpr = Math.min(2, window.devicePixelRatio || 1);
                w = innerWidth; h = innerHeight;
                cv.width = w * dpr; cv.height = h * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                const n = Math.round(Math.min(70, w / 22));
                flakes = Array.from({ length: n }, () => make(true));
            };
            // A six-armed flake with small branches.
            const draw = f => {
                ctx.save();
                ctx.translate(f.x, f.y); ctx.rotate(f.spin);
                ctx.globalAlpha = f.a;
                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    ctx.moveTo(0, 0); ctx.lineTo(0, -f.r);
                    ctx.moveTo(0, -f.r * .55); ctx.lineTo(f.r * .28, -f.r * .8);
                    ctx.moveTo(0, -f.r * .55); ctx.lineTo(-f.r * .28, -f.r * .8);
                    ctx.rotate(Math.PI / 3);
                }
                ctx.stroke();
                ctx.restore();
            };
            let raf = 0;
            const tick = () => {
                ctx.clearRect(0, 0, w, h);
                ctx.strokeStyle = '#9FB0C4'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
                flakes.forEach((f, i) => {
                    f.sway += 0.012; f.spin += f.vs;
                    f.y += f.vy; f.x += Math.sin(f.sway) * 0.35;
                    if (f.y > h + 20) flakes[i] = make(false);
                    draw(f);
                });
                raf = requestAnimationFrame(tick);
            };
            resize();
            addEventListener('resize', resize);
            document.addEventListener('visibilitychange', () => {
                cancelAnimationFrame(raf);
                if (!document.hidden) raf = requestAnimationFrame(tick);
            });
            raf = requestAnimationFrame(tick);
        }
    }

    /* ---------- Header state + mobile menu ---------- */
    const header = document.querySelector('.site-header');
    const floatCta = document.querySelector('.float-cta');
    const orderSection = document.getElementById('order');

    function onScroll() {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 20);
        if (floatCta) {
            let show = y > window.innerHeight * 0.7;
            if (orderSection) {
                const r = orderSection.getBoundingClientRect();
                if (r.top < window.innerHeight && r.bottom > 0) show = false;
            }
            floatCta.classList.toggle('is-visible', show);
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Language switcher: a visible button in the header with the list of languages.
    // The link keeps the query and the anchor, so the same case opens in the other language.
    document.querySelectorAll('[data-lang-switch]').forEach(box => {
        const btn = box.querySelector('button');
        const list = box.querySelector('ul');
        const setOpen = open => { list.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
        btn.addEventListener('click', () => setOpen(list.hidden));
        document.addEventListener('click', e => { if (!box.contains(e.target)) setOpen(false); });
        box.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { setOpen(false); btn.focus(); e.stopPropagation(); } });
        list.querySelectorAll('a').forEach(a => {
            a.href = a.getAttribute('href') + location.search + location.hash;
            a.addEventListener('click', () => { try { localStorage.setItem('fridrix-lang', a.getAttribute('hreflang')); } catch (err) {} });
        });
    });

    const burger = document.querySelector('.burger');
    const mobileMenu = document.getElementById('mobileMenu');
    function setMenu(open) {
        document.body.classList.toggle('menu-open', open);
        document.querySelectorAll('main, .site-footer, .float-cta, .skip, .site-header .logo, .header-btn').forEach(el => {
            el.inert = open;
        });
        mobileMenu.inert = !open;
        if (burger) {
            burger.setAttribute('aria-expanded', String(open));
            burger.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
        }
    }
    if (burger && mobileMenu) {
        burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
        mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
        mobileMenu.inert = true;
        const desktop = matchMedia('(min-width: 921px)');
        desktop.addEventListener('change', () => setMenu(false));
        document.addEventListener('keydown', e => {
            if (!document.body.classList.contains('menu-open')) return;
            if (e.key === 'Escape') {
                setMenu(false);
                burger.focus();
            }
            if (e.key !== 'Tab') return;
            const links = mobileMenu.querySelectorAll('a');
            const last = links[links.length - 1];
            if (e.shiftKey && document.activeElement === burger) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                burger.focus();
            }
        });
    }

    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

    /* ---------- Portfolio: filters ---------- */
    const filters = document.querySelectorAll('.case-filters button');
    if (filters.length) {
        const groups = document.querySelectorAll('#work [data-group]');
        const grid = document.querySelector('#work');
        const bar = document.querySelector('.case-filters');
        function filterProjects() {
            const hash = location.hash.slice(1);
            const aliases = { mobile: 'apps', gamedev: 'other' };
            const selected = Array.from(filters).some(btn => btn.dataset.filter === hash)
                ? hash : Object.hasOwn(aliases, hash) ? aliases[hash] : 'all';
            filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === selected)));
            groups.forEach(g => {
                g.hidden = selected !== 'all' && g.dataset.group !== selected;
                g.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
            });
            grid.classList.toggle('is-filtered', selected !== 'all');
        }
        filters.forEach(btn => btn.addEventListener('click', () => {
            history.replaceState(null, '', btn.dataset.filter === 'all' ? location.pathname + location.search : '#' + btn.dataset.filter);
            filterProjects();
            const top = grid.querySelector('.work-group').parentElement.getBoundingClientRect().top + scrollY - (header ? header.offsetHeight : 0) - bar.offsetHeight - 24;
            if (scrollY > top) scrollTo({ top, behavior: 'auto' });
        }));
        window.addEventListener('hashchange', filterProjects);
        window.addEventListener('scroll', () => {
            bar.classList.toggle('is-stuck', bar.getBoundingClientRect().top <= (header ? header.offsetHeight : 0) + 1);
        }, { passive: true });
        filterProjects();
    }

    /* ---------- Order form ----------
       The form posts nothing: it builds the message, copies it and opens the Telegram chat. */
    const contactForm = document.getElementById('contactForm');
    const messageBox = document.getElementById('message');
    const statusEl = document.getElementById('formStatus');
    const kindSelect = document.getElementById('projectKind');
    const budgetSelect = document.getElementById('budget');

    // Budget ranges are built here so that every language shows them in its own currency.
    if (budgetSelect) {
        const ranges = [
            `ไม่เกิน ${formatPrice(100000)}`,
            `${formatPrice(100000)} – ${formatPrice(200000)}`,
            `${formatPrice(200000)} – ${formatPrice(400000)}`,
            `เริ่มต้น ${formatPrice(400000)}`
        ];
        ranges.forEach(text => budgetSelect.add(new Option(text, text)));
    }

    function setKind(code) {
        if (kindSelect && code && kindSelect.querySelector(`option[value="${code}"]`)) kindSelect.value = code;
    }
    function prefillOrder(text, kind) {
        if (!messageBox) return;
        messageBox.value = text;
        setKind(kind);
        const target = document.getElementById('order');
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
        const nameInput = document.getElementById('name');
        if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
    }

    const ORDER_KINDS = { 'ร้านค้าออนไลน์': 'shop', 'เว็บไซต์องค์กร': 'site', 'เว็บเซอร์วิสหรือผลิตภัณฑ์ดิจิทัล': 'app', 'ออกแบบและเขียนหน้าเว็บ': 'ux', 'คอนเซปต์ผลิตภัณฑ์': 'ux', 'ตรวจสอบอินเทอร์เฟซ': 'ux' };
    document.querySelectorAll('[data-order]').forEach(btn => {
        btn.addEventListener('click', e => {
            if (!messageBox) return;
            e.preventDefault();
            const service = btn.closest('article')?.querySelector('h3')?.textContent.trim() || btn.dataset.order;
            prefillOrder(`สวัสดีครับ สนใจบริการ “${service}”

เกี่ยวกับโจทย์: `, ORDER_KINDS[btn.dataset.order]);
        });
    });

    // Support old links like contact.html?type=landing&price=80000
    const params = new URLSearchParams(location.search);
    const typeNames = {
        landing: 'แลนดิ้งเพจ', corporate: 'เว็บไซต์องค์กร', ecommerce: 'ร้านค้าออนไลน์',
        app: 'แอป', motion: 'โมชันดีไซน์', identity: 'อัตลักษณ์แบรนด์'
    };
    const TYPE_KINDS = { landing: 'site', corporate: 'site', ecommerce: 'shop', app: 'app', motion: 'motion', identity: 'brand' };
    if (messageBox && params.get('type')) {
        const t = typeNames[params.get('type')] || params.get('type');
        const price = parseInt(params.get('price'), 10);
        messageBox.value = `สวัสดีครับ สนใจโปรเจกต์: ${t}.` + (price ? `
งบประมาณโดยประมาณจากเครื่องคำนวณ: ${formatPrice(price)}.` : '') + '\n\nเกี่ยวกับโจทย์: ';
        setKind(TYPE_KINDS[params.get('type')]);
    }

    const TG_URL = 'https://t.me/fridrix_order';

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }
    function fallbackCopy(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text; ta.setAttribute('readonly', '');
            ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (e) { return false; }
    }

    if (contactForm) {
        contactForm.querySelectorAll('[required]').forEach(el => el.addEventListener('input', () => el.removeAttribute('aria-invalid')));
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const field = id => document.getElementById(id);
            const name = field('name'), contactEl = field('contact');
            const missing = [name, contactEl, messageBox].filter(el => el && !el.value.trim());
            contactForm.querySelectorAll('[required]').forEach(el => el.setAttribute('aria-invalid', String(missing.includes(el))));
            if (missing.length) {
                if (statusEl) statusEl.textContent = 'กรุณากรอกชื่อ ช่องทางติดต่อ และรายละเอียดงาน';
                missing[0].focus();
                return;
            }
            const chosen = el => el && el.value ? el.options[el.selectedIndex].text : '';
            const lines = [
                `สวัสดี! ฉันชื่อ ${name.value.trim()}`,
                `ช่องทางติดต่อ: ${contactEl.value.trim()}`,
                chosen(kindSelect) ? `ประเภทโปรเจกต์: ${chosen(kindSelect)}` : '',
                chosen(budgetSelect) ? `งบประมาณโดยประมาณ: ${chosen(budgetSelect)}` : ''
            ].filter(Boolean);
            const text = lines.join('\n') + '\n\n' + messageBox.value.trim();
            // open the chat synchronously so popup blockers allow it
            const win = window.open(TG_URL, '_blank');
            if (win) { try { win.opener = null; } catch (err) { /* ignore */ } }
            copyText(text).then(ok => {
                if (statusEl) {
                    statusEl.textContent = ok
                        ? 'คัดลอกข้อความคำขอแล้ว วางในแชท Telegram แล้วกดส่ง'
                        : 'คัดลอกอัตโนมัติไม่สำเร็จ — กรุณาเลือกข้อความในช่อง “รายละเอียดงาน” แล้วส่งทาง Telegram';
                }
            });
            if (!win) window.location.href = TG_URL;
        });
    }

    /* ---------- Pricing and calculator ----------
       Public prices are prices of a finished product, in rubles.
       Price = (base + volume) × complexity + modules, then × priority, rounded up to 1 000 ₽.
       Prices come from the internal labour estimate with its 20% reserve already inside,
       so no reserve is added on top. Timelines are estimated separately, from real
       productivity in working days, and never derived from the price. */
    const LEVELS = [
        { id: 'standard', name: 'มาตรฐาน', coef: 1, time: 1,
          text: 'สถานการณ์การใช้งานทั่วไป ดีไซน์เฉพาะ และฟังก์ชันพื้นฐาน' },
        { id: 'advanced', name: 'ขั้นสูง', coef: 1.25, time: 1.2,
          text: 'สถานการณ์การใช้งานที่ซับซ้อนขึ้น อินเทอร์เฟซที่ซับซ้อน องค์ประกอบแบบอินเทอร์แอกทีฟ และตรรกะทางธุรกิจเพิ่มเติม' },
        { id: 'custom', name: 'เฉพาะบุคคล', coef: 1.5, time: 1.4, needsBrief: true,
          text: 'สถาปัตยกรรมที่ไม่เป็นมาตรฐาน การโต้ตอบที่ซับซ้อน ฟังก์ชันขั้นสูง และข้อกำหนดทางเทคนิคเฉพาะ' }
    ];
    const PRIORITY = {
        normal: { mult: 1, name: 'คิวปกติ' },
        priority: { mult: 1.25, name: 'ดำเนินการแบบเร่งด่วน' },
        first: { mult: 1.5, name: 'ลัดคิว' }
    };
    const BRIEF_DAYS = 30; // beyond this a range would be a guess

    // price / perUnit: rubles; days / daysPerUnit: working days.
    // requires: a module that has to be on for this one to make sense.
    const TYPES = {
        landing: {
            name: 'แลนดิ้งเพจ',
            result: 'หน้าเว็บที่รองรับทุกหน้าจอ พร้อมแบบฟอร์มรับคำขอ เชื่อมต่อโดเมนแล้ว และพร้อมเริ่มลงโฆษณา',
            base: 49000, baseText: 'โครงสร้าง ต้นแบบ ดีไซน์คอนเซปต์ รองรับทุกหน้าจอ แบบฟอร์มรับคำขอ และการเปิดตัว',
            unit: ['บล็อก', 'บล็อก', 'บล็อก'], unitAcc: 'บล็อก', volumeName: 'จำนวนบล็อกในหน้า',
            min: 4, max: 16, step: 1, value: 7, perUnit: 7200,
            unitText: 'ออกแบบและเขียนโค้ดหนึ่งบล็อก: หน้าจอแรก จุดเด่น กรณีศึกษา แพ็กเกจราคา FAQ',
            days: { base: 4, perUnit: 0.4 },
            addons: [
                { id: 'copy', label: 'จัดเตรียมเนื้อหา', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'anim', label: 'แอนิเมชันซับซ้อน: GSAP และฉากที่เคลื่อนไหวตามการเลื่อน', price: 24000, days: 2 },
                { id: 'cms', label: 'CMS: Tilda, WordPress หรือ headless', price: 24000, days: 2 },
                { id: 'quiz', label: 'แบบทดสอบหรือเครื่องคำนวณบนหน้าเว็บ', price: 19000, days: 1.5 },
                { id: 'lang', label: 'เวอร์ชันภาษาที่สอง', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'seo', label: 'SEO พื้นฐาน, Metrica และการตั้งเป้าหมาย', price: 10000, days: 0.5 }
            ]
        },
        corporate: {
            name: 'เว็บไซต์องค์กร',
            result: 'เว็บไซต์บริษัทหลายหน้าที่มีดีไซน์ซิสเต็มเดียวกัน รองรับทุกหน้าจอ พร้อมแบบฟอร์มติดต่อ',
            base: 48000, baseText: 'โครงสร้าง ดีไซน์ซิสเต็ม ส่วนหัวและส่วนท้าย รองรับทุกหน้าจอ แบบฟอร์มติดต่อ และการเปิดตัว',
            unit: ['หน้า', 'หน้า', 'หน้า'], unitAcc: 'หน้า', volumeName: 'จำนวนหน้าที่ไม่ซ้ำกัน',
            min: 3, max: 20, step: 1, value: 6, perUnit: 14400,
            unitText: 'ออกแบบและเขียนโค้ดหนึ่งเทมเพลต: หน้าแรก เกี่ยวกับบริษัท บริการ ติดต่อ',
            days: { base: 5, perUnit: 0.8 },
            addons: [
                { id: 'copy', label: 'จัดเตรียมเนื้อหา', perUnit: 3600, daysPerUnit: 0.3 },
                { id: 'cms', label: 'CMS สำหรับแก้ไขเนื้อหาด้วยตนเอง', price: 34000, days: 3 },
                { id: 'blog', label: 'บล็อกหรือหน้าข่าวสาร', price: 24000, days: 2 },
                { id: 'crm', label: 'ส่งคำขอเข้า CRM หรือ Telegram', price: 14000, days: 1 },
                { id: 'lang', label: 'เวอร์ชันภาษาที่สอง', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'seo', label: 'SEO พื้นฐาน, Metrica และการตั้งเป้าหมาย', price: 14000, days: 1 }
            ]
        },
        ecommerce: {
            name: 'ร้านค้าออนไลน์',
            result: 'ร้านค้าที่ใช้งานได้จริง: แคตตาล็อกพร้อมตัวกรอง หน้ารายละเอียดสินค้า ตะกร้า และการสั่งซื้อ',
            base: 96000, baseText: 'แคตตาล็อกพร้อมตัวกรอง หน้ารายละเอียดสินค้า ตะกร้า การสั่งซื้อ และรองรับทุกหน้าจอ',
            unit: ['เทมเพลต', 'เทมเพลต', 'เทมเพลต'], unitAcc: 'เทมเพลต', volumeName: 'จำนวนเทมเพลตหน้าเพิ่มเติม',
            min: 2, max: 15, step: 1, value: 5, perUnit: 12000,
            unitText: 'หน้าแรก โปรโมชัน แบรนด์ การจัดส่ง เกี่ยวกับร้าน และหน้าอื่น ๆ',
            days: { base: 8, perUnit: 0.8 },
            addons: [
                { id: 'pay', label: 'ชำระเงินออนไลน์: YooKassa หรือ Stripe', price: 29000, days: 2 },
                { id: 'admin', label: 'แผงผู้ดูแลระบบสำหรับสินค้าและคำสั่งซื้อ', tiers: {
                    standard: [67000, 5, 'สินค้า หมวดหมู่ คำสั่งซื้อ และสถานะ'],
                    advanced: [96000, 7, 'เพิ่มบทบาทผู้จัดการ สต็อกสินค้า รายงานยอดขาย และการส่งออกข้อมูล'],
                    custom: [134000, 10, 'เพิ่มแดชบอร์ด บันทึกการใช้งาน และขั้นตอนจัดการคำสั่งซื้อเฉพาะของคุณ'] } },
                { id: 'delivery', label: 'คำนวณค่าจัดส่ง: CDEK, Russian Post', price: 29000, days: 2 },
                { id: 'crm', label: 'ส่งคำสั่งซื้อเข้า CRM', price: 14000, days: 1 },
                { id: 'account', label: 'บัญชีผู้ใช้สำหรับลูกค้า', tiers: {
                    standard: [38000, 3, 'เข้าสู่ระบบ ประวัติคำสั่งซื้อ และที่อยู่'],
                    advanced: [48000, 4, 'เพิ่มการเข้าสู่ระบบผ่านโซเชียลมีเดีย รายการโปรด และโบนัส'],
                    custom: [67000, 5, 'เพิ่มระบบสมาชิก โปรแกรมสะสมแต้ม และซิงค์กับ CRM'] } },
                { id: 'import', label: 'นำเข้าแคตตาล็อกจาก 1C หรือ Excel', price: 38000, days: 3 },
                { id: 'seo', label: 'SEO สำหรับแคตตาล็อกและ Metrica', price: 19000, days: 1.5 }
            ]
        },
        app: {
            name: 'เว็บเซอร์วิส',
            result: 'เว็บเซอร์วิสที่ใช้งานได้จริง: อินเทอร์เฟซ สถานการณ์การใช้งานของผู้ใช้ และโมดูลฝั่งเซิร์ฟเวอร์ที่เลือกไว้ พร้อมเปิดตัว',
            base: 48000, baseText: 'สถานการณ์การใช้งานของผู้ใช้ ต้นแบบ UI kit และการตั้งค่าโปรเจกต์',
            unit: ['หน้าจอ', 'หน้าจอ', 'หน้าจอ'], unitAcc: 'หน้าจอ', volumeName: 'จำนวนหน้าจอในอินเทอร์เฟซ',
            min: 5, max: 40, step: 1, value: 12, perUnit: 10800,
            unitText: 'ดีไซน์และฟรอนต์เอนด์ของหนึ่งหน้าจอพร้อมทุกสถานะ',
            days: { base: 5, perUnit: 0.8 },
            from: ['backend'], // a web service starts with a server
            addons: [
                { id: 'backend', label: 'ฝั่งเซิร์ฟเวอร์: API และฐานข้อมูล', price: 86000, days: 6 },
                { id: 'arch', label: 'สถาปัตยกรรมซับซ้อน: บทบาทและสิทธิ์ คิว และงานเบื้องหลัง', price: 96000, days: 7, requires: 'backend' },
                { id: 'integrations', label: 'การเชื่อมต่อระบบ: การชำระเงิน CRM และ API ภายนอก', price: 48000, days: 3 },
                { id: 'admin', label: 'แผงผู้ดูแลระบบ', requires: 'backend', tiers: {
                    standard: [67000, 5, 'รายการ การ์ดข้อมูล และการค้นหาข้อมูลหลัก'],
                    advanced: [96000, 7, 'เพิ่มสิทธิ์ของพนักงาน ตัวกรอง การส่งออกข้อมูล และรายงาน'],
                    custom: [134000, 10, 'เพิ่มแดชบอร์ด บันทึกการใช้งาน และขั้นตอนการอนุมัติ'] } },
                { id: 'auth', label: 'การยืนยันตัวตนและบทบาทผู้ใช้', tiers: {
                    standard: [24000, 2, 'ลงทะเบียน เข้าสู่ระบบ กู้คืนรหัสผ่าน หนึ่งบทบาท'],
                    advanced: [34000, 3, 'เพิ่มหลายบทบาท เข้าสู่ระบบผ่านโซเชียลมีเดียหรือ Telegram'],
                    custom: [48000, 4, 'เพิ่มการยืนยันตัวตนสองขั้นตอน SSO และสิทธิ์การเข้าถึงที่ปรับได้ละเอียด'] } },
                { id: 'tg', label: 'บอท Telegram หรือ Mini App', price: 38000, days: 3 },
                { id: 'ds', label: 'ดีไซน์ซิสเต็มใน Figma', price: 29000, days: 2 }
            ]
        },
        motion: {
            name: 'โมชันดีไซน์',
            result: 'วิดีโอที่เสร็จสมบูรณ์ เรนเดอร์ในรูปแบบไฟล์ที่ตกลงกันไว้',
            baseText: 'บรีฟ เรฟเฟอเรนซ์ สไตล์เฟรม และแอนิเมชัน 10 วินาทีแรก',
            unit: ['วินาที', 'วินาที', 'วินาที'], unitAcc: 'วินาที', volumeName: 'ความยาววิดีโอ (วินาที)',
            min: 10, max: 120, step: 5, value: 30, included: 10,
            unitText: 'ทุกวินาทีที่เกินสิบวินาทีแรก',
            // For motion the level sets the price itself: what is animated matters more than how long.
            levels: [
                { id: 'simple', name: 'กราฟิกที่มีอยู่', base: 10000, perUnit: 600, days: { base: 1, perUnit: 0.05 },
                  text: 'แอนิเมชันเรียบง่ายจากกราฟิกที่มีอยู่: ข้อความ โลโก้ ไอคอน และทรานซิชัน' },
                { id: '2d', name: '2D แบบเฉพาะ', base: 20000, perUnit: 1200, days: { base: 2, perUnit: 0.1 },
                  text: 'แอนิเมชัน 2D แบบเฉพาะ: กราฟิกที่สร้างขึ้นเอง ตัวละคร และทรานซิชันที่ซับซ้อน' },
                { id: 'complex', name: '3D และเอฟเฟกต์', base: 40000, perUnit: 2000, days: { base: 4, perUnit: 0.2 },
                  text: 'แอนิเมชันซับซ้อน องค์ประกอบ 3D และวิชวลเอฟเฟกต์' }
            ],
            addons: [
                { id: 'script', label: 'บทและสตอรีบอร์ด', price: 10000, days: 1 },
                { id: 'scenes', label: 'หลายฉาก: เปลี่ยนองค์ประกอบภาพมากกว่าห้าครั้ง', price: 10000, days: 1 },
                { id: 'illus', label: 'ภาพประกอบและตัวละครที่สร้างขึ้นใหม่', price: 29000, days: 2 },
                { id: 'sound', label: 'ดนตรีและซาวด์ดีไซน์', price: 7000, days: 0.5 },
                { id: 'formats', label: 'รูปแบบเพิ่มเติม: 9:16 และ 1:1', price: 10000, days: 1 },
                { id: 'lottie', label: 'ส่งออกเป็น Lottie สำหรับเว็บไซต์', price: 7000, days: 0.5 }
            ]
        },
        identity: {
            name: 'อัตลักษณ์แบรนด์',
            result: 'โลโก้ ชุดสี ตัวอักษร และคู่มือแบรนด์ PDF สำหรับนักออกแบบและผู้รับจ้าง',
            base: 31000, baseText: 'วิเคราะห์ตลาด สีและตัวอักษร คู่มือแบรนด์ PDF',
            unit: ['คอนเซปต์', 'คอนเซปต์', 'คอนเซปต์'], unitAcc: 'คอนเซปต์', volumeName: 'จำนวนคอนเซปต์โลโก้',
            min: 2, max: 5, step: 1, value: 3, perUnit: 9600,
            unitText: 'แนวทางโลโก้เพิ่มเติมพร้อมงานนำเสนอ',
            days: { base: 4, perUnit: 1.5 },
            addons: [
                { id: 'book', label: 'แบรนด์บุ๊กฉบับขยาย', price: 29000, days: 3 },
                { id: 'print', label: 'นามบัตร หัวจดหมาย และสื่ออื่น ๆ', price: 14000, days: 1.5 },
                { id: 'pattern', label: 'ไอคอนและแพตเทิร์นของแบรนด์', price: 14000, days: 1.5 },
                { id: 'social', label: 'ออกแบบโซเชียลมีเดีย', price: 12000, days: 1 },
                { id: 'logoanim', label: 'โลโก้แอนิเมชัน', price: 12000, days: 1.5 }
            ]
        }
    };

    const rub = formatPrice;
    const plural = (n, one, few, many) => new Intl.PluralRules('th-TH').select(n) === 'one' ? one : many;
    const levelsOf = cfg => cfg.levels || LEVELS;
    // Modules with tiers (login, admin panels) grow with the level: more roles, rights, reports.
    const tierOf = (a, level) => a.tiers && (a.tiers[level] || a.tiers.standard);
    const addonPrice = (a, volume, level) => a.tiers ? tierOf(a, level)[0] : a.perUnit ? a.perUnit * volume : a.price;
    const addonDays = (a, volume, level) => a.tiers ? tierOf(a, level)[1] : a.daysPerUnit ? a.daysPerUnit * volume : a.days;

    // One function prices every configuration: the calculator and the cards on the page.
    function quote(type, { volume, level, addons = [], priority = 'normal' } = {}) {
        const cfg = TYPES[type];
        const lvl = levelsOf(cfg).find(l => l.id === level) || levelsOf(cfg)[0];
        volume = volume ?? cfg.min;
        const base = lvl.base ?? cfg.base;
        const perUnit = lvl.perUnit ?? cfg.perUnit;
        const units = Math.max(0, volume - (cfg.included || 0));
        const volumeCost = perUnit * units;
        const coef = lvl.coef || 1;
        const core = (base + volumeCost) * coef;
        const picked = cfg.addons.filter(a => addons.includes(a.id));
        const modules = picked.reduce((s, a) => s + addonPrice(a, volume, lvl.id), 0);
        const mult = PRIORITY[priority].mult;
        const price = Math.ceil((core + modules) * mult / 1000) * 1000;

        const days = lvl.days || cfg.days;
        const work = (days.base + days.perUnit * volume) * (lvl.time || 1)
            + picked.reduce((s, a) => s + addonDays(a, volume, lvl.id), 0);
        const low = Math.max(1, Math.ceil(work));
        const high = Math.ceil(work * 1.3); // approvals and fixes between rounds
        const timeline = lvl.needsBrief || low > BRIEF_DAYS ? null : [low, high];

        return { cfg, lvl, volume, base, perUnit, units, volumeCost, coef, core, picked, modules, mult, price, timeline };
    }
    const fromPrice = type => quote(type, { addons: TYPES[type].from || [] }).price;

    // Card prices read the same data as the calculator.
    // During the promo the old price is struck through and the discounted one follows.
    document.querySelectorAll('[data-price-from]').forEach(el => {
        const full = fromPrice(el.dataset.priceFrom);
        el.innerHTML = promoOn
            ? `<s class="price-old">เริ่มต้น ${rub(full)}</s> <span class="price-new">เริ่มต้น ${rub(promoPrice(full))}</span>`
            : `เริ่มต้น ${rub(full)}`;
    });
    // Ranges keep the page's own style: «60–83 тыс. ₽» in rubles, «$720–$1,000» in other currencies.
    const rubRange = (lo, hi) => CURRENCY.code === 'RUB' ? `${lo / 1000}–${hi / 1000}\u00A0тыс.\u00A0₽` : `${rub(lo)}–${rub(hi)}`;
    if (promoOn) document.querySelectorAll('[data-range]').forEach(el => {
        const [lo, hi] = el.dataset.range.split('-').map(Number);
        el.innerHTML = `<s class="price-old">${el.textContent}</s> <span class="price-new">${rubRange(promoPrice(lo), promoPrice(hi))}</span>`;
    });

    const calc = document.getElementById('price-calculator');
    const totalEl = document.getElementById('totalPrice');
    const orderBtn = document.getElementById('order-btn');

    if (calc && totalEl) {
        const volumeEl = document.getElementById('calcVolume');
        const volumeOut = document.getElementById('calcVolumeOut');
        const volumeName = document.getElementById('calcVolumeName');
        const volumeHint = document.getElementById('calcVolumeHint');
        const baseHint = document.getElementById('calcBaseHint');
        const levelsEl = document.getElementById('calcLevels');
        const levelHint = document.getElementById('calcLevelHint');
        const addonsEl = document.getElementById('calcAddons');
        const metaEl = document.getElementById('calcMeta');
        const linesEl = document.getElementById('calcLines');
        const daysEl = document.getElementById('calcDays');
        const resultEl = document.getElementById('calcOutcome');
        // During the promo the full price is shown struck through above the discounted total.
        let oldEl = null;
        if (promoOn) {
            oldEl = document.createElement('s');
            oldEl.className = 'result-old';
            totalEl.before(oldEl);
        }

        let current = null;
        let renderedType = null;

        const addonTag = (a, cfg, level) => {
            const price = a.tiers ? `+${rub(tierOf(a, level)[0])}: ${tierOf(a, level)[2]}`
                : a.perUnit ? `+${rub(a.perUnit)} ต่อ ${cfg.unitAcc}` : `+${rub(a.price)}`;
            const need = a.requires ? `, ต้องการ${cfg.addons.find(x => x.id === a.requires).label.split(':')[0].toLowerCase()}` : '';
            return price + need;
        };

        // A new type gets its own volume, levels and modules; nothing from the previous type stays selected.
        function renderType(type) {
            const cfg = TYPES[type];
            volumeEl.min = cfg.min; volumeEl.max = cfg.max; volumeEl.step = cfg.step;
            volumeEl.value = cfg.value;
            volumeName.textContent = cfg.volumeName;
            levelsEl.innerHTML = levelsOf(cfg).map((l, i) =>
                `<label class="option-card"><input type="radio" name="level" value="${l.id}"${i === 0 ? ' checked' : ''}><span class="option-content">${l.name}</span></label>`
            ).join('');
            addonsEl.innerHTML = cfg.addons.map(a =>
                `<label class="checkbox-label"><input type="checkbox" name="addon" value="${a.id}"${(cfg.from || []).includes(a.id) ? ' checked' : ''}><span class="checkbox-custom"></span><span class="checkbox-text">${a.label}<small data-addon-tag="${a.id}">${addonTag(a, cfg, levelsOf(cfg)[0].id)}</small></span></label>`
            ).join('');
            renderedType = type;
        }

        // Turning a module on turns on what it needs; turning a requirement off turns off what relies on it.
        function syncRequirements(cfg, changed) {
            const box = id => addonsEl.querySelector(`input[value="${id}"]`);
            cfg.addons.forEach(a => {
                if (!a.requires) return;
                const own = box(a.id), need = box(a.requires);
                if (changed === own && own.checked) need.checked = true;
                if (changed === need && !need.checked) own.checked = false;
            });
        }

        let shown = 0;
        function animateTo(value) {
            const from = shown;
            const start = performance.now();
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const dur = reduce ? 0 : 450;
            function tick(now) {
                const t = dur ? Math.min(1, (now - start) / dur) : 1;
                const eased = 1 - Math.pow(1 - t, 3);
                shown = Math.round(from + (value - from) * eased);
                totalEl.textContent = rub(shown);
                if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        }

        const volumeText = (n, cfg) => `${n} ${plural(n, ...cfg.unit)}`;
        const daysText = q => q.timeline
            ? `${q.timeline[0] === q.timeline[1] ? q.timeline[0] : q.timeline[0] + '–' + q.timeline[1]} ${plural(q.timeline[1], 'วันทำการ', 'วันทำการ', 'วันทำการ')}`
            : 'ระยะเวลาจะกำหนดหลังจากตกลงข้อกำหนดทางเทคนิคแล้ว';

        function calculate(changed) {
            const type = calc.querySelector('input[name="projectType"]:checked')?.value || 'app';
            if (type !== renderedType) renderType(type);
            const cfg = TYPES[type];
            if (changed) syncRequirements(cfg, changed);

            // Read the form only after the fields of the current type are on the page.
            const fd = new FormData(calc);
            const priority = PRIORITY[fd.get('priority')] ? fd.get('priority') : 'normal';
            const q = quote(type, {
                volume: Number(volumeEl.value),
                level: fd.get('level'),
                addons: fd.getAll('addon'),
                priority
            });

            baseHint.textContent = `แพ็กเกจพื้นฐาน — ${rub(q.base)}: ${cfg.baseText}.`;
            volumeHint.textContent = `${rub(q.perUnit)} ต่อ ${cfg.unitAcc}: ${cfg.unitText}.`;
            levelHint.textContent = q.lvl.text;
            volumeOut.textContent = volumeText(q.volume, cfg);

            const lines = [
                ['แพ็กเกจพื้นฐาน', q.base],
                [cfg.included ? `${volumeText(q.units, cfg)} ส่วนที่เกิน ${cfg.included} แรก` : volumeText(q.volume, cfg), q.volumeCost]
            ];
            if (q.coef > 1) lines.push([`ระดับ “${q.lvl.name}”, +${Math.round((q.coef - 1) * 100)}%`, q.core - q.core / q.coef]);
            q.picked.forEach(a => lines.push([a.tiers && q.lvl.id !== 'standard' ? `${a.label}, ระดับ “${q.lvl.name}”` : a.label, addonPrice(a, q.volume, q.lvl.id)]));
            // Tiered modules show what they include at the chosen level.
            cfg.addons.filter(a => a.tiers).forEach(a => {
                addonsEl.querySelector(`[data-addon-tag="${a.id}"]`).textContent = addonTag(a, cfg, q.lvl.id);
            });
            if (q.mult > 1) lines.push([`${PRIORITY[priority].name}, +${Math.round((q.mult - 1) * 100)}%`, (q.core + q.modules) * (q.mult - 1)]);
            const total = promoOn ? promoPrice(q.price) : q.price;

            metaEl.textContent = `${cfg.name} · ${volumeText(q.volume, cfg)} · ${cfg.levels ? q.lvl.name : 'ระดับ “' + q.lvl.name + '»'}`;
            linesEl.innerHTML = lines.filter(l => l[1] > 0).map(([label, v]) =>
                `<li><span>${label}</span><b>${rub(Math.round(v / 100) * 100)}</b></li>`
            ).join('') + (promoOn ? `<li class="result-promo"><span>ส่วนลดปีใหม่ −25%</span><b>−${rub(q.price - total)}</b></li>` : '');
            if (oldEl) oldEl.textContent = promoOn ? rub(q.price) : '';
            daysEl.textContent = daysText(q) + (q.timeline && q.mult > 1 ? '. การย่นระยะเวลาจะยืนยันเป็นรายกรณี' : '');
            resultEl.textContent = cfg.result;

            current = { type, q, priority, total };
            animateTo(total);
        }

        // Card buttons open the calculator with their project type already chosen.
        document.querySelectorAll('[data-calc-type]').forEach(btn => {
            btn.addEventListener('click', e => {
                const radio = calc.querySelector(`input[name="projectType"][value="${btn.dataset.calcType}"]`);
                if (!radio) return;
                e.preventDefault();
                radio.checked = true;
                calculate();
                document.getElementById('calculator').scrollIntoView({ behavior: 'auto', block: 'start' });
            });
        });

        calc.addEventListener('change', e => calculate(e.target.name === 'addon' ? e.target : null));
        volumeEl.addEventListener('input', () => calculate());
        calculate();

        if (orderBtn) {
            calc.addEventListener('submit', e => {
                if (!messageBox) return;
                e.preventDefault();
                const { q, priority, total } = current;
                const cfg = q.cfg;
                const parts = [
                    `สวัสดีครับ สนใจโปรเจกต์: ${cfg.name}, ${volumeText(q.volume, cfg)}.`,
                    `ระดับความซับซ้อน: ${q.lvl.name.toLowerCase()}.`,
                    q.picked.length ? `ฟังก์ชันการใช้งาน: ${q.picked.map(a => a.label.charAt(0).toLowerCase() + a.label.slice(1)).join('; ')}.` : '',
                    priority !== 'normal' ? `${PRIORITY[priority].name}.` : '',
                    promoOn ? `ราคาประมาณจากเครื่องคำนวณ: ${rub(total)} พร้อมส่วนลดปีใหม่ 25% (ราคาเต็ม ${rub(q.price)})` : `ราคาโดยประมาณจากเครื่องคำนวณ: ${rub(q.price)}.`,
                    q.timeline ? `ระยะเวลาเบื้องต้น: ${daysText(q)}.` : `${daysText(q)}.`
                ].filter(Boolean);
                prefillOrder(parts.join('\n') + '\n\nเกี่ยวกับโจทย์: ', TYPE_KINDS[current.type]);
            });
        }
    }
    // "Наверх": smooth scroll to the very top, without leaving #top in the address.
    document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));

    /* ---------- Typography: no short word left hanging at the end of a line ---------- */
    const SHORT = /(^|[\s(«„"—–-])(в|во|и|а|с|со|к|ко|о|об|у|я|не|ни|но|да|или|на|по|за|из|от|до|для|при|без|под|над|как|так|что|это|же|ли|бы|мы|вы|их|её|его|то)\s+(?=\S)/gi;
    function typograph(root) {
        if (!/^ru/.test(document.documentElement.lang)) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: n => n.parentElement && n.parentElement.closest('script, style, textarea, code, pre, svg, [contenteditable]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        });
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const t = n.nodeValue;
            if (!/\s/.test(t)) continue;
            // Twice: "и в" needs both words glued in a row.
            const v = t.replace(SHORT, '$1$2\u00A0').replace(SHORT, '$1$2\u00A0').replace(/(\d)\s(₽|%|тыс\.|млн)/g, '$1\u00A0$2').replace(/\s([+−-]\d+\s?%)/g, '\u00A0$1');
            if (v !== t) n.nodeValue = v;
        }
    }
    typograph(document.body);
    document.addEventListener('DOMContentLoaded', () => typograph(document.body));
    window.addEventListener('load', () => typograph(document.body));

    /* ---------- Rows of toggles on phones ----------
       Buttons in a full row stretch to the width of the block; a button that wrapped
       to a shorter last row keeps its own size. */
    const narrow = matchMedia('(max-width: 640px)');
    function fitRows() {
        document.querySelectorAll('.shot-controls').forEach(row => {
            const items = [...row.children];
            items.forEach(el => el.classList.remove('is-grow'));
            if (!narrow.matches || items.length < 2) return;
            const lines = [];
            items.forEach(el => {
                const top = el.offsetTop;
                const line = lines.find(l => Math.abs(l.top - top) < 4);
                line ? line.items.push(el) : lines.push({ top, items: [el] });
            });
            const full = lines[0].items.length;
            lines.forEach((l, i) => {
                if (i === lines.length - 1 && lines.length > 1 && l.items.length < full) return;
                l.items.forEach(el => el.classList.add('is-grow'));
            });
        });
    }
    window.addEventListener('load', fitRows);
    document.addEventListener('DOMContentLoaded', fitRows);
    let fitTimer = 0;
    window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitRows, 120); });

    /* ---------- Motion ----------
       Everything here is decoration: content is visible without it,
       and prefers-reduced-motion turns it off. */
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1101px)');

    // Reveal on scroll.
    const revealables = document.querySelectorAll('[data-reveal], [data-process]');
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
        const io = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            entry.target.classList.remove('is-pending');
            io.unobserve(entry.target);
        }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        revealables.forEach(el => io.observe(el));
    } else {
        revealables.forEach(el => { el.classList.add('is-in'); el.classList.remove('is-pending'); });
    }

    // "Нам доверяют": the row animates in once; on touch screens a logo lights up near the middle of the screen.
    const clientRow = document.querySelector('.client-names');
    if (clientRow && 'IntersectionObserver' in window) {
        new IntersectionObserver((entries, obs) => entries.forEach(e => { if (e.isIntersecting) { clientRow.classList.add('is-in'); obs.disconnect(); } }), { threshold: 0.3 }).observe(clientRow);
        if (matchMedia('(hover: none)').matches) {
            const lit = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-lit', e.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
            clientRow.querySelectorAll('a').forEach(a => lit.observe(a));
        }
    } else if (clientRow) clientRow.classList.add('is-in');

    // Hero headline: the last word changes every few seconds.
    const rotator = document.querySelector('[data-rotator]');
    if (rotator && !reduceMotion.matches) {
        const words = [...rotator.children];
        let w = 0;
        setInterval(() => {
            if (document.hidden || rotator.getBoundingClientRect().bottom < 0) return;
            const prev = words[w];
            w = (w + 1) % words.length;
            words.forEach(el => el.classList.remove('is-out'));
            prev.classList.remove('is-on');
            prev.classList.add('is-out');
            words[w].classList.add('is-on');
        }, 2800);
    }

    // Hero showcase: a 3D stack of real project screens, switched on a timer.
    const showcase = document.querySelector('[data-showcase]');
    if (showcase) {
        const deck = showcase.querySelector('[data-deck]');
        const cards = showcase.querySelectorAll('.card');
        const groups = [cards, showcase.querySelectorAll('.deck-phone .slide'), showcase.querySelectorAll('.showcase-cap')];
        const total = cards.length;
        const fill = showcase.querySelector('.showcase-fill');
        const toggle = showcase.querySelector('[data-showcase-toggle]');
        const DURATION = 6000, VISIBLE = 4;
        let index = 0, started = performance.now(), paused = false, hovered = false, elapsed = 0, frame = 0;

        const load = i => groups.slice(0, 2).forEach(list => {
            const im = list[(i + total) % total].querySelector('img[data-src]');
            if (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
        });
        function show(i) {
            index = (i + total) % total;
            for (let k = 0; k < VISIBLE; k++) load(index + k);
            cards.forEach((card, j) => {
                const d = (j - index + total) % total;
                card.style.setProperty('--d', String(d));
                card.classList.toggle('is-far', d >= VISIBLE);
            });
            groups.forEach(list => list.forEach((el, j) => {
                el.classList.toggle('is-active', j === index);
                if (el.matches('a')) el.tabIndex = j === index ? 0 : -1;
            }));
            started = performance.now();
            elapsed = 0;
        }
        function tick(now) {
            if (!paused && !hovered) elapsed = now - started;
            else started = now - elapsed;
            const t = Math.min(1, elapsed / DURATION);
            if (fill) fill.style.transform = `scaleX(${t})`;
            if (t >= 1) show(index + 1);
            frame = requestAnimationFrame(tick);
        }
        function setPaused(value) {
            paused = value;
            toggle.setAttribute('aria-pressed', String(paused));
            toggle.setAttribute('aria-label', paused ? 'แสดงต่อ' : 'หยุดการแสดง');
        }
        showcase.querySelector('[data-showcase-prev]').addEventListener('click', () => show(index - 1));
        showcase.querySelector('[data-showcase-next]').addEventListener('click', () => show(index + 1));
        toggle.addEventListener('click', () => setPaused(!paused));
        cards.forEach((card, j) => card.addEventListener('click', () => { if (j !== index) show(j); }));
        showcase.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovered = true; });
        showcase.addEventListener('pointerleave', () => { hovered = false; });
        showcase.addEventListener('focusin', () => { hovered = true; });
        showcase.addEventListener('focusout', () => { hovered = false; });
        document.addEventListener('visibilitychange', () => { hovered = document.hidden; });
        show(0);
        if (reduceMotion.matches) {
            setPaused(true);
            if (fill) fill.style.transform = 'scaleX(1)';
        } else {
            frame = requestAnimationFrame(tick);
        }
        // Keep the timer from running while the hero is off screen.
        if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting && !reduceMotion.matches) { started = performance.now() - elapsed; frame = requestAnimationFrame(tick); }
        }).observe(showcase);

        // The stack turns after the mouse, only with a mouse on wide screens.
        showcase.addEventListener('pointermove', e => {
            if (!finePointer.matches || reduceMotion.matches) return;
            const r = showcase.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            deck.classList.add('is-tracking');
            deck.style.setProperty('--rx', `${(10 - y * 10).toFixed(2)}deg`);
            deck.style.setProperty('--ry', `${(-16 + x * 16).toFixed(2)}deg`);
        });
        showcase.addEventListener('pointerleave', () => {
            deck.classList.remove('is-tracking');
            deck.style.removeProperty('--rx');
            deck.style.removeProperty('--ry');
        });
    }

    // Page transitions: a dark curtain covers the page, the next page opens from under it.
    const curtain = document.querySelector('.curtain');
    if (curtain && !reduceMotion.matches) {
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href]');
            if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (a.target === '_blank' || a.hasAttribute('download')) return;
            const url = new URL(a.href, location.href);
            if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
            if (url.pathname === location.pathname && url.search === location.search) return;
            e.preventDefault();
            curtain.classList.add('is-covering');
            setTimeout(() => { location.href = url.href; }, 520);
        });
        // Coming back from the history cache: show the page again.
        window.addEventListener('pageshow', e => {
            if (!e.persisted) return;
            curtain.classList.remove('is-covering');
            document.documentElement.classList.remove('is-intro', 'is-entering');
        });
    }
})();