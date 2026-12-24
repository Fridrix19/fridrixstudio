// The diagrams describe each deployment separately. Lane numbers index the actors.
const architectureNodes = [
    ['Витрина', 'HTML · CSS · JavaScript', 'Каталог', 'Nuxt отдаёт готовые страницы из _proto. Браузер запрашивает /api/catalog, обновляет цены и список доступных товаров. Поиск и фильтрация работают уже на клиенте.'],
    ['Личный кабинет', 'Заказы · Чат · Избранное', 'Сессия', 'После входа сервер устанавливает cookie. Для каждого закрытого запроса он проверяет сессию и владельца данных. В кабинете доступны заказы, баланс, переписка и сохранённые товары.'],
    ['Панель оператора', 'Vue 3 · PrimeVue', 'Роли', 'На страницах /admin сотрудник работает с товарами, заказами и обращениями. Для панели предусмотрены отдельные сессии. Обработчики /api/admin проверяют доступ к нужному разделу.'],
    ['Nuxt 4 / Nitro', 'TypeScript · HTTP API', '', 'Обработчики принимают запросы, проверяют поля и права, вызывают серверные функции. Для заказа сначала проверяются данные покупателя, затем выполняется операция в PostgreSQL. Клиент получает результат или ошибку с указанием полей.'],
    ['PostgreSQL', 'Транзакции и связи', 'SQL', 'Драйвер pg связывает Nitro с базой. Товар связан с тарифами, заказ — с пользователем и тарифом. Изменения баланса отражаются в ledger_entries. Для переписки используются chat_threads и chat_messages.'],
    ['Банк России', 'Автокурс по настройке', 'XML', 'При включённом автокурсе обработчик по расписанию получает курс USD из XML Банка России. Сервер применяет заданную наценку и сохраняет значение в settings. При сбое источника прежний курс остаётся в базе.'],
    ['Почта', 'Unisender Go или журнал', 'Уведомления', 'Сервер формирует письма с кодами входа и уведомлениями. Для отправки предусмотрен Unisender Go. В режиме разработки письмо записывается в журнал. Это отдельный канал от уведомлений в кабинете.']
];

const interactions = {
    tugrik: {
        label: 'Покупка с баланса',
        actors: ['Витрина', 'Nitro API', 'PostgreSQL', 'Выдача'],
        steps: [
            [0,1,'GET /api/catalog/:slug','Открыть тарифы сервиса'],
            [1,2,'Товар, планы и курс','Чтение актуальных условий'],
            [2,1,'Данные для расчёта','Цена, валюта и комиссия'],
            [1,0,'Стоимость в рублях','Показать варианты покупки'],
            [0,1,'POST /api/orders','Тариф, поля и ключ запроса'],
            [1,2,'place_order','Проверить баланс и провести списание'],
            [2,1,'Оплаченный заказ','Транзакция завершена'],
            [1,3,'fulfillOrder','Карта, ключ или ручная выдача'],
            [1,2,'Повторное чтение заказа','Проверить статус после обработки'],
            [2,1,'Запись заказа','Состояние и время выдачи'],
            [1,0,'Состояние заказа','Вернуть актуальный статус']
        ],
        note: 'Если баланса недостаточно, транзакция прерывается до выдачи. Пополнение через тестового провайдера — отдельный сценарий. Статус оплаты сам по себе не означает, что заказ уже выполнен.'
    },
    polka: {
        label: 'Сохранение в избранное',
        actors: ['Витрина', 'Nitro API', 'PostgreSQL', 'Кабинет'],
        steps: [
            [0,1,'POST /api/auth/login','Вход после выбора закладки'],
            [1,2,'Поиск аккаунта','Проверить состояние пользователя'],
            [1,2,'Создание сессии','Сохранить хеш токена и срок действия'],
            [1,0,'Cookie сессии','Вернуться к отложенному выбору'],
            [0,1,'POST /api/favorites','Передать идентификатор slug'],
            [1,2,'INSERT в favorites','Связать пользователя и товар'],
            [1,0,'Подтверждение','Оставить закладку активной'],
            [3,1,'GET /api/favorites','Загрузить сохранённые позиции'],
            [1,2,'favorites + products','Получить данные товаров'],
            [1,3,'Список избранного','Показать позиции в кабинете']
        ],
        note: 'Показан первый вход по паролю. При действующей сессии этап входа пропускается. Повторное сохранение игнорируется на уровне базы, а при ошибке API интерфейс возвращает закладку в прежнее состояние.'
    },
    vexel: {
        label: 'Диалог по заказу',
        actors: ['Кабинет', 'Nitro API', 'PostgreSQL', 'Оператор'],
        steps: [
            [0,1,'POST /api/chats/send','Текст или файл и номер заказа'],
            [1,2,'Проверка заказа','Сопоставить заказ и владельца'],
            [1,2,'Сообщение в ветке','Записать текст и обновить счётчики'],
            [1,0,'Подтверждение','Вернуть ветку и сообщение'],
            [3,1,'GET /api/admin/chats/:id','Открыть диалог в панели'],
            [1,3,'История диалога','После проверки прав сотрудника'],
            [3,1,'Ответ оператора','POST /api/admin/chats/:id/send'],
            [1,2,'Запись ответа','Сообщение и уведомление'],
            [0,1,'GET /api/chats/thread','Передать order и after'],
            [1,2,'Выборка новых записей','Только сообщения после указанного ID'],
            [1,0,'Обновление переписки','Показать ответ в кабинете']
        ],
        note: 'Кабинет периодически запрашивает новые сообщения. Отдельная ветка связана с заказом. Если заказ не принадлежит пользователю, сервер не открывает переписку.'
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
        <h2 class="h2">${arch.title || 'Архитектура ' + title}</h2>
        ${arch.intro ? `<p>${arch.intro}</p>` : ''}
        ${route ? `<div class="shot-controls" role="group" aria-label="Вид схемы">
            <button type="button" class="filter-btn" aria-pressed="true" aria-controls="components">Компоненты</button>
            <button type="button" class="filter-btn" aria-pressed="false" aria-controls="sequence">${route.label}</button>
        </div>` : ''}
        <div class="arch-panel" id="components">
            <p class="arch-hint">${arch.hint || 'Выберите компонент, чтобы узнать его роль'}</p>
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
        previews: [['catalog','Каталог'],['first','Тарифы'],['card','Карта']],
        roles: [
            ['Проектирование', 'Развели покупку готового плана и выпуск карты на заданную сумму.'],
            ['UI/UX и Frontend', 'Собрали карточки тарифов и связали их с расчётом без обновления страницы.'],
            ['Backend и интеграции', 'Реализовали расчёт курса и комиссии, проверку баланса и запись покупки.']
        ],
        category: 'Финтех · Подписки',
        description: 'Сервис для оплаты зарубежных подписок в рублях. От поиска по каталогу до выбора тарифа и расчёта комиссии.',
        concept: 'Сколько я заплачу за подписку?',
        audience: 'Для дизайнера, который продлевает Figma, цена в долларах отвечает только на часть вопроса. Важно увидеть комиссию, итог в рублях и понять, куда придут реквизиты карты.',
        scope: 'Мы спроектировали два пути. Если сервис известен, поиск ведёт к его тарифам. Если его нет в каталоге, можно выбрать виртуальную карту с нужным номиналом.',
        design: 'Один акцент на каждом шаге',
        visual: 'На главной лаймовая полоса выделяет названия сервисов. В каталоге тот же цвет отмечает активный фильтр, а в расчёте ведёт взгляд к итоговой сумме. Графитовые панели отделяют выбор от подтверждения.',
        fonts: ['Unbounded', 'Manrope', 'IBM Plex Mono'],
        palette: ['#0C1611', '#12B76A', '#C8F542', '#F3F5EE'],
        mobile: 'На узком экране мы вынесли категории в горизонтальную ленту. Характеристики плана выстроили в один столбец, оставив переход к выбору сразу под ценой.',
        modules: [
            ['Найти Figma', 'Мы объединили поиск, фильтры и плитки в одном разделе. Достаточно первых букв названия, чтобы из общего списка остались только подходящие позиции.', [['tiles','Все сервисы'],['results','Поиск «fig»'],['catalog','Разделы']]],
            ['Сравнить планы', 'Мы связали выбор тарифа с описанием возможностей и расчётом. При переходе с Professional на Enterprise меняются состав плана, комиссия и сумма на кнопке.', [['first','Professional'],['last','Enterprise'],['plan','Карточка Figma']]],
            ['Выбрать карту', 'Для разовой покупки мы предусмотрели путь через долларовую карту. На странице собраны условия выпуска, выбор номинала и адрес получателя. Вход открывает доступ к кошельку и заказам.', [['card','Карта'],['login','Вход'],['help','Помощь']]]
        ],
        client: 'Мы связали каталог с API через событие mc:catalog. Когда приходят активные товары и цены, витрина обновляет счётчики и список без перезагрузки. Поиск обрабатывает ввод с задержкой 120 мс, плитки выводятся порциями.',
        service: 'На сервере мы учли валюту тарифа и комиссию товара. Для долларовых цен используется курс из настроек. Предусмотрено обновление по XML Банка России. В заказе остаётся курс на момент покупки.',
        database: 'В PostgreSQL мы связали товары с тарифами и заказами. Функция place_order блокирует строку пользователя на время расчёта и проверяет остаток. Если денег мало, списания не будет. Повторный запрос с тем же ключом возвращает исходный заказ.',
        testing: 'В API-тестах предусмотрены проверки покупки и повторной отправки. На клиенте мы ограничили объём первой отрисовки каталога.',
        result: 'Пользователь может найти подписку, сравнить планы и увидеть полную сумму. Сотрудник управляет товарами и тарифами в панели, а сервер фиксирует заказ и движение средств.',
        diagram: 'Как цена становится заказом'
    },
    polka: {
        title: 'Polka',
        previews: [['tiles','Указатель'],['last','Подписка'],['card','Карта']],
        wideModule: 0,
        roles: [
            ['Структура каталога', 'Спроектировали путь от подборки или рубрики к странице подписки.'],
            ['Дизайн и вёрстка', 'Перенесли газетную сетку на мобильный экран и собрали шаблоны для разных сервисов.'],
            ['API и база данных', 'Связали витрину с тарифами и добавили сохранение избранного в аккаунте.']
        ],
        category: 'Каталог подписок · Веб-сервис',
        demo: 'https://polka-web.vercel.app/',
        description: 'Каталог зарубежных подписок в формате журнала. Рубрики и редакционные подборки помогают выбрать сервис, сравнить планы и перейти к заказу.',
        concept: 'Что выбрать, если нет точного запроса?',
        audience: 'Читатель может знать только задачу — например, найти кино на вечер. На первой полосе мы показали подборку с ценами, а в каталоге собрали указатель разделов для тех, кто хочет посмотреть все варианты.',
        scope: 'У каждого сервиса есть своя страница с вариантами подписки. Выбор можно отложить в избранное, а после входа вернуться к сохранённым позициям и заказам.',
        design: 'Навигация по правилам газеты',
        visual: 'Мы собрали первую полосу из шапки издания, рубрикатора и колонки «В этом номере». Антиква разделяет заголовки и основной текст. Тонкие линейки связывают названия с ценами, киноварь отмечает активную рубрику.',
        fonts: ['Playfair Display', 'Golos Text', 'JetBrains Mono'],
        palette: ['#1A1712', '#D8431C', '#F2EDE3', '#FBF8F1'],
        mobile: 'На телефоне колонки превращаются в последовательность блоков. Рубрики прокручиваются отдельно, а у названия сервиса остаются цена, условия и кнопка выбора.',
        modules: [
            ['Открыть рубрику', 'Вместо длинного меню мы сделали оглавление с количеством позиций. Каталог можно читать по разделам или искать конкретную подписку по первым буквам.', [['catalog','Оглавление'],['tiles','Указатель'],['results','Поиск «net»']]],
            ['Подобрать подписку', 'У Netflix два варианта. Мы сохранили расположение строк с ценой и комиссией, чтобы при переключении между Standard и Premium можно было быстро сравнить итог.', [['plan','Netflix'],['first','Standard'],['last','Premium']]],
            ['Вернуться к выбору', 'Для посетителя без аккаунта мы объединили вход и регистрацию на одном развороте. Если добавить сервис в избранное до авторизации, сайт запомнит выбор и завершит действие после входа.', [['login','Вход'],['card','Условия карты'],['help','Помощь']]]
        ],
        client: 'Мы собрали общую шапку, рубрикатор и шаблоны страниц сервисов. Запрос из оглавления передаётся в каталог через адрес страницы. На клиенте хранятся выбранная категория, поисковая строка и количество показанных записей.',
        service: 'Для указателя API выбирает активные товары и находит минимальную доступную цену по планам. Сотрудник меняет ассортимент через панель на Vue. Публичная витрина обновляет цены и скрывает недоступные позиции.',
        database: 'Избранное хранится как связь пользователя с товаром. Повторное добавление не создаёт вторую запись. При удалении сервер проверяет владельца, а список при следующем входе запрашивает актуальные данные товара.',
        testing: 'Для быстрого отклика переключаем закладку сразу. Если запрос не проходит, возвращаем прежнее состояние. В тестах проверяются повторное добавление и состав списка.',
        result: 'У Polka есть два входа в каталог — подборки и поиск. Оба ведут к карточке с тарифами. За сохранённые позиции, историю заказов и управление ассортиментом отвечает общая платформа.',
        diagram: 'Что происходит с закладкой'
    },
    vexel: {
        title: 'Vexel',
        previews: [['catalog','Каталог'],['first','Номиналы'],['help','Помощь']],
        wideModule: 1,
        roles: [
            ['Сценарии', 'Продумали переход от поиска к пополнению и обращению по конкретному заказу.'],
            ['Интерфейс', 'Собрали панели терминала с обычными полями, кнопками и переключателями.'],
            ['Серверная логика', 'Разделили доступ покупателя и оператора к переписке, связали сообщения с заказами.']
        ],
        category: 'Цифровые услуги · Веб-сервис',
        description: 'Витрина подписок и игровых пополнений в стиле терминала. Пользователь выбирает сервис и сумму, следит за заказом и обращается за помощью.',
        concept: 'Как пользоваться терминалом без команд?',
        audience: 'Игроку, который пополняет Steam, нужны понятные номиналы и итоговая сумма. Визуальный язык консоли знаком этой аудитории, но вводить команды ради покупки было бы неудобно.',
        scope: 'Мы превратили строку терминала в обычный поиск, каталоги — в ссылки, а команды — в кнопки. Команда поддержки видит обращения по заказам в отдельной панели.',
        design: 'Окна, таблицы и строка ввода',
        visual: 'Мы разделили рабочую область на окна с адресными строками. Янтарь выделяет команды и выбранный номинал. Моноширинные цифры держат колонки цен ровными, розовый отмечает важные действия и сообщения.',
        fonts: ['Press Start 2P', 'Fira Code'],
        palette: ['#0E0D0A', '#FFB000', '#5CE1E6', '#FF5E7E'],
        mobile: 'На телефоне панели располагаются друг под другом. Строка поиска остаётся полем ввода, а переключатели номинала и расчёт занимают всю доступную ширину.',
        modules: [
            ['Перейти в каталог', 'Слева мы расположили список разделов, справа — строку поиска. Для запроса «ste» остаётся карточка Steam. Сброс фильтра возвращает общий список.', [['catalog','Разделы'],['results','Поиск «ste»'],['tiles','Все сервисы']]],
            ['Указать номинал', 'Мы дали каждому номиналу отдельную клавишу с ценой в рублях. Выбор меняет подсветку, текст пояснения и расчёт в соседнем окне.', [['first','20 USD'],['last','100 USD'],['plan','Страница Steam']]],
            ['Получить помощь', 'На экране помощи мы вынесли типовые ситуации на первый план. Для вопросов по покупке предусмотрели отдельную переписку в кабинете. Оператору доступен контекст конкретного заказа.', [['help','Помощь'],['login','Вход'],['card','Карта']]]
        ],
        client: 'Мы собрали переиспользуемые панели выбора и расчёта. Выбранный вариант хранится в состоянии страницы, поэтому переключение меняет только зависимые поля. IntersectionObserver следит за видимостью расчёта и управляет компактной панелью оплаты.',
        service: 'Мы разделили общую поддержку и переписку по заказу. Сервер проверяет принадлежность заказа перед открытием ветки. После первого сообщения создаётся диалог, который оператор видит в панели управления.',
        database: 'В PostgreSQL сообщения связаны с веткой, а ветка — с пользователем и при необходимости с заказом. Для обновлений клиент передаёт идентификатор последнего сообщения. API отдаёт только более новые записи и отмечает ветку прочитанной.',
        testing: 'В автоматических сценариях есть проверки чата и прав доступа. На клиенте мы ограничили обновления списка сообщений, а для пользователей со снижением движения отключили анимацию появления панелей.',
        result: 'В едином терминальном интерфейсе работают каталог, выбор номинала, расчёт и вход в кабинет. Сервер ведёт статусы заказов, а оператор может отвечать в привязанной к покупке переписке.',
        diagram: 'Путь сообщения в поддержку'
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
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', data.title + (platform ? ' — главная страница сервиса' : ' — обложка проекта'));

    const custom = key => key.includes('/');
    const imagePath = key => custom(key) ? encodeURI(key) : '../img/cases/' + (['desktop','mobile'].includes(key) ? '' : 'screens/') + id + '-' + key + '.webp';
    const thumbPath = key => custom(key) ? imagePath(key) : imagePath(key + '-thumb');
    const coverKey = data.phones ? data.phones[0][0] : data.cover || 'desktop';
    const zoomImage = (key, label) => {
        const hero = key === coverKey;
        const mobile = key === 'mobile' || key.endsWith('-m');
        const size = custom(key) ? '' : mobile ? 'width="585" height="1266"' : hero ? 'width="1440" height="960"' : 'width="1485" height="1013"';
        return `<button type="button" class="case-screen" data-shot="${key}" aria-label="Увеличить — ${label}">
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
    const mobileShots = platform ? [['mobile','Главная'],['catalog-m','Каталог'],['plan-m','Выбор тарифа']] : (data.mobileShots || []);
    const designShot = !mobileShots.length && data.designShot;
    const technical = platform ? [
        ['Frontend', data.client],
        ['Backend и API', data.service],
        ['Модель данных', data.database],
        ['Тесты и оптимизация', data.testing]
    ] : (data.tech || []);
    const stack = platform ? ['JavaScript', 'TypeScript', 'Nuxt 4', 'Vue 3', 'PrimeVue', 'PostgreSQL'] : (data.stack || []);
    const chips = list => list.length ? `<ul class="chips">${list.map(s=>`<li class="chip">${s}</li>`).join('')}</ul>` : '';
    const status = platform ? 'Заказ оплачивается с внутреннего баланса. Для пополнения в этой версии подключён тестовый провайдер.' : data.status;
    const cover = data.video
        ? `<div class="study-video"><iframe src="https://player.vimeo.com/video/${data.video}?dnt=1&title=0&byline=0&portrait=0" title="${data.title} — видео" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
        : zoomImage(coverKey, data.title + (platform ? ' — главная страница' : ' — обложка'));
    const fontRoles = data.fontRoles || ['Заголовки','Текст','Подписи'];
    const materials = data.materials || [];
    const material = ({title, file}) => {
        const pdf = /\.pdf$/i.test(file);
        return `<div class="pdf-item${pdf ? '' : ' image-document-item'}">
            <div class="pdf-item-header">
                <h3 class="pdf-item-title">${title}</h3>
                <a href="${encodeURI(file)}" target="_blank" rel="noopener noreferrer" class="link">${pdf ? 'Открыть PDF' : 'Открыть изображение'} ↗</a>
            </div>
            ${pdf
                ? `<div class="pdf-viewer-wrapper"><iframe src="${encodeURI(file)}#toolbar=0&navpanes=0&scrollbar=1" title="${title}" loading="lazy"></iframe></div>`
                : `<div class="image-document-viewer"><img src="${encodeURI(file)}" alt="${title}" loading="lazy" decoding="async"></div>`}
        </div>`;
    };

    // Numbered section labels follow the parts actually present on the page.
    let part = 0;
    const label = name => `<span class="case-label"><i>${String(++part).padStart(2,'0')}</i>${name}</span>`;
    const roleLine = data.roleLine || 'UI/UX-дизайн · Frontend · Backend';
    const meta = [
        data.year ? ['Год', data.year] : null,
        ['Работы', roleLine],
        stack.length ? ['Стек', stack.join(', ')] : null
    ].filter(Boolean);
    const sections = [];
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Контекст и задача')}<h2 class="h2">${data.concept}</h2></div>
            <div class="case-text"><p>${data.audience}</p></div>
        </section>`);
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Решение')}</div>
            <div class="case-text"><p class="case-solution">${data.scope}</p></div>
        </section>`);
    if (data.roles) sections.push(`<section class="case-section wrap">
            ${label('Процесс и роли')}
            <ol class="case-roles">${data.roles.map(([name, text],i)=>`<li data-reveal style="--delay:${(i*0.08).toFixed(2)}s"><span class="index-num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
        </section>`);
    if (data.design) sections.push(`<section class="case-section case-visual">
            <div class="wrap study-design${mobileShots.length || designShot ? '' : ' text-only'}">
                <div class="design-text">
                    ${label(data.designLabel || 'Визуальная концепция')}
                    <h2 class="h2">${data.design}</h2>
                    <p>${data.visual}</p>
                    ${data.palette ? `<ul class="swatches" aria-label="Палитра интерфейса">${data.palette.map(c=>`<li><span style="background:${c}"></span>${c}</li>`).join('')}</ul>` : ''}
                    ${data.fonts ? `<ul class="type-spec">${data.fonts.map((font,i)=>`<li><span>${fontRoles[i]}</span><b>${font}</b></li>`).join('')}</ul>` : ''}
                    ${data.mobile ? `<p>${data.mobile}</p>` : ''}
                </div>
                ${mobileShots.length ? `<div class="mobile-pair">
                    ${mobileShots.map(([key,lbl])=>zoomImage(key,data.title + ' на телефоне — ' + lbl)).join('')}
                </div>` : designShot ? (designShot[2] === 'phones' ? phones([designShot], data.title) : `<div class="study-stage">${zoomImage(designShot[0], data.title + ' — ' + designShot[1])}</div>`) : ''}
            </div>
        </section>`);
    // On-site footage: real recordings that confirm the project was delivered.
    if (data.footage) sections.push(`<section class="case-section wrap study-footage">
            ${label('Съёмка с объекта')}
            <h2 class="h2">Проекция на здании</h2>
            <div class="footage">${data.footage.map(([src, poster, caption, shape]) => `<figure class="footage-item footage-item--${shape}">
                <video src="${encodeURI(src)}" poster="${encodeURI(poster)}" playsinline muted preload="none" ${shape === 'tall' ? 'autoplay loop' : 'controls'} aria-label="${caption}"></video>
                <figcaption>${caption}</figcaption>
            </figure>`).join('')}</div>
        </section>`);
    if (modules.length) sections.push(`<section id="screens" class="case-section study-demo">
            <div class="wrap">
                <div class="case-split case-split--head">
                    <div>${label(data.demoSection || 'Интерфейс в работе')}<h2 class="h2">${data.journey || 'Путь пользователя'}</h2></div>
                    <p class="study-hint">${modules.some(m=>m[2].length > 1 && m[3] !== 'phones') ? 'Переключайте состояния кнопками. ' : ''}Нажмите на экран, чтобы рассмотреть детали.</p>
                </div>
                ${modules.map(moduleBlock).join('')}
            </div>
        </section>`);
    if (platform || data.arch || technical.length) {
        const engineering = technical.length ? `<div class="engineering">${technical.map(([heading,text])=>`<div data-reveal><h3>${heading}</h3><p>${text}</p></div>`).join('')}</div>` : '';
        sections.push(`<section class="case-section wrap study-tech">
            ${label(platform ? 'Архитектура и разработка' : data.arch ? (data.arch.label || 'Архитектура и разработка') : (data.techLabel || 'Техническая реализация'))}
            ${platform || data.arch ? '<div class="architecture" id="architecture"></div>' : `<h2 class="h2 study-tech-title">${data.techTitle || 'Как это устроено'}</h2>`}
            ${engineering}
            ${platform ? `<details class="study-base">
                <summary>Общая архитектура Tugrik, Polka и Vexel</summary>
                <div>
                    <p>Публичные страницы собраны из HTML-шаблонов, CSS и общих модулей JavaScript. Nuxt отдаёт готовые файлы витрины. У товаров есть адреса вида <code>/service/…</code>, у панели управления — отдельные страницы Vue с компонентами PrimeVue.</p>
                    <p>Обработчики Nitro принимают запросы к API. Войти можно по паролю или коду. Сервер хранит хеш токена сессии, проверяет права доступа и возвращает ошибки формы по полям.</p>
                    <p>В PostgreSQL связаны пользователи, тарифы, заказы и операции по балансу. Покупка проходит через функцию place_order. Для расчёта в рублях предусмотрены курс и комиссия. В панели сотрудники обновляют каталог и обрабатывают заказы.</p>
                </div>
            </details>` : ''}
        </section>`);
    }
    if (materials.length) sections.push(`<section class="case-section wrap study-materials">
            ${label('Материалы')}
            <h2 class="h2">Материалы проекта</h2>
            <div class="pdf-list">${materials.map(material).join('')}</div>
        </section>`);
    sections.push(`<section class="case-section wrap study-end">
            <div>${label('Результат')}<h2 class="h2">${data.title}</h2>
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
                        ${modules.length ? `<a class="btn" href="#screens">Интерфейс ↓</a>` : ''}
                        ${data.demo ? `<a class="btn ${modules.length ? 'btn--outline' : ''}" href="${data.demo}" target="_blank" rel="noopener noreferrer">${data.demoLabel || 'Открыть сайт'} ↗</a>` : ''}
                        ${data.video ? `<a class="btn btn--outline" href="https://vimeo.com/${data.video}" target="_blank" rel="noopener noreferrer">Открыть на Vimeo ↗</a>` : ''}
                    </div>
                </div>
            </div>
            <dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </header>
        <section class="case-cover wrap">
            ${data.phones ? `<div class="cover-phones">${phones(data.phones, data.title)}</div>` : `<div class="cover-frame${data.video ? ' is-video' : ''}">${cover}</div>`}
            ${!data.phones && data.previews && data.previews.length ? `<div class="study-previews">
                ${data.previews.map(([key,lbl])=>`<button type="button" data-shot="${key}" aria-label="Открыть экран — ${lbl}">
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
        intro: 'Tugrik, Polka и Vexel используют общую архитектуру. Схема показывает связи внутри одного сервиса.',
        flow: { ...interactions[id], heading: data.diagram }
    });
    else if (data.arch) mountArchitecture(story.querySelector('.architecture'), data.title, data.arch);

    const viewport = document.getElementById('lightboxContent');
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.id = 'studyScale';
    scale.textContent = 'Увеличить +';
    scale.className = 'btn btn--light btn--sm';
    scale.addEventListener('click', () => {
        const expanded = viewport.classList.toggle('magnified');
        scale.setAttribute('aria-pressed', String(expanded));
        scale.textContent = expanded ? 'Уместить −' : 'Увеличить +';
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
            screen.setAttribute('aria-label','Увеличить — ' + image.alt);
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
