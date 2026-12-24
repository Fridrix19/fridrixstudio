// The diagrams describe each deployment separately. Lane numbers index the actors.
const architectureNodes = [
    ['橱窗', 'HTML · CSS · JavaScript', '商品目录', 'Nuxt 从 _proto 输出现成页面。浏览器请求 /api/catalog，更新价格和可售商品列表。搜索和筛选在客户端完成。'],
    ['个人中心', '订单 · 聊天 · 收藏', '会话', '登录后，服务器设置 cookie。对于每个需要授权的请求，它都会校验会话和数据所有者。个人中心中可查看订单、余额、对话和已保存的商品。'],
    ['运营后台', 'Vue 3 · PrimeVue', '角色', '员工在 /admin 页面处理商品、订单和咨询。后台使用独立的会话。/api/admin 处理器会校验对相应板块的访问权限。'],
    ['Nuxt 4 / Nitro', 'TypeScript · HTTP API', '', '处理器接收请求，校验字段和权限，并调用服务端函数。下单时先校验买家数据，再在 PostgreSQL 中执行操作。客户端收到结果，或带有具体字段的错误信息。'],
    ['PostgreSQL', '事务与关联', 'SQL', 'pg 驱动将 Nitro 与数据库连接起来。商品与套餐关联，订单与用户和套餐关联。余额变动记录在 ledger_entries 中。对话使用 chat_threads 和 chat_messages。'],
    ['俄罗斯央行', '按设置自动更新汇率', 'XML', '启用自动汇率后，处理器会按计划从俄罗斯央行的 XML 获取美元汇率。服务器加上设定的加价，并将结果保存到 settings。如果数据源故障，数据库中保留原有汇率。'],
    ['邮件', 'Unisender Go 或日志', '通知', '服务器生成包含登录验证码和通知的邮件。发送使用 Unisender Go。在开发模式下，邮件会写入日志。这与个人中心内的通知是两个独立的渠道。']
];

const interactions = {
    tugrik: {
        label: '使用余额购买',
        actors: ['橱窗', 'Nitro API', 'PostgreSQL', '发货'],
        steps: [
            [0,1,'GET /api/catalog/:slug','打开服务套餐'],
            [1,2,'商品、套餐和汇率','读取最新条款'],
            [2,1,'计算所需数据','价格、币种和手续费'],
            [1,0,'卢布价格','显示购买选项'],
            [0,1,'POST /api/orders','套餐、字段和请求密钥'],
            [1,2,'place_order','检查余额并扣款'],
            [2,1,'已支付订单','交易完成'],
            [1,3,'fulfillOrder','卡片、密钥或人工发货'],
            [1,2,'重新读取订单','处理后检查状态'],
            [2,1,'订单记录','状态和发货时间'],
            [1,0,'订单状态','返回最新状态']
        ],
        note: '如果余额不足，交易会在发货前中止。通过测试支付服务商充值是一个独立的场景。支付状态本身并不意味着订单已完成。'
    },
    polka: {
        label: '加入收藏',
        actors: ['橱窗', 'Nitro API', 'PostgreSQL', '个人中心'],
        steps: [
            [0,1,'POST /api/auth/login','点选收藏后登录'],
            [1,2,'查找账号','检查用户状态'],
            [1,2,'创建会话','保存令牌哈希和有效期'],
            [1,0,'会话 Cookie','回到之前保存的选择'],
            [0,1,'POST /api/favorites','传递 slug 标识符'],
            [1,2,'INSERT 到 favorites','关联用户与商品'],
            [1,0,'确认','保持收藏为选中状态'],
            [3,1,'GET /api/favorites','加载已保存的商品'],
            [1,2,'favorites + products','获取商品数据'],
            [1,3,'收藏列表','在个人中心显示商品']
        ],
        note: '图中展示的是首次密码登录。会话有效时会跳过登录步骤。重复保存在数据库层面被忽略，API 出错时界面会将收藏恢复到原来的状态。'
    },
    vexel: {
        label: '订单对话',
        actors: ['个人中心', 'Nitro API', 'PostgreSQL', '运营人员'],
        steps: [
            [0,1,'POST /api/chats/send','文本或文件及订单号'],
            [1,2,'订单校验','核对订单与所有者'],
            [1,2,'会话中的消息','写入文本并更新计数'],
            [1,0,'确认','返回会话和消息'],
            [3,1,'GET /api/admin/chats/:id','在后台打开对话'],
            [1,3,'对话记录','校验员工权限后'],
            [3,1,'运营人员回复','POST /api/admin/chats/:id/send'],
            [1,2,'写入回复','消息与通知'],
            [0,1,'GET /api/chats/thread','传入 order 和 after'],
            [1,2,'获取新记录','仅限指定 ID 之后的消息'],
            [1,0,'更新对话','在个人中心显示回复']
        ],
        note: '个人中心定期请求新消息。每个订单有单独的对话。如果订单不属于该用户，服务器不会开放对话。'
    }
};

// arch: { nodes: [[name, subtitle, wire, description]], top, core, bottom (node indexes),
//         intro, flow: { label, heading, actors, steps: [[from, to, label, detail]], note } }
function mountArchitecture(host, title, arch) {
    const nodes = arch.nodes, route = arch.flow;
    const top = arch.top || [0,1,2], core = arch.core ?? 3, bottom = arch.bottom || [4,5,6];
    const node = i => {
        const [name, subtitle, link] = nodes[i];
        return `<div class="arch-unit">
            <button type="button" class="arch-node" aria-controls="node-info" aria-pressed="${i===core}" data-node="${i}">
                <b>${name}</b><span>${subtitle}</span>
            </button>
            ${link ? `<span class="arch-wire">${link}</span>` : ''}
        </div>`;
    };
    const sequence = !route ? '' : route.steps.map(([a,b,label,detail],i) => {
        const start = Math.min(a,b), distance = Math.abs(a-b);
        return `<li class="arch-message ${a>b?'reverse':''}" style="--start:${start};--distance:${distance}">
            <span class="arch-number">${String(i+1).padStart(2,'0')}</span>
            <div class="arch-path">
                <span class="arch-direction">${route.actors[a]} → ${route.actors[b]}</span>
                <b>${label}</b><span class="arch-line" aria-hidden="true"></span>
                <span>${detail}</span>
            </div>
        </li>`;
    }).join('');
    host.innerHTML = `
        <h2 class="h2">${arch.title || '架构 ' + title}</h2>
        ${arch.intro ? `<p>${arch.intro}</p>` : ''}
        ${route ? `<div class="shot-controls" role="group" aria-label="示意图视图">
            <button type="button" class="filter-btn" aria-pressed="true" aria-controls="components">组件</button>
            <button type="button" class="filter-btn" aria-pressed="false" aria-controls="sequence">${route.label}</button>
        </div>` : ''}
        <div class="arch-panel" id="components">
            <p class="arch-hint">${arch.hint || '选择一个组件，了解它的作用'}</p>
            ${top.length ? `<div class="arch-row" style="--cols:${top.length}">${top.map(node).join('')}</div>` : ''}
            <div class="arch-core">${node(core)}</div>
            ${bottom.length ? `<div class="arch-row arch-bottom" style="--cols:${bottom.length}">${bottom.map(node).join('')}</div>` : ''}
            <div id="node-info" aria-live="polite" aria-atomic="true"></div>
        </div>
        ${route ? `<div class="arch-panel" id="sequence" hidden>
            <h3>${route.heading}</h3>
            <div class="arch-actors" aria-hidden="true" style="--cols:${route.actors.length}">${route.actors.map(name=>`<b>${name}</b>`).join('')}</div>
            <ol class="arch-steps" style="--cols:${route.actors.length}">${sequence}</ol>
            <p class="arch-note">${route.note}</p>
        </div>` : ''}`;
    const info = host.querySelector('#node-info');
    const compact = matchMedia('(max-width: 680px)');
    function placeInfo() {
        if (compact.matches) host.querySelector('.arch-node[aria-pressed=true]').after(info);
        else host.querySelector('#components').append(info);
    }
    compact.addEventListener('change', placeInfo);
    function selectNode(index) {
        const [name,,, description] = nodes[index];
        info.innerHTML = `<h3>${name}</h3><p>${description}</p>`;
        host.querySelectorAll('[data-node]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
        placeInfo();
    }
    selectNode(core);
    host.querySelectorAll('[data-node]').forEach((btn,i)=>btn.addEventListener('click',()=>{
        selectNode(i);
        if (compact.matches) btn.scrollIntoView({block:'nearest'});
    }));
    const modes = route ? host.querySelector('.shot-controls').querySelectorAll('button') : [];
    modes.forEach(button=>button.addEventListener('click',()=>{
        modes.forEach(btn=>{
            btn.setAttribute('aria-pressed',String(btn===button));
            document.getElementById(btn.getAttribute('aria-controls')).hidden = btn!==button;
        });
    }));
    function openDiagram() {
        if (!['#architecture', '#requests'].includes(location.hash)) return;
        if (modes.length) modes[location.hash === '#requests' ? 1 : 0].click();
        host.scrollIntoView({behavior: 'instant'});
    }
    window.addEventListener('hashchange', openDiagram);
    document.fonts.ready.then(openDiagram);
}

// Each module pairs a user action with real captured UI states.
const caseStudies = {
    tugrik: {
        title: 'Tugrik',
        previews: [['catalog','商品目录'],['first','套餐'],['card','银行卡']],
        roles: [
            ['规划设计', '区分了购买现成方案和按指定金额开卡两种流程。'],
            ['UI/UX 与 Frontend', '制作了套餐卡片，并将其与计算关联，无需刷新页面。'],
            ['后端与集成', '实现了汇率和手续费计算、余额校验以及购买记录。']
        ],
        category: '金融科技 · 订阅',
        description: '用卢布支付海外订阅的服务。从目录搜索到选择套餐和计算手续费。',
        concept: '订阅到底要花多少钱？',
        audience: '对于续订 Figma 的设计师来说，美元价格只回答了一半问题。还需要看到手续费、卢布总价，并了解卡片信息会发送到哪里。',
        scope: '我们设计了两条路径。如果已知服务，搜索会引导至其套餐。如果目录中没有该服务，可以选择所需面额的虚拟卡。',
        design: '每一步只有一个强调色',
        visual: '首页上，青柠色色条突出服务名称。在商品目录中，同一颜色标出当前筛选，在计算环节中则把视线引向最终金额。石墨色面板将选择与确认区分开来。',
        fonts: ['Unbounded', 'Manrope', 'IBM Plex Mono'],
        palette: ['#0C1611', '#12B76A', '#C8F542', '#F3F5EE'],
        mobile: '在窄屏上，我们把分类改为横向滚动条。方案参数排成一列，选择入口紧跟在价格下方。',
        modules: [
            ['找到 Figma', '我们把搜索、筛选和卡片整合到一个板块中。只需输入名称的前几个字母，总列表中就只留下匹配的条目。', [['tiles','所有服务'],['results','搜索“fig”'],['catalog','章节']]],
            ['比较套餐', '我们将套餐选择与功能说明和价格计算关联起来。从 Professional 切换到 Enterprise 时，方案内容、手续费和按钮上的金额都会随之变化。', [['first','Professional'],['last','Enterprise'],['plan','Figma 商品卡片']]],
            ['选择卡片', '对于一次性购买，我们设计了通过美元卡完成的流程。页面汇集了开卡条件、面额选择和收款地址。登录后可访问钱包和订单。', [['card','银行卡'],['login','登录'],['help','帮助']]]
        ],
        client: '我们通过 mc:catalog 事件将目录与 API 关联。收到有效商品和价格后，店面无需刷新即可更新计数和列表。搜索对输入做 120 毫秒的延迟处理，卡片分批渲染。',
        service: '在服务器端，我们考虑了套餐的币种和商品手续费。美元价格使用设置中的汇率，并支持根据俄罗斯银行的 XML 更新。订单中会保留购买时的汇率。',
        database: '我们在 PostgreSQL 中将商品与套餐和订单关联。place_order 函数在计算期间锁定用户记录并检查余额。余额不足时不会扣款。使用相同键的重复请求会返回原始订单。',
        testing: 'API 测试覆盖了购买和重复提交的检查。在客户端，我们限制了目录首次渲染的数据量。',
        result: '用户可以找到订阅、比较套餐并看到完整金额。员工在后台管理商品和套餐，服务器记录订单和资金流水。',
        diagram: '价格如何变成订单'
    },
    polka: {
        title: 'Polka',
        previews: [['tiles','索引'],['last','订阅'],['card','银行卡']],
        wideModule: 0,
        roles: [
            ['目录结构', '规划了从精选或栏目到订阅页面的路径。'],
            ['设计与前端制作', '把报纸式网格移植到手机屏幕上，并为不同服务制作了模板。'],
            ['API 与数据库', '将店面与套餐关联，并加入了在账户中保存收藏的功能。']
        ],
        category: '订阅目录 · Web 服务',
        demo: 'https://polka-web.vercel.app/',
        description: '杂志风格的海外订阅目录。栏目和编辑精选帮助用户挑选服务、比较套餐并进入下单。',
        concept: '没有明确目标时该选什么？',
        audience: '读者可能只知道自己的需求——比如找一部晚上看的电影。我们在头版展示了带价格的精选，并在目录中整理了栏目索引，方便想浏览全部选项的人。',
        scope: '每个服务都有独立页面，列出订阅选项。可以先把选择加入收藏，登录后再回到已保存的商品和订单。',
        design: '按报纸规则设计的导航',
        visual: '我们用刊头、栏目导航和“本期内容”栏组成了头版。衬线字体区分标题和正文。细线将名称与价格连接起来，朱红色标出当前栏目。',
        fonts: ['Playfair Display', 'Golos Text', 'JetBrains Mono'],
        palette: ['#1A1712', '#D8431C', '#F2EDE3', '#FBF8F1'],
        mobile: '在手机上，多栏布局变为依次排列的区块。栏目可单独滚动，服务名称旁保留价格、条件和选择按钮。',
        modules: [
            ['打开栏目', '我们用带条目数量的索引代替了冗长的菜单。可以按栏目浏览目录，也可以输入前几个字母查找具体订阅。', [['catalog','目录'],['tiles','索引'],['results','搜索“net”']]],
            ['挑选订阅', 'Netflix 有两个方案。我们保留了价格行和手续费行的位置，以便在 Standard 和 Premium 之间切换时快速比较总价。', [['plan','Netflix'],['first','Standard'],['last','Premium']]],
            ['返回选择', '对于未登录的访客，我们把登录和注册放在同一个跨页上。如果在登录前把服务加入收藏，网站会记住选择，并在登录后完成操作。', [['login','登录'],['card','卡片条款'],['help','帮助']]]
        ],
        client: '我们搭建了统一的页眉、栏目导航和各服务页面的模板。索引中的查询通过页面地址传递到目录。客户端保存所选分类、搜索词和已显示的条目数。',
        service: 'API 为索引页筛选在售商品，并找出各套餐中最低的可用价格。员工通过 Vue 管理后台调整商品。公开橱窗会更新价格并隐藏不可用的商品。',
        database: '收藏以用户与商品的关联形式存储。重复添加不会创建第二条记录。删除时服务器会校验所有者，下次进入时列表会请求最新的商品数据。',
        testing: '为了快速响应，书签会立即切换。如果请求失败，则恢复到之前的状态。测试覆盖重复添加和列表内容。',
        result: 'Polka 的目录有两个入口：精选合集和搜索。两者都通向带套餐的商品详情。收藏、订单历史和商品管理由共用平台负责。',
        diagram: '收藏时发生了什么'
    },
    vexel: {
        title: 'Vexel',
        previews: [['catalog','商品目录'],['first','面额'],['help','帮助']],
        wideModule: 1,
        roles: [
            ['用户场景', '设计了从搜索到充值、再到针对具体订单发起咨询的流程。'],
            ['界面', '用常规输入框、按钮和开关搭建了终端风格的面板。'],
            ['服务端逻辑', '区分了买家和运营人员对会话的访问权限，并将消息与订单关联。']
        ],
        category: '数字服务 · Web 服务',
        description: '终端风格的订阅和游戏充值商店。用户选择服务和金额，跟踪订单状态，并可寻求帮助。',
        concept: '如何不用命令也能使用终端？',
        audience: '给 Steam 充值的玩家需要清晰的面额和最终金额。这类用户熟悉控制台的视觉语言，但为了购物而输入命令会很不方便。',
        scope: '我们把终端命令行变成了普通搜索，目录变成链接，命令变成按钮。客服团队在单独的面板中查看订单相关咨询。',
        design: '窗口、表格和输入行',
        visual: '我们把工作区划分为带地址栏的窗口。琥珀色突出显示命令和所选面额。等宽数字让价格列保持整齐，粉色标出重要操作和消息。',
        fonts: ['Press Start 2P', 'Fira Code'],
        palette: ['#0E0D0A', '#FFB000', '#5CE1E6', '#FF5E7E'],
        mobile: '在手机上，各面板上下排列。搜索栏仍是输入框，面额切换和计算结果占满全部可用宽度。',
        modules: [
            ['前往商品目录', '左侧是分区列表，右侧是搜索栏。输入“ste”后只剩下 Steam 卡片。清除筛选后恢复完整列表。', [['catalog','章节'],['results','搜索“ste”'],['tiles','所有服务']]],
            ['选择面额', '我们为每种面额设置了单独的按键，并标注卢布价格。选择后，高亮、说明文字和相邻窗口中的计算都会随之变化。', [['first','20 USD'],['last','100 USD'],['plan','Steam 页面']]],
            ['获取帮助', '在帮助页面上，我们把常见情况放在最显眼的位置。针对购买相关问题，在个人中心中提供了单独的会话。运营人员可以看到具体订单的上下文。', [['help','帮助'],['login','登录'],['card','银行卡']]]
        ],
        client: '我们搭建了可复用的选择与计算面板。所选选项保存在页面状态中，因此切换时只更新相关字段。IntersectionObserver 监测计算区域是否可见，并控制紧凑型支付栏。',
        service: '我们将常规客服与订单沟通分开。服务器在打开会话前会核实订单归属。发送第一条消息后即创建对话，运营人员可在管理后台中看到。',
        database: '在 PostgreSQL 中，消息关联到对话，对话关联到用户，必要时还关联到订单。获取更新时，客户端传入最后一条消息的 ID。API 只返回更新的记录，并将对话标记为已读。',
        testing: '自动化测试中包含聊天和访问权限的检查。在客户端，我们限制了消息列表的刷新频率，并为开启“减少动态效果”的用户关闭了面板出现动画。',
        result: '商品目录、面额选择、费用计算和个人中心登录都在统一的终端界面中完成。服务器维护订单状态，运营人员可以在与订单绑定的对话中回复。',
        diagram: '客服消息的流转路径'
    }
};

// Only local editorial content goes into these templates.
// Every case follows one story: hero, cover, context, solution, process, visual concept,
// interface demo, technical implementation, materials, result. A part is shown only
// when the case has data for it, and the parts are numbered in the order they appear.
function renderCaseStudy(id, data, nextTitle, zoom) {
    const platform = Object.hasOwn(interactions, id);
    const main = document.querySelector('main');
    const back = main.querySelector('.back-link');
    const cta = main.querySelector('.product-cta');
    const next = main.querySelector('.next-project');
    const box = document.getElementById('lightbox');
    const story = document.createElement('article');
    story.className = 'story story-' + id;
    main.replaceChildren(story, cta, next, box);
    next.querySelector('.next-title').textContent = nextTitle;
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', data.title + (platform ? ' — 服务首页' : ' — 项目封面'));

    const custom = key => key.includes('/');
    const imagePath = key => custom(key) ? encodeURI(key) : '../img/cases/' + (['desktop','mobile'].includes(key) ? '' : 'screens/') + id + '-' + key + '.webp';
    const thumbPath = key => custom(key) ? imagePath(key) : imagePath(key + '-thumb');
    const coverKey = data.phones ? data.phones[0][0] : data.cover || 'desktop';
    const zoomImage = (key, label) => {
        const hero = key === coverKey;
        const mobile = key === 'mobile' || key.endsWith('-m');
        const size = custom(key) ? '' : mobile ? 'width="585" height="1266"' : hero ? 'width="1440" height="960"' : 'width="1485" height="1013"';
        return `<button type="button" class="case-screen" data-shot="${key}" aria-label="放大 — ${label}">
            <img src="${imagePath(key)}" alt="${label}" ${size} ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        </button>`;
    };
    const group = (shots, name) => shots.length < 2 ? '' : `<div class="shot-controls" role="group" aria-label="${name}">
        ${shots.map(([,label],i)=>`<button type="button" class="filter-btn" aria-pressed="${!i}">${label}</button>`).join('')}
    </div>`;
    const modules = data.modules || [];
    const count = String(modules.length).padStart(2, '0');
    // Phone screens stand side by side on the page, never inside a window frame.
    const phones = (shots, name) => `<div class="study-phones" data-count="${shots.length}">${shots.map(([key,label])=>`<figure class="study-phone">
        ${zoomImage(key, name + ' — ' + label)}
        <figcaption>${label}</figcaption>
    </figure>`).join('')}</div>`;
    function moduleBlock([title, text, shots, kind], i) {
        return `<section class="study-module${data.wideModule === i ? ' wide-module' : ''}${kind === 'phones' ? ' phone-module' : ''}" data-sequence="${i}" data-reveal>
            <div class="module-copy">
                <span class="module-count">${String(i+1).padStart(2,'0')} / ${count}</span>
                <h3>${title}</h3>
                <p>${text}</p>
                ${kind === 'phones' ? '' : group(shots, title)}
            </div>
            ${kind === 'phones' ? phones(shots, title) : `<div class="study-stage">${zoomImage(shots[0][0], title + ' — ' + shots[0][1])}</div>`}
        </section>`;
    }
    const mobileShots = platform ? [['mobile','首页'],['catalog-m','商品目录'],['plan-m','选择套餐']] : (data.mobileShots || []);
    const designShot = !mobileShots.length && data.designShot;
    const technical = platform ? [
        ['Frontend', data.client],
        ['Backend 与 API', data.service],
        ['数据模型', data.database],
        ['测试与优化', data.testing]
    ] : (data.tech || []);
    const stack = platform ? ['JavaScript', 'TypeScript', 'Nuxt 4', 'Vue 3', 'PrimeVue', 'PostgreSQL'] : (data.stack || []);
    const chips = list => list.length ? `<ul class="chips">${list.map(s=>`<li class="chip">${s}</li>`).join('')}</ul>` : '';
    const status = platform ? '订单从内部余额中支付。当前版本的充值接入的是测试支付服务商。' : data.status;
    const cover = data.video
        ? `<div class="study-video"><iframe src="https://player.vimeo.com/video/${data.video}?dnt=1&title=0&byline=0&portrait=0" title="${data.title} — 视频" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
        : zoomImage(coverKey, data.title + (platform ? ' — 首页' : ' — 封面'));
    const fontRoles = data.fontRoles || ['标题','文字','图注'];
    const materials = data.materials || [];
    const material = ({title, file}) => {
        const pdf = /\.pdf$/i.test(file);
        return `<div class="pdf-item${pdf ? '' : ' image-document-item'}">
            <div class="pdf-item-header">
                <h3 class="pdf-item-title">${title}</h3>
                <a href="${encodeURI(file)}" target="_blank" rel="noopener noreferrer" class="link">${pdf ? '打开 PDF' : '打开图片'} ↗</a>
            </div>
            ${pdf
                ? `<div class="pdf-viewer-wrapper"><iframe src="${encodeURI(file)}#toolbar=0&navpanes=0&scrollbar=1" title="${title}" loading="lazy"></iframe></div>`
                : `<div class="image-document-viewer"><img src="${encodeURI(file)}" alt="${title}" loading="lazy" decoding="async"></div>`}
        </div>`;
    };

    // Numbered section labels follow the parts actually present on the page.
    let part = 0;
    const label = name => `<span class="case-label"><i>${String(++part).padStart(2,'0')}</i>${name}</span>`;
    const roleLine = data.roleLine || 'UI/UX 设计 · Frontend · Backend';
    const meta = [
        data.year ? ['年份', data.year] : null,
        ['作品', roleLine],
        stack.length ? ['技术栈', stack.join(', ')] : null
    ].filter(Boolean);
    const sections = [];
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('背景与任务')}<h2 class="h2">${data.concept}</h2></div>
            <div class="case-text"><p>${data.audience}</p></div>
        </section>`);
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('解决方案')}</div>
            <div class="case-text"><p class="case-solution">${data.scope}</p></div>
        </section>`);
    if (data.roles) sections.push(`<section class="case-section wrap">
            ${label('流程与分工')}
            <ol class="case-roles">${data.roles.map(([name, text],i)=>`<li data-reveal style="--delay:${(i*0.08).toFixed(2)}s"><span class="index-num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
        </section>`);
    if (data.design) sections.push(`<section class="case-section case-visual">
            <div class="wrap study-design${mobileShots.length || designShot ? '' : ' text-only'}">
                <div class="design-text">
                    ${label(data.designLabel || '视觉概念')}
                    <h2 class="h2">${data.design}</h2>
                    <p>${data.visual}</p>
                    ${data.palette ? `<ul class="swatches" aria-label="界面配色">${data.palette.map(c=>`<li><span style="background:${c}"></span>${c}</li>`).join('')}</ul>` : ''}
                    ${data.fonts ? `<ul class="type-spec">${data.fonts.map((font,i)=>`<li><span>${fontRoles[i]}</span><b>${font}</b></li>`).join('')}</ul>` : ''}
                    ${data.mobile ? `<p>${data.mobile}</p>` : ''}
                </div>
                ${mobileShots.length ? `<div class="mobile-pair">
                    ${mobileShots.map(([key,lbl])=>zoomImage(key,data.title + ' 在手机上 — ' + lbl)).join('')}
                </div>` : designShot ? (designShot[2] === 'phones' ? phones([designShot], data.title) : `<div class="study-stage">${zoomImage(designShot[0], data.title + ' — ' + designShot[1])}</div>`) : ''}
            </div>
        </section>`);
    // On-site footage: real recordings that confirm the project was delivered.
    if (data.footage) sections.push(`<section class="case-section wrap study-footage">
            ${label('现场拍摄')}
            <h2 class="h2">建筑上的投影</h2>
            <div class="footage">${data.footage.map(([src, poster, caption, shape]) => `<figure class="footage-item footage-item--${shape}">
                <video src="${encodeURI(src)}" poster="${encodeURI(poster)}" playsinline muted preload="none" ${shape === 'tall' ? 'autoplay loop' : 'controls'} aria-label="${caption}"></video>
                <figcaption>${caption}</figcaption>
            </figure>`).join('')}</div>
        </section>`);
    if (modules.length) sections.push(`<section id="screens" class="case-section study-demo">
            <div class="wrap">
                <div class="case-split case-split--head">
                    <div>${label(data.demoSection || '实际运行中的界面')}<h2 class="h2">${data.journey || '用户路径'}</h2></div>
                    <p class="study-hint">${modules.some(m=>m[2].length > 1 && m[3] !== 'phones') ? '用按钮切换状态。 ' : ''}点击界面查看细节。</p>
                </div>
                ${modules.map(moduleBlock).join('')}
            </div>
        </section>`);
    if (platform || data.arch || technical.length) {
        const engineering = technical.length ? `<div class="engineering">${technical.map(([heading,text])=>`<div data-reveal><h3>${heading}</h3><p>${text}</p></div>`).join('')}</div>` : '';
        sections.push(`<section class="case-section wrap study-tech">
            ${label(platform ? '架构与开发' : data.arch ? (data.arch.label || '架构与开发') : (data.techLabel || '技术实现'))}
            ${platform || data.arch ? '<div class="architecture" id="architecture"></div>' : `<h2 class="h2 study-tech-title">${data.techTitle || '运作原理'}</h2>`}
            ${engineering}
            ${platform ? `<details class="study-base">
                <summary>Tugrik、Polka 和 Vexel 的整体架构</summary>
                <div>
                    <p>公开页面由 HTML 模板、CSS 和通用 JavaScript 模块构建。Nuxt 输出店面的成品文件。商品使用 <code>/service/…</code> 形式的地址，管理后台则是基于 PrimeVue 组件的独立 Vue 页面。</p>
                    <p>Nitro 处理程序接收 API 请求。用户可以通过密码或验证码登录。服务器存储会话令牌的哈希值，检查访问权限，并按字段返回表单错误。</p>
                    <p>PostgreSQL 中关联了用户、套餐、订单和余额操作。购买通过 place_order 函数完成。按卢布结算时会使用汇率和手续费。员工在管理后台更新目录并处理订单。</p>
                </div>
            </details>` : ''}
        </section>`);
    }
    if (materials.length) sections.push(`<section class="case-section wrap study-materials">
            ${label('资料')}
            <h2 class="h2">项目资料</h2>
            <div class="pdf-list">${materials.map(material).join('')}</div>
        </section>`);
    sections.push(`<section class="case-section wrap study-end">
            <div>${label('成果')}<h2 class="h2">${data.title}</h2>
                ${data.facts ? `<dl class="case-facts">${data.facts.map(([lbl,value])=>`<div><dt>${lbl}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
            </div>
            <div class="case-text"><p>${data.result}</p>${status ? `<p class="study-status">${status}</p>` : ''}${chips(stack)}</div>
        </section>`);

    story.innerHTML = `
        <header class="case-hero wrap">
            <div class="case-hero-grid">
                <div class="case-heading">
                    <span class="case-rail">${data.category}${data.year ? ' · ' + data.year : ''}</span>
                    <h1 class="h1 case-title">${data.title}</h1>
                </div>
                <div>
                    <p class="lead">${data.description}</p>
                    <div class="btn-row">
                        ${modules.length ? `<a class="btn" href="#screens">界面 ↓</a>` : ''}
                        ${data.demo ? `<a class="btn ${modules.length ? 'btn--outline' : ''}" href="${data.demo}" target="_blank" rel="noopener noreferrer">${data.demoLabel || '打开网站'} ↗</a>` : ''}
                        ${data.video ? `<a class="btn btn--outline" href="https://vimeo.com/${data.video}" target="_blank" rel="noopener noreferrer">在 Vimeo 上打开 ↗</a>` : ''}
                    </div>
                </div>
            </div>
            <dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </header>
        <section class="case-cover wrap">
            ${data.phones ? `<div class="cover-phones">${phones(data.phones, data.title)}</div>` : `<div class="cover-frame${data.video ? ' is-video' : ''}">${cover}</div>`}
            ${!data.phones && data.previews && data.previews.length ? `<div class="study-previews">
                ${data.previews.map(([key,lbl])=>`<button type="button" data-shot="${key}" aria-label="打开界面 — ${lbl}">
                    <img src="${thumbPath(key)}" ${custom(key) ? '' : 'width="340" height="180"'} loading="lazy" decoding="async" alt="">
                    <span>${lbl}</span>
                </button>`).join('')}
            </div>` : ''}
        </section>
        ${sections.join('\n')}`;
    story.querySelector('.case-hero').prepend(back);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) story.querySelectorAll('.footage video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.controls = true; });
    if (platform) mountArchitecture(story.querySelector('.architecture'), data.title, {
        nodes: architectureNodes,
        intro: 'Tugrik、Polka 和 Vexel 采用同一套架构。示意图展示了单个服务内部的关联。',
        flow: { ...interactions[id], heading: data.diagram }
    });
    else if (data.arch) mountArchitecture(story.querySelector('.architecture'), data.title, data.arch);

    const viewport = document.getElementById('lightboxContent');
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.id = 'studyScale';
    scale.textContent = '放大 +';
    scale.className = 'btn btn--light btn--sm';
    scale.addEventListener('click', () => {
        const expanded = viewport.classList.toggle('magnified');
        scale.setAttribute('aria-pressed', String(expanded));
        scale.textContent = expanded ? '适应屏幕 −' : '放大 +';
        viewport.scrollTo(0,0);
    });
    box.prepend(scale);

    const keys = [...new Set([
        ...(data.video ? [] : data.phones ? data.phones.map(([key])=>key) : [coverKey]),
        ...mobileShots.map(([key])=>key),
        ...(designShot ? [designShot[0]] : []),
        ...modules.flatMap(m=>m[2].map(([key])=>key)),
        ...(data.previews || []).map(([key])=>key)
    ])];
    story.querySelectorAll('[data-shot]').forEach(button => {
        button.addEventListener('click', () => zoom(keys.map(imagePath), keys.indexOf(button.getAttribute('data-shot'))));
    });
    story.querySelectorAll('[data-sequence]').forEach((section, i) => {
        const [title, , shots] = modules[i];
        const controls = section.querySelector('.shot-controls');
        if (!controls) return;
        const buttons = controls.querySelectorAll('button');
        const screen = section.querySelector('[data-shot]');
        const image = screen.querySelector('img');
        function change(index) {
            const [key, lbl] = shots[index];
            buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
            screen.setAttribute('data-shot',key);
            image.src = imagePath(key);
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
                image.animate([{opacity: .4, transform: 'scale(.99)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)'});
            }
            image.alt = title + ' — ' + lbl;
            screen.setAttribute('aria-label','放大 — ' + image.alt);
        }
        buttons.forEach((button,j)=>{
            button.addEventListener('click',()=>change(j));
            button.addEventListener('keydown',e=>{
                if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
                e.preventDefault();
                const target = (j + (e.key==='ArrowLeft' ? -1 : 1) + shots.length) % shots.length;
                buttons[target].focus();
                change(target);
            });
        });
    });

    // Reveal the parts that were added after the page scripts ran.
    const reveal = story.querySelectorAll('[data-reveal], .case-section');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const io = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
        }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        reveal.forEach(el => { el.setAttribute('data-reveal', ''); io.observe(el); });
    }
}
