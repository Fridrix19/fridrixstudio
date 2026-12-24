/* FRIDRIX STUDIO — site scripts */
(function () {
    'use strict';

    /* ---------- Prices ----------
       Prices are calculated in rubles. Language versions show them in their own currency:
       i18n/i18n.cjs puts the Bank of Russia rate of the build date into CURRENCY. */
    const CURRENCY = {"code":"CNY","rate":12.4212,"step":50,"locale":"zh-CN"};
    const formatPrice = rubles => CURRENCY.code === 'RUB'
        ? Math.round(rubles).toLocaleString('zh-CN') + ' ₽'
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
        return a === 1 && b !== 11 ? '天' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? '天' : '天';
    };

    if (promoOn) {
        document.documentElement.classList.add('has-promo');
        const bar = document.createElement('div');
        bar.className = 'promo-bar';
        bar.innerHTML = `<a class="promo-bar__link" href="services.html#calculator"><b>−25%</b><span class="promo-bar__text promo-bar__text--long">新年优惠：所有项目 75 折，截至 1 月 15 日</span><span class="promo-bar__text promo-bar__text--short">所有项目 75 折，截至 1 月 15 日</span><span class="promo-bar__cta">计算</span></a>`;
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
                    <p class="promo-eyebrow">新年优惠 · 截至 2027 年 1 月 15 日</p>
                    <h2 class="h2" id="promo-title">工作室所有项目 75 折</h2>
                    <p class="promo-lead">网站、网店、网络服务、品牌形象或动态设计——每项产品价格降低四分之一。服务页面和计算器中的价格已包含折扣。</p>
                    <div class="promo-actions">
                        <a href="services.html#calculator" class="btn">按折扣价计算</a>
                        <a href="contact.html" class="btn btn--outline-light">提交需求</a>
                    </div>
                    <p class="promo-left">活动剩余： <b>${left} ${promoDays(left)}</b></p>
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
            burger.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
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
            `最多 ${formatPrice(100000)}`,
            `${formatPrice(100000)} – ${formatPrice(200000)}`,
            `${formatPrice(200000)} – ${formatPrice(400000)}`,
            `${formatPrice(400000)} 起`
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

    const ORDER_KINDS = { '网店': 'shop', '企业网站': 'site', 'Web 服务或数字产品': 'app', '设计与前端制作': 'ux', '产品概念': 'ux', '界面审查': 'ux' };
    document.querySelectorAll('[data-order]').forEach(btn => {
        btn.addEventListener('click', e => {
            if (!messageBox) return;
            e.preventDefault();
            const service = btn.closest('article')?.querySelector('h3')?.textContent.trim() || btn.dataset.order;
            prefillOrder(`您好！我对“${service}”服务感兴趣。

需求说明： `, ORDER_KINDS[btn.dataset.order]);
        });
    });

    // Support old links like contact.html?type=landing&price=80000
    const params = new URLSearchParams(location.search);
    const typeNames = {
        landing: '落地页', corporate: '企业网站', ecommerce: '网店',
        app: '应用', motion: '动态设计', identity: '品牌形象'
    };
    const TYPE_KINDS = { landing: 'site', corporate: 'site', ecommerce: 'shop', app: 'app', motion: 'motion', identity: 'brand' };
    if (messageBox && params.get('type')) {
        const t = typeNames[params.get('type')] || params.get('type');
        const price = parseInt(params.get('price'), 10);
        messageBox.value = `您好！我对这个项目感兴趣：${t}。` + (price ? `
计算器预估预算：${formatPrice(price)}。` : '') + '\n\n需求说明： ';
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
                if (statusEl) statusEl.textContent = '请填写姓名、联系方式和需求描述。';
                missing[0].focus();
                return;
            }
            const chosen = el => el && el.value ? el.options[el.selectedIndex].text : '';
            const lines = [
                `您好！我叫 ${name.value.trim()}。`,
                `联系方式：${contactEl.value.trim()}`,
                chosen(kindSelect) ? `项目类型：${chosen(kindSelect)}` : '',
                chosen(budgetSelect) ? `大致预算：${chosen(budgetSelect)}` : ''
            ].filter(Boolean);
            const text = lines.join('\n') + '\n\n' + messageBox.value.trim();
            // open the chat synchronously so popup blockers allow it
            const win = window.open(TG_URL, '_blank');
            if (win) { try { win.opener = null; } catch (err) { /* ignore */ } }
            copyText(text).then(ok => {
                if (statusEl) {
                    statusEl.textContent = ok
                        ? '需求文字已复制。请粘贴到 Telegram 聊天中并发送。'
                        : '无法自动复制——请选中“需求描述”字段中的文本，并发送到 Telegram。';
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
        { id: 'standard', name: '标准', coef: 1, time: 1,
          text: '常规用户场景、定制设计和基础功能。' },
        { id: 'advanced', name: '进阶', coef: 1.25, time: 1.2,
          text: '扩展场景、复杂界面、交互元素以及额外业务逻辑。' },
        { id: 'custom', name: '定制', coef: 1.5, time: 1.4, needsBrief: true,
          text: '非标准架构、复杂交互、扩展功能以及特殊技术要求。' }
    ];
    const PRIORITY = {
        normal: { mult: 1, name: '正常排期' },
        priority: { mult: 1.25, name: '优先实施' },
        first: { mult: 1.5, name: '插队优先' }
    };
    const BRIEF_DAYS = 30; // beyond this a range would be a guess

    // price / perUnit: rubles; days / daysPerUnit: working days.
    // requires: a module that has to be on for this one to make sense.
    const TYPES = {
        landing: {
            name: '落地页',
            result: '完成的响应式页面，带需求表单，已绑定域名，可直接投放广告。',
            base: 49000, baseText: '结构、原型、设计概念、响应式适配、需求表单、上线',
            unit: ['个区块', '个区块', '个区块'], unitAcc: '个区块', volumeName: '页面区块数',
            min: 4, max: 16, step: 1, value: 7, perUnit: 7200,
            unitText: '单个区块的设计与前端制作：首屏、优势、案例、价格方案、FAQ',
            days: { base: 4, perUnit: 0.4 },
            addons: [
                { id: 'copy', label: '文案撰写', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'anim', label: '复杂动画：GSAP、滚动场景', price: 24000, days: 2 },
                { id: 'cms', label: 'CMS：Tilda、WordPress 或 headless', price: 24000, days: 2 },
                { id: 'quiz', label: '页面内的问卷或计算器', price: 19000, days: 1.5 },
                { id: 'lang', label: '第二语言版本', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'seo', label: '基础 SEO、Yandex Metrica 与转化目标', price: 10000, days: 0.5 }
            ]
        },
        corporate: {
            name: '企业网站',
            result: '多页面企业网站，采用统一的设计系统、响应式布局和联系表单。',
            base: 48000, baseText: '结构、设计系统、页头和页脚、响应式适配、留言表单、上线',
            unit: ['个页面', '个页面', '个页面'], unitAcc: '个页面', volumeName: '独立页面数',
            min: 3, max: 20, step: 1, value: 6, perUnit: 14400,
            unitText: '单个模板的设计与前端制作：首页、公司介绍、服务、联系方式',
            days: { base: 5, perUnit: 0.8 },
            addons: [
                { id: 'copy', label: '文案撰写', perUnit: 3600, daysPerUnit: 0.3 },
                { id: 'cms', label: '可自主编辑的 CMS', price: 34000, days: 3 },
                { id: 'blog', label: '博客或新闻栏目', price: 24000, days: 2 },
                { id: 'crm', label: '需求推送至 CRM 或 Telegram', price: 14000, days: 1 },
                { id: 'lang', label: '第二语言版本', perUnit: 2400, daysPerUnit: 0.2 },
                { id: 'seo', label: '基础 SEO、Yandex Metrica 与转化目标', price: 14000, days: 1 }
            ]
        },
        ecommerce: {
            name: '网店',
            result: '可运营的网店：带筛选的商品目录、商品卡片、购物车和结算流程。',
            base: 96000, baseText: '带筛选的商品目录、商品卡片、购物车、结算、响应式适配',
            unit: ['个模板', '个模板', '个模板'], unitAcc: '个模板', volumeName: '额外页面模板数',
            min: 2, max: 15, step: 1, value: 5, perUnit: 12000,
            unitText: '首页、促销、品牌、配送、关于商店等页面',
            days: { base: 8, perUnit: 0.8 },
            addons: [
                { id: 'pay', label: '在线支付：YooKassa 或 Stripe', price: 29000, days: 2 },
                { id: 'admin', label: '商品与订单管理后台', tiers: {
                    standard: [67000, 5, '商品、分类、订单及状态'],
                    advanced: [96000, 7, '另含经理角色、库存、销售报表、数据导出'],
                    custom: [134000, 10, '另含数据看板、操作日志、自定义订单处理流程'] } },
                { id: 'delivery', label: '运费计算：CDEK、俄罗斯邮政', price: 29000, days: 2 },
                { id: 'crm', label: '订单同步至 CRM', price: 14000, days: 1 },
                { id: 'account', label: '买家个人中心', tiers: {
                    standard: [38000, 3, '登录、订单历史、收货地址'],
                    advanced: [48000, 4, '另含社交账号登录、收藏、积分奖励'],
                    custom: [67000, 5, '另含订阅、会员积分计划、CRM 同步'] } },
                { id: 'import', label: '从 1C 或 Excel 导入商品目录', price: 38000, days: 3 },
                { id: 'seo', label: '商品目录 SEO 与 Yandex Metrica', price: 19000, days: 1.5 }
            ]
        },
        app: {
            name: 'Web 服务',
            result: '可运行的 Web 服务：界面、用户场景以及所选的服务端模块，随时可以上线。',
            base: 48000, baseText: '用户场景、原型、UI 组件库、项目配置',
            unit: ['个页面', '个页面', '个页面'], unitAcc: '个页面', volumeName: '界面页面数',
            min: 5, max: 40, step: 1, value: 12, perUnit: 10800,
            unitText: '单个页面的设计与前端开发，含所有状态',
            days: { base: 5, perUnit: 0.8 },
            from: ['backend'], // a web service starts with a server
            addons: [
                { id: 'backend', label: '服务端：API 与数据库', price: 86000, days: 6 },
                { id: 'arch', label: '复杂架构：角色与权限、队列、后台任务', price: 96000, days: 7, requires: 'backend' },
                { id: 'integrations', label: '集成：支付、CRM、外部 API', price: 48000, days: 3 },
                { id: 'admin', label: '管理后台', requires: 'backend', tiers: {
                    standard: [67000, 5, '列表、卡片及核心数据搜索'],
                    advanced: [96000, 7, '另含员工权限、筛选、导出、报表'],
                    custom: [134000, 10, '另含数据看板、操作日志、审批流程'] } },
                { id: 'auth', label: '用户登录与角色权限', tiers: {
                    standard: [24000, 2, '注册、登录、找回密码、单一角色'],
                    advanced: [34000, 3, '另含多种角色、社交账号或 Telegram 登录'],
                    custom: [48000, 4, '另含双因素登录、SSO、灵活的访问权限'] } },
                { id: 'tg', label: 'Telegram 机器人或 Mini App', price: 38000, days: 3 },
                { id: 'ds', label: 'Figma 设计系统', price: 29000, days: 2 }
            ]
        },
        motion: {
            name: '动态设计',
            result: '按约定格式渲染的成品视频。',
            baseText: '简报、参考资料、风格帧以及前 10 秒动画',
            unit: ['秒', '秒', '秒'], unitAcc: '秒', volumeName: '视频时长（秒）',
            min: 10, max: 120, step: 5, value: 30, included: 10,
            unitText: '前十秒之外的每一秒',
            // For motion the level sets the price itself: what is animated matters more than how long.
            levels: [
                { id: 'simple', name: '现有图形', base: 10000, perUnit: 600, days: { base: 1, perUnit: 0.05 },
                  text: '现有图形的简单动画：文字、Logo、图标、转场。' },
                { id: '2d', name: '定制 2D', base: 20000, perUnit: 1200, days: { base: 2, perUnit: 0.1 },
                  text: '定制 2D 动画：原创图形、角色、复杂转场。' },
                { id: 'complex', name: '3D 与特效', base: 40000, perUnit: 2000, days: { base: 4, perUnit: 0.2 },
                  text: '复杂动画、3D 元素和视觉特效。' }
            ],
            addons: [
                { id: 'script', label: '脚本与分镜', price: 10000, days: 1 },
                { id: 'scenes', label: '多场景：超过五次构图切换', price: 10000, days: 1 },
                { id: 'illus', label: '从零绘制插画与角色', price: 29000, days: 2 },
                { id: 'sound', label: '音乐与音效设计', price: 7000, days: 0.5 },
                { id: 'formats', label: '额外格式：9:16 和 1:1', price: 10000, days: 1 },
                { id: 'lottie', label: '导出为 Lottie 供网站使用', price: 7000, days: 0.5 }
            ]
        },
        identity: {
            name: '品牌形象',
            result: 'Logo、配色、字体和 PDF 品牌指南，供设计师和合作方使用。',
            base: 31000, baseText: '市场分析、配色与字体、PDF 品牌指南',
            unit: ['个概念', '个概念', '个概念'], unitAcc: '个概念', volumeName: 'Logo 概念数',
            min: 2, max: 5, step: 1, value: 3, perUnit: 9600,
            unitText: '单独一个 Logo 方向，附演示',
            days: { base: 4, perUnit: 1.5 },
            addons: [
                { id: 'book', label: '扩展版品牌手册', price: 29000, days: 3 },
                { id: 'print', label: '名片、信纸及其他物料', price: 14000, days: 1.5 },
                { id: 'pattern', label: '图标与品牌图案', price: 14000, days: 1.5 },
                { id: 'social', label: '社交媒体视觉设计', price: 12000, days: 1 },
                { id: 'logoanim', label: '动态 Logo', price: 12000, days: 1.5 }
            ]
        }
    };

    const rub = formatPrice;
    const plural = (n, one, few, many) => new Intl.PluralRules('zh-CN').select(n) === 'one' ? one : many;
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
            ? `<s class="price-old">${rub(full)} 起</s> <span class="price-new">${rub(promoPrice(full))} 起</span>`
            : `${rub(full)} 起`;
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
                : a.perUnit ? `每${cfg.unitAcc} +${rub(a.perUnit)}` : `+${rub(a.price)}`;
            const need = a.requires ? `，需要${cfg.addons.find(x => x.id === a.requires).label.split(':')[0].toLowerCase()}` : '';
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
            ? `${q.timeline[0] === q.timeline[1] ? q.timeline[0] : q.timeline[0] + '–' + q.timeline[1]} ${plural(q.timeline[1], '个工作日', '个工作日', '个工作日')}`
            : '工期在技术需求确认后确定';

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

            baseHint.textContent = `基础配置 — ${rub(q.base)}：${cfg.baseText}。`;
            volumeHint.textContent = `每${cfg.unitAcc} ${rub(q.perUnit)}：${cfg.unitText}。`;
            levelHint.textContent = q.lvl.text;
            volumeOut.textContent = volumeText(q.volume, cfg);

            const lines = [
                ['基础配置', q.base],
                [cfg.included ? `${volumeText(q.units, cfg)}（超出前 ${cfg.included}）` : volumeText(q.volume, cfg), q.volumeCost]
            ];
            if (q.coef > 1) lines.push([`“${q.lvl.name}”级别，+${Math.round((q.coef - 1) * 100)}%`, q.core - q.core / q.coef]);
            q.picked.forEach(a => lines.push([a.tiers && q.lvl.id !== 'standard' ? `${a.label}，“${q.lvl.name}”级别` : a.label, addonPrice(a, q.volume, q.lvl.id)]));
            // Tiered modules show what they include at the chosen level.
            cfg.addons.filter(a => a.tiers).forEach(a => {
                addonsEl.querySelector(`[data-addon-tag="${a.id}"]`).textContent = addonTag(a, cfg, q.lvl.id);
            });
            if (q.mult > 1) lines.push([`${PRIORITY[priority].name}, +${Math.round((q.mult - 1) * 100)}%`, (q.core + q.modules) * (q.mult - 1)]);
            const total = promoOn ? promoPrice(q.price) : q.price;

            metaEl.textContent = `${cfg.name} · ${volumeText(q.volume, cfg)} · ${cfg.levels ? q.lvl.name : '级别“' + q.lvl.name + '»'}`;
            linesEl.innerHTML = lines.filter(l => l[1] > 0).map(([label, v]) =>
                `<li><span>${label}</span><b>${rub(Math.round(v / 100) * 100)}</b></li>`
            ).join('') + (promoOn ? `<li class="result-promo"><span>新年折扣 −25%</span><b>−${rub(q.price - total)}</b></li>` : '');
            if (oldEl) oldEl.textContent = promoOn ? rub(q.price) : '';
            daysEl.textContent = daysText(q) + (q.timeline && q.mult > 1 ? '。能否缩短工期需单独确认' : '');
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
                    `您好！我对这个项目感兴趣：${cfg.name}，${volumeText(q.volume, cfg)}。`,
                    `复杂度级别：${q.lvl.name.toLowerCase()}。`,
                    q.picked.length ? `功能：${q.picked.map(a => a.label.charAt(0).toLowerCase() + a.label.slice(1)).join('; ')}。` : '',
                    priority !== 'normal' ? `${PRIORITY[priority].name}.` : '',
                    promoOn ? `计算器估算费用：${rub(total)}（含新年 25% 折扣，原价 ${rub(q.price)}）。` : `计算器预估费用：${rub(q.price)}。`,
                    q.timeline ? `预计工期：${daysText(q)}。` : `${daysText(q)}.`
                ].filter(Boolean);
                prefillOrder(parts.join('\n') + '\n\n需求说明： ', TYPE_KINDS[current.type]);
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
            toggle.setAttribute('aria-label', paused ? '继续播放' : '暂停播放');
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