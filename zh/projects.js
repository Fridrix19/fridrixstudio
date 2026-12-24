// Portfolio cases told in the same story format as Tugrik, Polka and Vexel.
// Shots are [image path, button label]; modules are [title, text, shots].
// A part left out here is simply not rendered on the page.
const projects = (() => {
const sql = name => '../img/sql/' + name + '.png';
const fp = name => '../img/app/app_firstpower/preview_on_page_view/' + name + '.png';
const zen = n => '../img/zenitraproject/preview/' + n + '.png';
const event = name => '../img/presentation_project_meripriyatie/preview/' + name + '.png';
const g = hash => '../img/cases/gallery-' + hash + '.webp';

return {
    10: {
        title: 'BEATFOUND',
        file: 'beatfound.app',
        category: '音乐服务 · Web 应用',
        year: '2025',
        roleLine: '原型 · UI/UX 设计 · Full-stack',
        stack: ['HTML', 'CSS', 'JavaScript'],
        demo: 'https://fridrix19.github.io/laba3vercc/index.html',
        cover: g('7f3f466435'),
        previews: [['../img/cases/beatfound/revenue.webp', '收入'], ['../img/cases/beatfound/autopilot.webp', '自动巡检'], ['../img/cases/beatfound/tariffs.webp', '套餐']],
        description: '面向音乐人和制作人的发行商 Web 应用。帮助推广曲目，并在各平台曲目中查找节拍的相似之处。',
        concept: '我的节拍是不是出现在别人的歌里？',
        audience: '制作人需要知道自己的音乐被用在了哪里。BEATFOUND 查找相似节拍，帮助追踪曲目使用情况，并在各平台推广新作。',
        scope: '核心场景是检查：用户上传 mp3，查看当前检查状态、最近结果，以及可搜索的全部检查历史。',
        roles: [
            ['原型', '在进入视觉设计前完成了线框图和场景原型。'],
            ['界面', '设计了工作页面：文件上传、检测状态和结果历史。'],
            ['开发', '将 Web 应用打磨成可用的产品，并适配所有设备。']
        ],
        design: '制作人的深色工作台',
        visual: '界面以深色为基调。mp3 上传占据主模块，右侧显示当前检查状态和最近结果。检查历史放在下方，并支持搜索。',
        palette: ['#060606', '#111111', '#7E75E7', '#FFFFFF'],
        mobile: '在手机上，侧边菜单收进汉堡按钮，上传卡片和状态卡片排成单列，滑块和开关铺满整个宽度。',
        mobileShots: [['../img/cases/beatfound/mobile.webp', '检查'], ['../img/cases/beatfound/revenue-m.webp', '收入'], ['../img/cases/beatfound/tariffs-m.webp', '套餐']],
        modules: [
            ['检查节拍', '主屏幕用于上传 mp3。旁边显示本月剩余检查次数、正在检查的内容和最近一次检查的结果。下方是可搜索的历史记录：曲目“Rapgod”检测到相似，并立即显示出现在哪些平台。', [['../img/cases/beatfound/checks.webp', '检查与历史']]],
            ['计算收入', '用户添加曲目和作者，开启所需的版税类型，用滑块设定自己的分成比例。表格中列出每个平台的播放量、收入和日期。', [['../img/cases/beatfound/revenue.webp', '收入计算器']]],
            ['开启自动巡检', '自动巡检会定期重新检查选定的节拍：每周、每两周或每月一次，并将结果发送到邮箱。检查次数上限取决于套餐，套餐可在年付和月付之间切换，剩余检查次数显示在个人资料中。', [['../img/cases/beatfound/autopilot.webp', '自动巡检'], ['../img/cases/beatfound/tariffs.webp', '套餐：年付'], ['../img/cases/beatfound/tariffs-month.webp', '套餐：月付'], ['../img/cases/beatfound/profile.webp', '个人资料']]]
        ],
        tech: [
            ['发行', '在音乐平台上推广曲目的发行商功能。'],
            ['相似检测', '在各平台曲目中检测节拍相似之处的系统。'],
            ['集成', '对接音乐平台的 API。'],
            ['适配', '适配所有设备的跨平台前端。']
        ],
        result: '从概念到落地的完整 Web 应用：曲目推广、节拍相似度检测，并全面适配各类设备。',
        facts: [['客户', '海外客户']]
    },
    9: {
        title: 'INNOWHITE',
        file: 'innowhite.html',
        category: '化妆品 · 企业网站',
        year: '2025',
        roleLine: '原型 · 设计 · Full-stack',
        stack: ['React', 'JavaScript', 'HTML', 'CSS'],
        demo: 'https://fridrix19.github.io/innowhite_test/',
        cover: g('44bcecc6d4'),
        previews: [['../img/cases/innowhite/hero.webp', '首屏'], ['../img/cases/innowhite/range.webp', '产品系列'], ['../img/cases/innowhite/gallery.webp', '照片墙']],
        description: '口腔美白护理产品制造商的网站。从线框图到成品，全部从零打造。',
        concept: '为什么这款产品值得信赖？',
        audience: 'Innowhite 生产安全、有科学依据的美白产品。顾客需要明白，产品不仅能美白，还能守护笑容的健康。',
        scope: '网站介绍公司的使命、产品和质量标准，从构想到成品。无需开发人员参与即可管理内容。',
        roles: [
            ['原型', '完成了页面线框图和原型。'],
            ['设计', '设计了适配所有设备的自适应界面。'],
            ['开发', '完成了网站前端开发，接入了内容管理，并将项目打磨成完整产品。']
        ],
        design: '黑底上的光泽',
        visual: '首屏为黑色背景，中央是玻璃质感的牙齿，四周点缀金色晶体。INNO WHITE 标题由灰到白渐变，导航收在顶部一枚纤细的胶囊里。',
        palette: ['#000000', '#303030', '#6B5729', '#C7C9C3'],
        mobile: '在手机上，导航收进全屏汉堡菜单，产品系列标签页折成两行，步骤和优势卡片排成单列。',
        mobileShots: [['../img/cases/innowhite/mobile.webp', '首屏'], ['../img/cases/innowhite/range-m.webp', '产品系列'], ['../img/cases/innowhite/menu-m.webp', '菜单']],
        modules: [
            ['了解品牌', '网站以带 Logo 的开场视频开启，随后是玻璃质感的牙齿和品牌口号。下方是“关于我们”和品牌优势：无过氧化物配方、EAEU 认证和科学方法。胶囊式导航始终固定在顶部。', [['../img/cases/innowhite/hero.webp', '首屏'], ['../img/cases/innowhite/about.webp', '关于我们'], ['../img/cases/innowhite/advantages.webp', '优势']]],
            ['选择产品', '产品按标签页分类：漱口水、凝胶、美白贴、套装、牙刷和牙膏。在标签页内用箭头翻看商品，每件都有照片和描述。“打造完美配方的 4 个步骤”模块介绍产品的研发过程。', [['../img/cases/innowhite/range.webp', '漱口水'], ['../img/cases/innowhite/range-gels.webp', '凝胶'], ['../img/cases/innowhite/steps.webp', '4 个步骤']]],
            ['订购或联系', '“订购”按钮会打开一个窗口，列出销售产品的平台：Wildberries 和 Instagram。面向企业另设 B2B 合作模块，照片墙则真实展示产品。', [['../img/cases/innowhite/order.webp', '订购窗口'], ['../img/cases/innowhite/contact.webp', '合作'], ['../img/cases/innowhite/gallery.webp', '照片墙']]]
        ],
        result: '从零打造的全功能网站，体现公司的使命：安全、高效的牙齿美白。',
        facts: [['客户', 'Innowhite，白俄罗斯']]
    },
    20: {
        title: 'Zenitra',
        file: 'zenithra.web',
        category: 'Web3 · 生态系统落地页',
        year: '2024',
        roleLine: '首席设计师 · Frontend',
        accent: '#A178F6',
        cover: zen(5),
        previews: [[zen(1), '项目简介'], [zen(2), 'Roadmap'], [zen(6), '代币']],
        description: '一个数字资产管理生态系统。界面用通俗的语言解释复杂的区块链流程。',
        concept: '如何不用术语讲清区块链？',
        audience: '访客想弄明白 Zenitra 是什么、项目往哪里发展、代币有何用处。复杂的技术基础应当像普通落地页一样易读。',
        scope: '我们设计了视觉识别、页面架构、路线图、代币经济板块和自适应落地页。产品战略由 PDF 演示文稿补充呈现。',
        roles: [
            ['品牌形象', '打造了品牌视觉识别。'],
            ['UI/UX', '规划了平台架构、路线图和代币经济可视化。'],
            ['Frontend', '开发了高性能的自适应落地页。']
        ],
        design: '黑底上的描边图形',
        visual: '深色背景、描边标题和等距插画。紫色只留给按钮和导航，对比则用来突出路线图的各个阶段和代币的功能。',
        palette: ['#0A0A0A', '#141414', '#A178F6', '#58575B'],
        journey: '访客路径',
        modules: [
            ['了解项目', '首屏点明产品并引导用户继续浏览。等距插画展示整个生态系统，Key features 区块介绍其功能。', [[zen(5), '首页'], [zen(1), 'About']]],
            ['查看路线图', 'Roadmap 分为四个阶段，每个阶段都有对应任务。在单独页面上，各阶段以阶梯形式排列：从组建团队到完成 MVP。', [[zen(2), '四个阶段'], [zen(7), '阶梯式阶段']]],
            ['了解代币', 'Token 板块说明代币在生态中的作用，Token utility 板块介绍应用场景：游戏内经济、奖励、治理和质押。底部是社区和新闻订阅。', [[zen(3), 'Token'], [zen(6), 'Token utility'], [zen(4), '社区']]]
        ],
        materials: [
            { title: '首页', file: '../img/zenitraproject/mainpage.pdf' },
            { title: '演示', file: '../img/zenitraproject/presentation_project.pdf' },
            { title: 'Roadmap', file: '../img/zenitraproject/ruadmap.pdf' },
            { title: '代币', file: '../img/zenitraproject/token.pdf' }
        ],
        result: '以排版为重点的极简界面，凸显 Zenitra 的科技感。页面设计稿和 PDF 演示文稿阐述了产品的发展战略和技术基础。',
        facts: [['客户', 'Zenitra Ecosystem']]
    },
    15: {
        title: 'OKAK Market',
        file: 'okak.app',
        category: '电商平台 · 移动应用',
        year: '2025',
        roleLine: 'UX/UI 设计',
        phones: [['../img/app/mocup/Okakmarketmain (Bezel).png', '首页'], ['../img/app/mocup/okak-home-short.webp', '商品详情']],
        description: '一款移动端生鲜电商平台。设计聚焦于快速搜索、透明的购买流程和赏心悦目的橱窗。',
        concept: '如何轻点几下就找到商品？',
        audience: '顾客有的冲着具体商品而来，有的只是找灵感。他们需要搜索、清晰的分类，以及直接显示在卡片上的价格，无需多余跳转。',
        scope: '我们规划了用户场景、商品目录、商品卡片、搜索与筛选、个人中心和购物车，随后准备了用于开发的设计稿。',
        roles: [
            ['用户场景', '规划了从搜索到购买的路径。'],
            ['界面', '绘制了商品目录、商品卡片、筛选、个人中心和购物车。'],
            ['交付', '准备了用于开发的设计稿。']
        ],
        design: '浅色底上的黑色强调',
        visual: '浅色背景，重点内容用黑色色块突出：横幅、推荐、购买按钮。去背景的商品图让橱窗保持整洁。',
        palette: ['#F6F7FC', '#FFFFFF', '#3F3E3D', '#060606'],
        modules: [
            ['查找商品', '搜索和筛选标签位于横幅上方。下方是图标化的分类，以及直接在卡片中显示价格和“购买”按钮的推荐商品。', [['../img/app/mocup/Okakmarketmain (Bezel).png', '首页']], 'phones'],
            ['完成购买', '商品详情页包含照片、规格与数量、描述，以及“搭配购买”模块。“立即购买”按钮连同总价固定在底部。', [['../img/app/mocup/okak-home-short.webp', '商品详情']], 'phones']
        ],
        result: '简洁实用的电商平台界面。导航和商品展示帮助用户快速找到并买到所需。',
        facts: [['客户', 'OKAK']]
    },
    27: {
        title: 'FirstPower',
        file: 'firstpower.app',
        category: '健身 · 移动应用',
        year: '2024',
        roleLine: '调研 · UX/UI 设计 · 设计系统',
        accent: '#8BCAE4',
        stack: ['Figma', 'Photoshop', 'Illustrator', 'InDesign'],
        phones: [['../img/app/app_firstpower/mocup/mocup.png', '进度']],
        previews: [[fp(2), '竞品'], [fp(4), '线框图'], [fp(21), '用户']],
        description: '一款把训练、睡眠、饮食和照片记录集中在一处的健身应用。',
        concept: '热门健身应用还缺什么？',
        audience: '我们分析了 Adidas Running 和 Nike Training Club。前者没有训练计划和睡眠追踪，后者有大量过时的训练计划且缺少反馈。用户范围从 32 岁的上班族到决定开始运动的 51 岁 IT 从业者。',
        scope: 'FirstPower 补上了这些空白：带视频的训练计划、睡眠追踪、饮食计划，以及用于对比进度的照片记录。',
        roles: [
            ['调研', '对比了竞品，并描述了三种用户画像。'],
            ['原型', '在进入视觉设计前完成了所有页面的线框图。'],
            ['设计系统', '规范了标志、颜色、字体、图标、按钮、输入框和导航。']
        ],
        design: '一种字体，柔和的蓝',
        visual: '主色为蓝色系并配以深色点缀，辅助色为温暖的沙色和珊瑚色。整个界面只用一种字体的三种字重。',
        palette: ['#8BCAE4', '#477487', '#E0AC7E', '#E76060'],
        fonts: ['Montserrat', 'Montserrat', 'Montserrat'],
        fontRoles: ['Bold', 'Medium', 'Light'],
        designShot: [fp(5), '风格指南'],
        modules: [
            ['开始', '新手引导简要介绍应用的功能。注册流程分为几个页面：登录、创建账号和个人资料问卷。', [[fp(10), '新手引导'], [fp(11), '注册'], [fp(7), '组件']]],
            ['追踪进度', '主屏显示活动量、饮水、卡路里、每周进度、睡眠和最近的训练。标签栏通往统计、照片记录和个人资料。', [[fp(12), '主屏幕'], [fp(13), '标签页'], [fp(16), '照片记录']]],
            ['训练与休息', '训练配有视频和讲解，还可以标记常用器械。另有带闹钟的睡眠模式和饮食计划。', [[fp(15), '训练'], [fp(14), '睡眠'], [fp('Frame 21'), '饮食']]]
        ],
        result: '整套界面、设计系统和样机，快速呈现应用的功能与视觉风格。',
        facts: [['客户', 'FirstPower']]
    },
    36: {
        title: '康复中心信息系统',
        file: 'rehab.sql',
        category: '信息系统 · SQL Server',
        year: '2025',
        roleLine: '系统分析 · SQL 开发',
        stack: ['MS SQL Server', 'MS Access', 'IDEF0', 'IDEF3', 'DFD'],
        cover: sql('Физическая реализация концептуальной модели'),
        previews: [[sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'IDEF0'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), 'IDEF3'], [sql('Результат сохранения мед протокола SQL'), 'SQL']],
        description: 'Reabiliti 康复中心信息系统：患者从首次就诊到出院的全过程。',
        concept: '如何让患者在中心顺畅就诊，不被纸质文书困扰？',
        audience: '挂号处、医生和管理层需要共享数据：病历、康复计划、治疗记录、服务费用、文书和报表。人工记录会产生重复和错误。',
        scope: '我们分析了业务领域，用 IDEF0、IDEF3 和 DFD 建立了流程模型，设计了数据库，并在 MS SQL Server 中实现了服务端逻辑。',
        roles: [
            ['分析', '梳理了中心的组织架构和服务流程。'],
            ['建模', '构建了功能模型，并在三个层级上设计了数据库。'],
            ['开发', '基于 MS Access 和 MS SQL Server 实现了客户端-服务器架构。']
        ],
        demoSection: '规划设计',
        journey: '从流程到数据库',
        modules: [
            ['描述流程', '上下文图界定系统边界。随后将流程分解为子流程、数据流以及各个步骤的逻辑。', [[sql('Организационная структура центра'), '组织架构'], [sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'A-0'], [sql('Подпроцессы основного бизнес-процесса «Оказание услуг реабилитации»'), 'A0'], [sql('Диаграмма потоков данных (DFD) «Клинико-экономический анализ»'), 'DFD']]],
            ['细化步骤', 'IDEF3 展示操作顺序和分支：办理文书、出院、康复计划和实施康复项目。', [[sql('Декомпозиция процесса «Оформление медицинских документов» (IDEF3)'), '文档'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), '出院'], [sql('Логический анализ подпроцесса «Составление плана реабилитации»'), '计划'], [sql('Логический анализ подпроцесса «Проведение реабилитационных мероприятий»'), '康复项目']]],
            ['设计数据库', '概念模型将患者、康复项目和工作人员关联起来。逻辑模型展开各项属性，物理模型对应数据表和键。存储过程负责保存病历记录。', [[sql('онцептуальная модель верхнего уровня'), '概念模型'], [sql('Полная атрибутивная модель (Логический уровень)'), '逻辑模型'], [sql('Физическая реализация концептуальной модели'), '物理模型'], [sql('Результат сохранения мед протокола SQL'), '病历记录']]]
        ],
        tech: [
            ['服务器', 'MS SQL Server 存储数据、保障数据完整性并执行业务逻辑。'],
            ['客户', 'MS Access：用于挂号处、医生、参考目录、服务记录和报表的表单。'],
            ['存储过程与触发器', '初诊患者登记及查重、病历记录保存、动态定价和日期校验。'],
            ['报表', '用于分析热门服务和计算各时段营收的视图。']
        ],
        techTitle: '基于 MS SQL 的客户端-服务器架构',
        result: '系统减少了人工错误，加快了患者服务速度，并为管理层提供可靠的数据分析以支持决策。',
        facts: null
    },
    22: {
        title: 'Kotopoliten',
        file: 'kotopoliten.html',
        category: '猫咪收容所 · 落地页',
        year: '2025',
        roleLine: 'UI/UX 设计',
        accent: '#FA9D7F',
        cover: g('54e10abc5e'),
        description: '猫咪收容所落地页概念：页面结构、视觉系统以及用于展示创意的关键页面。',
        concept: '如何帮猫咪找到一个家？',
        audience: '访客来这里是为了领养宠物、帮助收容所，或者只是看看猫咪。他们需要迅速产生信任，并找到该点哪里。',
        scope: '我们规划了版块结构和逻辑、视觉系统和关键页面。概念以预览图和 PDF 形式呈现，供客户查看。',
        roles: [
            ['结构', '梳理了版块逻辑：介绍、数据、宠物、申请。'],
            ['视觉系统', '选定了字体排印、网格和强调元素。'],
            ['演示', '完成了关键页面和 PDF 演示文稿。']
        ],
        design: '温暖桃色与猫爪印',
        visual: '带波浪边缘的桃色背景、深绿色的标题和按钮，以猫爪印作装饰。收容所的大号名称位于猫咪照片后方。',
        palette: ['#FFC9B9', '#2C6E49', '#FA9D7F', '#FFFFE3'],
        journey: '访客路径',
        modules: [
            ['了解收容所', '首屏包括名称、一只猫和两句标语：“温暖安全的收容所”和“四只爪子都被爱着”。下方用图标展示收容所的数据。', [[g('54e10abc5e'), '首屏'], ['../img/kotopolitenproject/preview/2.png', '收容所数据']]],
            ['选一只猫咪并联系', '带照片和按钮的猫咪卡片，以及查看所有宠物的链接。页面末尾是申请表，旁边配有猫咪肖像。', [[g('1a0fb8d55e'), '猫咪'], [g('f590517256'), '表单']]]
        ],
        materials: [{ title: '首页', file: '../img/kotopolitenproject/main.pdf' }],
        result: '完整的落地页概念：层级清晰，突出收容所的理念，行动入口一目了然。',
        facts: [['客户', 'Kotopoliten']]
    },
    23: {
        title: '混沌博物馆',
        file: 'chaos.museum',
        category: '文化 · 落地页',
        year: '2025',
        roleLine: 'UI/UX 设计',
        cover: g('1ca2d1bacd'),
        description: '“混沌博物馆”落地页概念：精选参考图、富有表现力的呈现，以及关键区块的多版设计稿。',
        concept: '如何展现混沌，又不失秩序？',
        audience: '访客来这里是为了上传自己的创意、了解博物馆或浏览项目。氛围要够张扬，路径要够简单。',
        scope: '我们根据参考确定了视觉方向，规划了结构和关键场景，绘制了版块变体，并准备了两个 PDF 版本。',
        roles: [
            ['方向', '收集了参考素材并确定了视觉方向。'],
            ['结构', '规划了落地页和关键场景。'],
            ['设计稿', '绘制了多种版块变体和最终 PDF。']
        ],
        design: '瑞士网格，醒目字体',
        visual: '黑白配色与大号无衬线字体。数字放在黑色色块中，照片高对比，箭头串联起各项数据。方向源自 Musée Art Graphique Genève 的海报。',
        palette: ['#FFFFFF', '#000000', '#8A8A8A', '#EAEAEA'],
        designLabel: '视觉方向',
        designShot: ['../img/musemproject/referense/referense.png', '参考图', 'phones'],
        journey: '访客路径',
        modules: [
            ['了解博物馆', '首屏讲清玩法：提出创意、上传至白名单、附上作品集，等待专家审核。下方是用数字说话的数据。', [[g('1ca2d1bacd'), '首屏'], [g('8cee308192'), '数据']]],
            ['查看项目', '每个项目都是一张如同博物馆标签的卡片：编号、日期、作者、创作所用软件和拍卖价格。', [['../img/musemproject/preview/3.png', '项目']]]
        ],
        materials: [
            { title: '首页', file: '../img/musemproject/main.pdf' },
            { title: '带表单的首页', file: '../img/musemproject/main(form).pdf' }
        ],
        result: '氛围鲜明、结构清晰的概念：关键页面预览、方向参考图，以及适用于不同展示场合的两个 PDF 版本。',
        facts: [['客户', '混沌博物馆']]
    },
    26: {
        title: 'Retro Walna',
        file: 'retro.wave',
        category: '平面设计 · 展览品牌形象',
        year: '2025',
        roleLine: '平面设计',
        accent: '#A460E6',
        cover: g('87b1326b02'),
        previews: [[g('a5100682c2'), '参考资料'], [g('34206f78c5'), '明信片'], [g('96ad51fbbd'), '门票']],
        description: '“复古未来主义‘浪潮’”展览的品牌形象：统一风格的海报、明信片和门票。',
        concept: '过去的人眼中的未来是什么样子？',
        audience: '展览的主题是复古未来主义：受老式科幻启发的艺术装置、拼贴和装置艺术。物料要在观众进入展厅之前就传递出这种氛围。',
        scope: '我们收集了参考素材，制作了多个视觉方案，并将风格应用到海报、明信片和门票上。',
        roles: [
            ['参考资料', '确定了方向：未来主义、电影海报、霓虹点缀。'],
            ['构图', '推敲了造型、网格和对比。'],
            ['应用物料', '将风格延展到海报、明信片和门票上。']
        ],
        design: '网格、地球仪与紫色浪潮',
        visual: '石墨色背景、奶油色图形和紫色色块。线框网格、地球仪和棋盘格图案致敬上世纪的科幻作品，无衬线粗体字则让人联想到老海报。',
        palette: ['#2A2524', '#3D383B', '#A460E6', '#E9E7E7'],
        demoSection: '应用物料',
        journey: '从创意到物料',
        modules: [
            ['确定方向', '展览介绍和五张参考图：从未来主义绘画到电影画面。由此而来的是铬金属质感、霓虹和线框图形。', [['../img/retro_walna/1.png', '封面'], [g('a5100682c2'), '参考资料']]],
            ['制作应用物料', '带日期和二维码的海报、“我在浪潮之上！”明信片，以及带编号和条形码的门票，共用同一套网格和配色。', [[g('87b1326b02'), '海报'], [g('34206f78c5'), '明信片'], [g('96ad51fbbd'), '门票']]]
        ],
        result: '一套风格统一的变体：展览海报、明信片和门票，整合为作品集预览图。',
        facts: [['客户', 'Retro Walna']]
    },
    17: {
        title: 'Solo Leveling App',
        file: 'levelup.app',
        category: '游戏化 · 移动应用',
        year: '2025',
        roleLine: 'UX/UI 设计',
        accent: '#5886CB',
        phones: [['../img/app/mocup/solomain (Bezel).png', '欢迎页'], ['../img/app/mocup/solo6 (Bezel).png', '首页']],
        description: '“我独自升级”应用：像 RPG 一样提升现实技能，灵感来自 Solo Leveling 的风格。',
        concept: '如何让自己每天坚持锻炼？',
        audience: '日常琐事很快会让人厌倦。如果任务看起来像副本，进度像角色等级，动力就能保持得更久。',
        scope: '我们设计了 RPG 风格的视觉、状态与等级系统、任务和成就界面，以及交互式进度元素。',
        roles: [
            ['风格', '打造了带有鲜明强调色的暗色 RPG 风格。'],
            ['等级系统', '设计了状态、等级、任务和奖励。'],
            ['适配', '让界面适配不同尺寸的手机屏幕。']
        ],
        design: '暗黑游戏，明亮传送门',
        visual: '深蓝背景、造型标题，怪物担当各页面的主角。红色和蓝色突出传送门、任务和奖励。',
        palette: ['#18243C', '#000000', '#5886CB', '#783341'],
        mobile: '界面适配各种手机屏幕。',
        mobileShots: [['../img/app/solomain.png', '欢迎页'], ['../img/app/solo6.png', '首页'], ['../img/app/solo3.png', '商店']],
        modules: [
            ['进入游戏', '启动画面、欢迎页和挑战宣言：“准备好了吗？没有回头路！”新手引导在第一个任务前讲清规则。', [['../img/app/mocup/Sololevel (Bezel).png', '启动画面'], ['../img/app/mocup/solomain (Bezel).png', '欢迎页'], ['../img/app/mocup/solo5 (Bezel).png', '准备好了吗？']], 'phones'],
            ['完成任务', '首页显示等级和每日任务。每日任务是一组训练项目，带进度条以及“接受”和“拒绝”按钮。', [['../img/app/mocup/solo6 (Bezel).png', '首页'], ['../img/app/mocup/solo7 (Bezel).png', '每日任务'], ['../img/app/mocup/solo2 (Bezel).png', '规则']], 'phones'],
            ['领取奖励', '完成任务可获得货币，可在商店兑换奖品。有时会开启传送门，让经验值翻倍。', [['../img/app/mocup/solo3 (Bezel).png', '奖励商店'], ['../img/app/mocup/solo4 (Bezel).png', '传送门']], 'phones']
        ],
        result: '暗色、富有冲击力的界面配以鲜亮的点缀色，营造游戏氛围。游戏化让人在日常任务中保持动力。',
        facts: null
    },
    12: {
        title: 'LayerZero：访谈',
        file: 'interview.mp4',
        category: '动态设计 · 访谈节目',
        year: '2025',
        roleLine: '动态设计',
        video: '1151519805',
        description: 'LayerZero 访谈节目的动画包装：视觉风格、字幕标题、转场和交互元素。',
        concept: '怎样包装一段对话，让观众看到最后？',
        audience: '访谈的核心是对话，所以图形不能抢走注意力。它的任务是介绍嘉宾、标明话题、串联场景。',
        scope: '我们设计了节目的视觉概念、动态标题字幕和信息条系统、场景转场以及最终合成。',
        roles: [
            ['概念', '设计了节目的视觉风格。'],
            ['字幕标题', '搭建了一套动态标题字幕和信息条系统。'],
            ['合成', '制作了转场动画，完成渲染和合成。']
        ],
        design: 'LayerZero 极简风',
        designLabel: '视觉风格',
        visual: '简洁的线条和流畅的动态，延续 LayerZero 品牌风格。',
        result: '契合品牌的极简科技风动画，为访谈节目塑造专业形象。',
        facts: [['客户', 'LayerZero']]
    },
    28: {
        title: 'LayerZero V2 — Timeline',
        file: 'timeline.mp4',
        category: '动态设计 · 时间线',
        year: '2025',
        roleLine: '动态设计 · 剪辑',
        video: '1153267206',
        description: '节奏明快的时间线视频：V2 发布、生态更新和社区里程碑，重点突出排版、图形和剪辑节奏。',
        concept: '如何用几分钟讲完一整年？',
        audience: '社区一直关注这个项目，但记不住所有日期。视频要快速唤起对关键事件的记忆，并留下持续前进的感觉。',
        scope: '我们按日期搭建叙事，设计了字体排印和图形转场，根据音乐节奏剪辑视频，并为发布做好准备。',
        roles: [
            ['叙事', '按日期和事件搭建了时间线。'],
            ['排版', '设计了标题字幕和图形转场。'],
            ['剪辑', '根据音乐节奏剪辑视频，并为发布做好准备。']
        ],
        design: '日期、标题、插图',
        designLabel: '视觉风格',
        visual: '结构循环往复：日期、关键标题、视觉插图。LayerZero 的黑白美学让文字瞬间可读。',
        palette: ['#000000', '#FFFFFF'],
        result: '结构连贯的时间线视频：整体节奏如同一支完整短片，文字一眼就能读懂。',
        facts: [['客户', 'LayerZero']]
    },
    29: {
        title: 'lzRead — Intro',
        file: 'lzread.mp4',
        category: '动态设计 · 片头视频',
        year: '2025',
        roleLine: '动态设计',
        video: '1153267214',
        description: '为 lzRead 制作的片头视频：通过排版、对比鲜明的图形和信息模块，讲清“read data from anywhere”这一理念。',
        concept: '如何在一分钟内讲清一项技术？',
        audience: '观众需要了解 lzRead 能做什么、怎么用、用在哪里。视频从核心观点一路讲到具体示例。',
        scope: '我们设计了标题字幕和视觉系统，为 Prove、Price、Govern、Sync、How to use 和 Applications 板块制作了动画，根据音乐调整节奏并完成了收尾。',
        roles: [
            ['视觉系统', '设计了视频的标题字幕和图形。'],
            ['信息图', '为各个内容段落和信息图制作了动画。'],
            ['节奏', '根据音乐调整节奏和转场，并完成导出。']
        ],
        design: '论点、解释、示例',
        designLabel: '视觉风格',
        visual: '演示式逻辑：论点、解释、应用示例和结尾标语。视觉语言延续 LayerZero 的品牌美学。',
        result: '结构清晰的开场短片，讲解产品概念，并以出彩的结尾标语收尾。',
        facts: [['客户', 'LayerZero']]
    },
    30: {
        title: 'LayerZero — Typography',
        file: 'type.mp4',
        category: '动态设计 · 字体排印',
        year: '2025',
        roleLine: '动态设计',
        video: '1153267200',
        description: '文字动画小品：大标题、图形点缀，以及文字出现的精准时间节奏。',
        concept: '文字能成为主角吗？',
        audience: '这支短片全靠字体和节奏撑起来。每个词都必须准时出现，并且一眼就能读懂。',
        scope: '我们完成了字体排印和构图，为文字的出现和展开制作了动画，并完成了最终渲染。',
        roles: [
            ['构图', '搭建了字体排印和画面网格。'],
            ['动画', '为文字的出现和展开制作了动画。'],
            ['渲染', '制作了最终成片。']
        ],
        design: '够大、够强、够准时',
        designLabel: '视觉风格',
        visual: '大标题、极简图形与强烈对比。动感来自节奏把控，而非特效。',
        result: '简洁的文字动画短片，时间节奏精准，表现力十足。',
        facts: [['客户', 'LayerZero']]
    },
    34: {
        title: '道德困境',
        file: 'dilemma.game',
        category: '黑客松 · 策略游戏',
        year: '2025',
        roleLine: 'UI/UX 设计 · 前端',
        accent: '#F4A46C',
        cover: g('b4f0978760'),
        description: '在这款游戏中，您是公司总经理，需要平衡财务、声誉、舆论和员工。',
        concept: '您的公司能撑多久？',
        audience: '每一回合都是一个二选一的情境。选择会影响四项指标，只要有一项归零，游戏就结束。',
        scope: '向左或向右滑动角色卡片做出决策。目标是坚持得越久越好。',
        roles: [
            ['机制', '设计了通过角色卡片做出选择的机制。'],
            ['剧本', '整理了问题和备选答案。'],
            ['界面', '展示了每个决定的风险和后果。']
        ],
        design: '像素办公室',
        designLabel: '视觉风格',
        visual: '身穿西装的像素角色、温暖的米色背景，顶部是四个指标图标。带有回答选项的提示从滑动一侧出现。',
        palette: ['#F1CDAD', '#70482A', '#511A0F', '#4BAF4F'],
        demoSection: '游戏玩法',
        journey: '玩家路径',
        modules: [
            ['开始', '在菜单中可以开始游戏、重置进度或打开说明。说明介绍游戏的玩法和目标。', [[g('b4f0978760'), '菜单'], [g('523862a333'), '游戏说明']]],
            ['做出决策', '角色带来一个情境。向左滑是一种回答，向右滑是另一种。顶部的指标随即变化。', [['../img/eticdelem/2.png', '向左滑动'], ['../img/eticdelem/3.png', '向右滑动']]],
            ['别让指标归零', '如果某项指标降到零，它会被打上叉号，游戏随即结束。', [['../img/eticdelem/4.png', '游戏结束']]]
        ],
        result: '每个问题都是一个游戏情境，滑动操作让选择快速而直观。玩家需要合理安排决策，坚持得更久。',
        facts: null
    },
};
})();
