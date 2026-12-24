// The diagrams describe each deployment separately. Lane numbers index the actors.
const architectureNodes = [
    ['หน้าร้าน', 'HTML · CSS · JavaScript', 'แคตตาล็อก', 'Nuxt ส่งหน้าที่พร้อมใช้งานจาก _proto เบราว์เซอร์ขอ /api/catalog อัปเดตราคาและรายการสินค้าที่มีจำหน่าย การค้นหาและการกรองทำงานบนฝั่งไคลเอนต์'],
    ['บัญชีผู้ใช้', 'คำสั่งซื้อ · แชต · รายการโปรด', 'เซสชัน', 'หลังเข้าสู่ระบบ เซิร์ฟเวอร์ตั้งค่า cookie สำหรับทุกคำขอที่ต้องยืนยันตัวตน เซิร์ฟเวอร์จะตรวจสอบเซสชันและเจ้าของข้อมูล ในบัญชีผู้ใช้สามารถดูคำสั่งซื้อ ยอดคงเหลือ การสนทนา และสินค้าที่บันทึกไว้'],
    ['แผงผู้ปฏิบัติงาน', 'Vue 3 · PrimeVue', 'บทบาท', 'ในหน้า /admin พนักงานทำงานกับสินค้า คำสั่งซื้อ และคำร้อง แผงนี้มีเซสชันแยกต่างหาก ตัวจัดการ /api/admin ตรวจสอบสิทธิ์การเข้าถึงแต่ละส่วน'],
    ['Nuxt 4 / Nitro', 'TypeScript · HTTP API', '', 'ตัวจัดการรับคำขอ ตรวจสอบช่องข้อมูลและสิทธิ์ และเรียกใช้ฟังก์ชันฝั่งเซิร์ฟเวอร์ สำหรับคำสั่งซื้อ จะตรวจสอบข้อมูลผู้ซื้อก่อน จากนั้นจึงดำเนินการใน PostgreSQL ไคลเอนต์ได้รับผลลัพธ์หรือข้อผิดพลาดที่ระบุช่องข้อมูล'],
    ['PostgreSQL', 'ธุรกรรมและความสัมพันธ์', 'SQL', 'ไดรเวอร์ pg เชื่อม Nitro กับฐานข้อมูล สินค้าเชื่อมกับแพ็กเกจ คำสั่งซื้อเชื่อมกับผู้ใช้และแพ็กเกจ การเปลี่ยนแปลงยอดคงเหลือบันทึกใน ledger_entries สำหรับการสนทนาใช้ chat_threads และ chat_messages'],
    ['ธนาคารกลางรัสเซีย', 'อัตราแลกเปลี่ยนอัตโนมัติตามการตั้งค่า', 'XML', 'เมื่อเปิดใช้อัตราแลกเปลี่ยนอัตโนมัติ ตัวจัดการตามกำหนดเวลาจะดึงอัตรา USD จาก XML ของธนาคารกลางรัสเซีย เซิร์ฟเวอร์บวกส่วนเพิ่มที่กำหนดและบันทึกค่าไว้ใน settings หากแหล่งข้อมูลขัดข้อง อัตราเดิมจะยังคงอยู่ในฐานข้อมูล'],
    ['อีเมล', 'Unisender Go หรือล็อก', 'การแจ้งเตือน', 'เซิร์ฟเวอร์สร้างอีเมลที่มีรหัสเข้าสู่ระบบและการแจ้งเตือน การส่งใช้ Unisender Go ในโหมดพัฒนา อีเมลจะถูกบันทึกลงล็อก ช่องทางนี้แยกจากการแจ้งเตือนในบัญชีผู้ใช้']
];

const interactions = {
    tugrik: {
        label: 'ซื้อด้วยยอดคงเหลือ',
        actors: ['หน้าร้าน', 'Nitro API', 'PostgreSQL', 'การส่งมอบ'],
        steps: [
            [0,1,'GET /api/catalog/:slug','เปิดแพ็กเกจของบริการ'],
            [1,2,'สินค้า แผน และอัตราแลกเปลี่ยน','อ่านเงื่อนไขล่าสุด'],
            [2,1,'ข้อมูลสำหรับการคำนวณ','ราคา สกุลเงิน และค่าธรรมเนียม'],
            [1,0,'ราคาเป็นรูเบิล','แสดงตัวเลือกการซื้อ'],
            [0,1,'POST /api/orders','แพ็กเกจ ช่องข้อมูล และคีย์ของคำขอ'],
            [1,2,'place_order','ตรวจสอบยอดคงเหลือและตัดเงิน'],
            [2,1,'คำสั่งซื้อที่ชำระแล้ว','ธุรกรรมเสร็จสมบูรณ์'],
            [1,3,'fulfillOrder','บัตร คีย์ หรือการส่งมอบด้วยตนเอง'],
            [1,2,'อ่านคำสั่งซื้ออีกครั้ง','ตรวจสอบสถานะหลังการประมวลผล'],
            [2,1,'บันทึกคำสั่งซื้อ','สถานะและเวลาส่งมอบ'],
            [1,0,'สถานะคำสั่งซื้อ','ส่งคืนสถานะล่าสุด']
        ],
        note: 'หากยอดคงเหลือไม่พอ ธุรกรรมจะถูกยกเลิกก่อนการส่งมอบ การเติมเงินผ่านผู้ให้บริการทดสอบเป็นอีกสถานการณ์หนึ่ง สถานะการชำระเงินเพียงอย่างเดียวไม่ได้หมายความว่าคำสั่งซื้อเสร็จสมบูรณ์แล้ว'
    },
    polka: {
        label: 'บันทึกลงรายการโปรด',
        actors: ['หน้าร้าน', 'Nitro API', 'PostgreSQL', 'บัญชีผู้ใช้'],
        steps: [
            [0,1,'POST /api/auth/login','เข้าสู่ระบบหลังเลือกบุ๊กมาร์ก'],
            [1,2,'ค้นหาบัญชี','ตรวจสอบสถานะผู้ใช้'],
            [1,2,'การสร้างเซสชัน','บันทึกแฮชของโทเคนและวันหมดอายุ'],
            [1,0,'Cookie ของเซสชัน','กลับไปยังตัวเลือกที่พักไว้'],
            [0,1,'POST /api/favorites','ส่งตัวระบุ slug'],
            [1,2,'INSERT ใน favorites','เชื่อมผู้ใช้กับสินค้า'],
            [1,0,'การยืนยัน','คงบุ๊กมาร์กให้ใช้งานอยู่'],
            [3,1,'GET /api/favorites','โหลดรายการที่บันทึกไว้'],
            [1,2,'favorites + products','ดึงข้อมูลสินค้า'],
            [1,3,'รายการโปรด','แสดงรายการในบัญชีผู้ใช้']
        ],
        note: 'แสดงการเข้าสู่ระบบครั้งแรกด้วยรหัสผ่าน หากเซสชันยังใช้งานได้ ขั้นตอนเข้าสู่ระบบจะถูกข้ามไป การบันทึกซ้ำจะถูกละเว้นที่ระดับฐานข้อมูล และหาก API เกิดข้อผิดพลาด อินเทอร์เฟซจะคืนบุ๊กมาร์กกลับสู่สถานะเดิม'
    },
    vexel: {
        label: 'บทสนทนาเกี่ยวกับคำสั่งซื้อ',
        actors: ['บัญชีผู้ใช้', 'Nitro API', 'PostgreSQL', 'ผู้ปฏิบัติงาน'],
        steps: [
            [0,1,'POST /api/chats/send','ข้อความหรือไฟล์ และหมายเลขคำสั่งซื้อ'],
            [1,2,'ตรวจสอบคำสั่งซื้อ','จับคู่คำสั่งซื้อกับเจ้าของ'],
            [1,2,'ข้อความในเธรด','บันทึกข้อความและอัปเดตตัวนับ'],
            [1,0,'การยืนยัน','ส่งคืนเธรดและข้อความ'],
            [3,1,'GET /api/admin/chats/:id','เปิดบทสนทนาในแผง'],
            [1,3,'ประวัติบทสนทนา','หลังตรวจสอบสิทธิ์ของพนักงาน'],
            [3,1,'คำตอบจากผู้ปฏิบัติงาน','POST /api/admin/chats/:id/send'],
            [1,2,'บันทึกคำตอบ','ข้อความและการแจ้งเตือน'],
            [0,1,'GET /api/chats/thread','ส่ง order และ after'],
            [1,2,'ดึงรายการใหม่','เฉพาะข้อความหลัง ID ที่ระบุ'],
            [1,0,'อัปเดตบทสนทนา','แสดงคำตอบในบัญชีผู้ใช้']
        ],
        note: 'บัญชีผู้ใช้จะขอข้อความใหม่เป็นระยะ เธรดแยกผูกกับคำสั่งซื้อ หากคำสั่งซื้อไม่ใช่ของผู้ใช้ เซิร์ฟเวอร์จะไม่เปิดบทสนทนา'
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
        <h2 class="h2">${arch.title || 'สถาปัตยกรรม ' + title}</h2>
        ${arch.intro ? `<p>${arch.intro}</p>` : ''}
        ${route ? `<div class="shot-controls" role="group" aria-label="มุมมองแผนภาพ">
            <button type="button" class="filter-btn" aria-pressed="true" aria-controls="components">คอมโพเนนต์</button>
            <button type="button" class="filter-btn" aria-pressed="false" aria-controls="sequence">${route.label}</button>
        </div>` : ''}
        <div class="arch-panel" id="components">
            <p class="arch-hint">${arch.hint || 'เลือกคอมโพเนนต์เพื่อดูบทบาทของคอมโพเนนต์นั้น'}</p>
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
        previews: [['catalog','แคตตาล็อก'],['first','แพ็กเกจ'],['card','บัตร']],
        roles: [
            ['การออกแบบระบบ', 'แยกการซื้อแพ็กเกจสำเร็จรูปออกจากการออกบัตรตามยอดเงินที่กำหนด'],
            ['UI/UX และ Frontend', 'สร้างการ์ดแพ็กเกจราคาและเชื่อมเข้ากับการคำนวณโดยไม่ต้องโหลดหน้าใหม่'],
            ['Backend และการเชื่อมต่อระบบ', 'พัฒนาการคำนวณอัตราแลกเปลี่ยนและค่าธรรมเนียม การตรวจสอบยอดคงเหลือ และการบันทึกการซื้อ']
        ],
        category: 'ฟินเทค · การสมัครสมาชิก',
        description: 'บริการชำระค่าสมัครสมาชิกจากต่างประเทศเป็นรูเบิล ตั้งแต่การค้นหาในแคตตาล็อกไปจนถึงการเลือกแพ็กเกจและการคำนวณค่าธรรมเนียม',
        concept: 'ฉันจะต้องจ่ายค่าสมัครสมาชิกเท่าไร?',
        audience: 'สำหรับนักออกแบบที่ต่ออายุ Figma ราคาเป็นดอลลาร์ตอบคำถามได้เพียงบางส่วน สิ่งสำคัญคือต้องเห็นค่าธรรมเนียม ยอดรวมเป็นรูเบิล และเข้าใจว่าข้อมูลบัตรจะถูกส่งไปที่ใด',
        scope: 'เราออกแบบไว้สองเส้นทาง หากรู้จักเซอร์วิสอยู่แล้ว การค้นหาจะพาไปยังแพ็กเกจราคา หากไม่มีในแคตตาล็อก สามารถเลือกบัตรเสมือนตามมูลค่าที่ต้องการได้',
        design: 'หนึ่งจุดเน้นในแต่ละขั้นตอน',
        visual: 'บนหน้าหลัก แถบสีเขียวมะนาวเน้นชื่อบริการ ในแคตตาล็อก สีเดียวกันนี้ทำเครื่องหมายตัวกรองที่ใช้งานอยู่ และในการคำนวณนำสายตาไปที่ยอดรวม แผงสีกราไฟต์แยกการเลือกออกจากการยืนยัน',
        fonts: ['Unbounded', 'Manrope', 'IBM Plex Mono'],
        palette: ['#0C1611', '#12B76A', '#C8F542', '#F3F5EE'],
        mobile: 'บนหน้าจอแคบ เราย้ายหมวดหมู่ไปเป็นแถบเลื่อนแนวนอน และเรียงคุณสมบัติของแพ็กเกจเป็นคอลัมน์เดียว โดยคงปุ่มไปยังการเลือกไว้ใต้ราคาทันที',
        modules: [
            ['ค้นหา Figma', 'เรารวมการค้นหา ตัวกรอง และไทล์ไว้ในส่วนเดียว พิมพ์เพียงตัวอักษรแรก ๆ ของชื่อ รายการทั้งหมดก็จะเหลือเฉพาะที่ตรงกัน', [['tiles','บริการทั้งหมด'],['results','ค้นหา “fig”'],['catalog','ส่วนต่างๆ']]],
            ['เปรียบเทียบแผน', 'เราเชื่อมการเลือกแพ็กเกจเข้ากับรายละเอียดความสามารถและการคำนวณ เมื่อเปลี่ยนจาก Professional เป็น Enterprise รายการในแพ็กเกจ ค่าธรรมเนียม และยอดเงินบนปุ่มจะเปลี่ยนตาม', [['first','Professional'],['last','Enterprise'],['plan','การ์ด Figma']]],
            ['เลือกบัตร', 'สำหรับการซื้อครั้งเดียว เราเตรียมเส้นทางผ่านบัตรดอลลาร์ไว้ ในหน้าเดียวมีเงื่อนไขการออกบัตร การเลือกมูลค่า และที่อยู่ผู้รับ การเข้าสู่ระบบเปิดสิทธิ์เข้าถึงวอลเล็ตและคำสั่งซื้อ', [['card','บัตร'],['login','เข้าสู่ระบบ'],['help','ความช่วยเหลือ']]]
        ],
        client: 'เราเชื่อมแคตตาล็อกเข้ากับ API ผ่านอีเวนต์ mc:catalog เมื่อได้รับสินค้าและราคาที่ใช้งานอยู่ หน้าร้านจะอัปเดตตัวนับและรายการโดยไม่ต้องโหลดหน้าใหม่ การค้นหาประมวลผลอินพุตโดยหน่วงเวลา 120 มิลลิวินาที และแสดงไทล์ทีละชุด',
        service: 'บนเซิร์ฟเวอร์ เราคำนึงถึงสกุลเงินของแพ็กเกจและค่าธรรมเนียมของสินค้า ราคาเป็นดอลลาร์ใช้อัตราแลกเปลี่ยนจากการตั้งค่า และรองรับการอัปเดตจาก XML ของธนาคารกลางรัสเซีย คำสั่งซื้อจะบันทึกอัตราแลกเปลี่ยน ณ เวลาที่ซื้อ',
        database: 'ใน PostgreSQL เราเชื่อมสินค้าเข้ากับแพ็กเกจราคาและคำสั่งซื้อ ฟังก์ชัน place_order ล็อกแถวของผู้ใช้ระหว่างการคำนวณและตรวจสอบยอดคงเหลือ หากเงินไม่พอ จะไม่มีการตัดเงิน คำขอซ้ำด้วยคีย์เดิมจะคืนคำสั่งซื้อเดิม',
        testing: 'การทดสอบ API ครอบคลุมการซื้อและการส่งคำขอซ้ำ ฝั่งไคลเอนต์เราจำกัดปริมาณการเรนเดอร์แคตตาล็อกครั้งแรก',
        result: 'ผู้ใช้สามารถค้นหาการสมัครสมาชิก เปรียบเทียบแผน และเห็นยอดรวมทั้งหมด พนักงานจัดการสินค้าและแพ็กเกจในแผงผู้ดูแลระบบ ส่วนเซิร์ฟเวอร์บันทึกคำสั่งซื้อและการเคลื่อนไหวของเงิน',
        diagram: 'ราคากลายเป็นคำสั่งซื้อได้อย่างไร'
    },
    polka: {
        title: 'Polka',
        previews: [['tiles','ดัชนี'],['last','การสมัครสมาชิก'],['card','บัตร']],
        wideModule: 0,
        roles: [
            ['โครงสร้างแคตตาล็อก', 'ออกแบบเส้นทางจากรายการคัดสรรหรือหมวดหมู่ไปสู่หน้าบริการสมัครสมาชิก'],
            ['ออกแบบและเขียนหน้าเว็บ', 'ย้ายกริดแบบหนังสือพิมพ์มาสู่หน้าจอมือถือ และสร้างเทมเพลตสำหรับเซอร์วิสต่าง ๆ'],
            ['API และฐานข้อมูล', 'เชื่อมหน้าร้านเข้ากับแพ็กเกจราคา และเพิ่มการบันทึกรายการโปรดไว้ในบัญชี']
        ],
        category: 'แคตตาล็อกการสมัครสมาชิก · เว็บเซอร์วิส',
        demo: 'https://polka-web.vercel.app/',
        description: 'แคตตาล็อกบริการสมัครสมาชิกจากต่างประเทศในรูปแบบนิตยสาร หมวดหมู่และคอลเลกชันจากกองบรรณาธิการช่วยให้เลือกบริการ เปรียบเทียบแพ็กเกจ และไปสู่การสั่งซื้อ',
        concept: 'จะเลือกอะไรดีหากไม่มีความต้องการที่ชัดเจน?',
        audience: 'ผู้อ่านอาจรู้เพียงสิ่งที่ต้องการ เช่น หาหนังดูสักเรื่องตอนเย็น ในหน้าแรกเราจึงแสดงรายการคัดสรรพร้อมราคา ส่วนในแคตตาล็อกเราทำดัชนีหมวดหมู่สำหรับผู้ที่อยากดูตัวเลือกทั้งหมด',
        scope: 'แต่ละบริการมีหน้าของตัวเองพร้อมตัวเลือกการสมัครสมาชิก สามารถเก็บตัวเลือกไว้ในรายการโปรด และหลังเข้าสู่ระบบก็กลับไปดูรายการที่บันทึกไว้และคำสั่งซื้อได้',
        design: 'การนำทางตามแบบแผนหนังสือพิมพ์',
        visual: 'เราจัดหน้าแรกจากหัวนิตยสาร ดัชนีหมวดหมู่ และคอลัมน์ “ในฉบับนี้” ฟอนต์แบบมีเชิงแยกหัวข้อออกจากเนื้อหาหลัก เส้นบาง ๆ เชื่อมชื่อเข้ากับราคา และสีแดงชาดระบุหมวดที่กำลังเปิดอยู่',
        fonts: ['Playfair Display', 'Golos Text', 'JetBrains Mono'],
        palette: ['#1A1712', '#D8431C', '#F2EDE3', '#FBF8F1'],
        mobile: 'บนโทรศัพท์ คอลัมน์จะกลายเป็นบล็อกเรียงต่อกัน หมวดหมู่เลื่อนแยกได้ และข้างชื่อบริการยังคงมีราคา เงื่อนไข และปุ่มเลือก',
        modules: [
            ['เปิดหมวด', 'แทนที่จะใช้เมนูยาว เราทำสารบัญพร้อมจำนวนรายการ ผู้ใช้อ่านแคตตาล็อกตามหมวด หรือค้นหาบริการสมัครสมาชิกที่ต้องการจากตัวอักษรแรก ๆ ได้', [['catalog','สารบัญ'],['tiles','ดัชนี'],['results','ค้นหา “net”']]],
            ['เลือกการสมัครสมาชิก', 'Netflix มีสองตัวเลือก เราคงตำแหน่งบรรทัดราคาและค่าธรรมเนียมไว้เหมือนเดิม เพื่อให้เปรียบเทียบยอดรวมได้รวดเร็วเมื่อสลับระหว่าง Standard และ Premium', [['plan','Netflix'],['first','Standard'],['last','Premium']]],
            ['กลับไปที่ตัวเลือก', 'สำหรับผู้เข้าชมที่ยังไม่มีบัญชี เรารวมการเข้าสู่ระบบและการสมัครสมาชิกไว้ในหน้าคู่เดียว หากเพิ่มเซอร์วิสในรายการโปรดก่อนเข้าสู่ระบบ เว็บไซต์จะจำตัวเลือกไว้และดำเนินการต่อให้เสร็จหลังเข้าสู่ระบบ', [['login','เข้าสู่ระบบ'],['card','เงื่อนไขบัตร'],['help','ความช่วยเหลือ']]]
        ],
        client: 'เราสร้างส่วนหัวร่วม ดัชนีหมวดหมู่ และเทมเพลตหน้าของแต่ละเซอร์วิส คำค้นจากสารบัญส่งต่อไปยังแคตตาล็อกผ่านที่อยู่ของหน้า ฝั่งไคลเอนต์เก็บหมวดหมู่ที่เลือก คำค้นหา และจำนวนรายการที่แสดง',
        service: 'สำหรับดัชนี API จะเลือกสินค้าที่เปิดใช้งานและหาราคาต่ำสุดที่มีจากแพ็กเกจต่างๆ พนักงานปรับรายการสินค้าผ่านแผงที่สร้างด้วย Vue หน้าร้านสาธารณะจะอัปเดตราคาและซ่อนรายการที่ไม่พร้อมให้บริการ',
        database: 'รายการโปรดจัดเก็บเป็นความเชื่อมโยงระหว่างผู้ใช้กับสินค้า การเพิ่มซ้ำไม่สร้างรายการที่สอง เมื่อลบ เซิร์ฟเวอร์จะตรวจสอบเจ้าของ และในการเข้าใช้ครั้งถัดไป รายการจะขอข้อมูลสินค้าล่าสุด',
        testing: 'เพื่อการตอบสนองที่รวดเร็ว เราสลับบุ๊กมาร์กทันที หากคำขอไม่สำเร็จ จะคืนค่าสถานะเดิม การทดสอบตรวจสอบการเพิ่มซ้ำและรายการในลิสต์',
        result: 'Polka มีทางเข้าแคตตาล็อกสองทาง คือคอลเลกชันแนะนำและการค้นหา ทั้งสองทางพาไปยังการ์ดที่มีแพ็กเกจ ส่วนรายการที่บันทึกไว้ ประวัติคำสั่งซื้อ และการจัดการรายการสินค้าเป็นหน้าที่ของแพลตฟอร์มร่วม',
        diagram: 'เกิดอะไรขึ้นกับบุ๊กมาร์ก'
    },
    vexel: {
        title: 'Vexel',
        previews: [['catalog','แคตตาล็อก'],['first','มูลค่าที่มีให้เลือก'],['help','ความช่วยเหลือ']],
        wideModule: 1,
        roles: [
            ['สถานการณ์การใช้งาน', 'ออกแบบเส้นทางจากการค้นหาไปสู่การเติมเงินและการแจ้งปัญหาของคำสั่งซื้อที่ระบุ'],
            ['อินเทอร์เฟซ', 'สร้างแผงเทอร์มินัลที่มีช่องกรอก ปุ่ม และสวิตช์แบบทั่วไป'],
            ['ตรรกะฝั่งเซิร์ฟเวอร์', 'แยกสิทธิ์การเข้าถึงการสนทนาของผู้ซื้อและผู้ปฏิบัติงาน และเชื่อมข้อความเข้ากับคำสั่งซื้อ']
        ],
        category: 'บริการดิจิทัล · เว็บเซอร์วิส',
        description: 'หน้าร้านบริการสมัครสมาชิกและการเติมเงินเกมในสไตล์เทอร์มินัล ผู้ใช้เลือกบริการและจำนวนเงิน ติดตามคำสั่งซื้อ และขอความช่วยเหลือได้',
        concept: 'จะใช้เทอร์มินัลโดยไม่ต้องพิมพ์คำสั่งได้อย่างไร?',
        audience: 'เกมเมอร์ที่เติมเงิน Steam ต้องการมูลค่าที่ชัดเจนและยอดรวมสุทธิ ภาษาภาพแบบคอนโซลคุ้นเคยสำหรับกลุ่มนี้ แต่การพิมพ์คำสั่งเพื่อซื้อของคงไม่สะดวก',
        scope: 'เราเปลี่ยนบรรทัดเทอร์มินัลให้เป็นช่องค้นหาธรรมดา แคตตาล็อกเป็นลิงก์ และคำสั่งเป็นปุ่ม ทีมซัพพอร์ตเห็นคำร้องเกี่ยวกับคำสั่งซื้อในแผงแยก',
        design: 'หน้าต่าง ตาราง และบรรทัดคำสั่ง',
        visual: 'เราแบ่งพื้นที่ทำงานเป็นหน้าต่างที่มีแถบที่อยู่ สีอำพันเน้นคำสั่งและมูลค่าที่เลือก ตัวเลขแบบโมโนสเปซทำให้คอลัมน์ราคาเรียงตรง ส่วนสีชมพูใช้ระบุการกระทำและข้อความที่สำคัญ',
        fonts: ['Press Start 2P', 'Fira Code'],
        palette: ['#0E0D0A', '#FFB000', '#5CE1E6', '#FF5E7E'],
        mobile: 'บนมือถือ แผงต่างๆ เรียงต่อกันในแนวตั้ง ช่องค้นหายังคงเป็นช่องกรอกข้อมูล ส่วนปุ่มเลือกมูลค่าและการคำนวณใช้ความกว้างทั้งหมดที่มี',
        modules: [
            ['ไปยังแคตตาล็อก', 'เราวางรายการหมวดหมู่ไว้ทางซ้าย และช่องค้นหาไว้ทางขวา เมื่อค้นหา “ste” จะเหลือการ์ด Steam การล้างตัวกรองจะแสดงรายการทั้งหมดอีกครั้ง', [['catalog','ส่วนต่างๆ'],['results','ค้นหา “ste”'],['tiles','บริการทั้งหมด']]],
            ['ระบุมูลค่า', 'เราให้แต่ละมูลค่ามีปุ่มของตัวเองพร้อมราคาเป็นรูเบิล การเลือกจะเปลี่ยนไฮไลต์ ข้อความอธิบาย และการคำนวณในหน้าต่างข้าง ๆ', [['first','20 USD'],['last','100 USD'],['plan','หน้า Steam']]],
            ['ขอความช่วยเหลือ', 'ในหน้าช่วยเหลือ เรานำสถานการณ์ที่พบบ่อยขึ้นมาไว้ด้านหน้า สำหรับคำถามเกี่ยวกับการซื้อ เราเตรียมช่องสนทนาแยกไว้ในบัญชีผู้ใช้ ผู้ปฏิบัติงานเห็นบริบทของคำสั่งซื้อนั้น ๆ', [['help','ความช่วยเหลือ'],['login','เข้าสู่ระบบ'],['card','บัตร']]]
        ],
        client: 'เราสร้างแผงเลือกและแผงคำนวณที่นำกลับมาใช้ซ้ำได้ ตัวเลือกที่เลือกไว้เก็บในสถานะของหน้า การสลับจึงเปลี่ยนเฉพาะช่องที่เกี่ยวข้อง IntersectionObserver คอยติดตามการมองเห็นของส่วนคำนวณและควบคุมแผงชำระเงินแบบย่อ',
        service: 'เราแยกฝ่ายช่วยเหลือทั่วไปออกจากการสนทนาเกี่ยวกับคำสั่งซื้อ เซิร์ฟเวอร์ตรวจสอบความเป็นเจ้าของคำสั่งซื้อก่อนเปิดเธรด หลังข้อความแรก ระบบจะสร้างบทสนทนาที่ผู้ปฏิบัติงานมองเห็นในแผงผู้ดูแลระบบ',
        database: 'ใน PostgreSQL ข้อความผูกกับเธรด และเธรดผูกกับผู้ใช้ รวมถึงคำสั่งซื้อหากจำเป็น เพื่อรับข้อมูลใหม่ ไคลเอนต์ส่งรหัสของข้อความล่าสุดไป API จะส่งกลับเฉพาะรายการที่ใหม่กว่าและทำเครื่องหมายว่าเธรดนั้นอ่านแล้ว',
        testing: 'สถานการณ์อัตโนมัติมีการตรวจสอบแชตและสิทธิ์การเข้าถึง ฝั่งไคลเอนต์เราจำกัดการอัปเดตรายการข้อความ และปิดแอนิเมชันการปรากฏของแผงสำหรับผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว',
        result: 'แคตตาล็อก การเลือกมูลค่า การคำนวณ และการเข้าสู่บัญชีผู้ใช้ ทำงานอยู่ในอินเทอร์เฟซเทอร์มินัลเดียว เซิร์ฟเวอร์จัดการสถานะคำสั่งซื้อ และผู้ปฏิบัติงานสามารถตอบในห้องสนทนาที่ผูกกับการซื้อนั้นได้',
        diagram: 'เส้นทางของข้อความถึงฝ่ายสนับสนุน'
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
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', data.title + (platform ? ' — หน้าหลักของบริการ' : ' — ภาพปกโปรเจกต์'));

    const custom = key => key.includes('/');
    const imagePath = key => custom(key) ? encodeURI(key) : '../img/cases/' + (['desktop','mobile'].includes(key) ? '' : 'screens/') + id + '-' + key + '.webp';
    const thumbPath = key => custom(key) ? imagePath(key) : imagePath(key + '-thumb');
    const coverKey = data.phones ? data.phones[0][0] : data.cover || 'desktop';
    const zoomImage = (key, label) => {
        const hero = key === coverKey;
        const mobile = key === 'mobile' || key.endsWith('-m');
        const size = custom(key) ? '' : mobile ? 'width="585" height="1266"' : hero ? 'width="1440" height="960"' : 'width="1485" height="1013"';
        return `<button type="button" class="case-screen" data-shot="${key}" aria-label="ขยาย — ${label}">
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
    const mobileShots = platform ? [['mobile','หน้าแรก'],['catalog-m','แคตตาล็อก'],['plan-m','การเลือกแพ็กเกจ']] : (data.mobileShots || []);
    const designShot = !mobileShots.length && data.designShot;
    const technical = platform ? [
        ['Frontend', data.client],
        ['Backend และ API', data.service],
        ['โมเดลข้อมูล', data.database],
        ['การทดสอบและการเพิ่มประสิทธิภาพ', data.testing]
    ] : (data.tech || []);
    const stack = platform ? ['JavaScript', 'TypeScript', 'Nuxt 4', 'Vue 3', 'PrimeVue', 'PostgreSQL'] : (data.stack || []);
    const chips = list => list.length ? `<ul class="chips">${list.map(s=>`<li class="chip">${s}</li>`).join('')}</ul>` : '';
    const status = platform ? 'คำสั่งซื้อชำระจากยอดเงินภายใน สำหรับการเติมเงิน เวอร์ชันนี้เชื่อมต่อกับผู้ให้บริการทดสอบ' : data.status;
    const cover = data.video
        ? `<div class="study-video"><iframe src="https://player.vimeo.com/video/${data.video}?dnt=1&title=0&byline=0&portrait=0" title="${data.title} — วิดีโอ" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
        : zoomImage(coverKey, data.title + (platform ? ' — หน้าแรก' : ' — หน้าปก'));
    const fontRoles = data.fontRoles || ['หัวข้อ','ข้อความ','คำบรรยายภาพ'];
    const materials = data.materials || [];
    const material = ({title, file}) => {
        const pdf = /\.pdf$/i.test(file);
        return `<div class="pdf-item${pdf ? '' : ' image-document-item'}">
            <div class="pdf-item-header">
                <h3 class="pdf-item-title">${title}</h3>
                <a href="${encodeURI(file)}" target="_blank" rel="noopener noreferrer" class="link">${pdf ? 'เปิด PDF' : 'เปิดรูปภาพ'} ↗</a>
            </div>
            ${pdf
                ? `<div class="pdf-viewer-wrapper"><iframe src="${encodeURI(file)}#toolbar=0&navpanes=0&scrollbar=1" title="${title}" loading="lazy"></iframe></div>`
                : `<div class="image-document-viewer"><img src="${encodeURI(file)}" alt="${title}" loading="lazy" decoding="async"></div>`}
        </div>`;
    };

    // Numbered section labels follow the parts actually present on the page.
    let part = 0;
    const label = name => `<span class="case-label"><i>${String(++part).padStart(2,'0')}</i>${name}</span>`;
    const roleLine = data.roleLine || 'UI/UX ดีไซน์ · Frontend · Backend';
    const meta = [
        data.year ? ['ปี', data.year] : null,
        ['ผลงาน', roleLine],
        stack.length ? ['สแตก', stack.join(', ')] : null
    ].filter(Boolean);
    const sections = [];
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('บริบทและโจทย์')}<h2 class="h2">${data.concept}</h2></div>
            <div class="case-text"><p>${data.audience}</p></div>
        </section>`);
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('แนวทางแก้ไข')}</div>
            <div class="case-text"><p class="case-solution">${data.scope}</p></div>
        </section>`);
    if (data.roles) sections.push(`<section class="case-section wrap">
            ${label('กระบวนการและบทบาท')}
            <ol class="case-roles">${data.roles.map(([name, text],i)=>`<li data-reveal style="--delay:${(i*0.08).toFixed(2)}s"><span class="index-num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
        </section>`);
    if (data.design) sections.push(`<section class="case-section case-visual">
            <div class="wrap study-design${mobileShots.length || designShot ? '' : ' text-only'}">
                <div class="design-text">
                    ${label(data.designLabel || 'แนวคิดด้านภาพ')}
                    <h2 class="h2">${data.design}</h2>
                    <p>${data.visual}</p>
                    ${data.palette ? `<ul class="swatches" aria-label="ชุดสีของอินเทอร์เฟซ">${data.palette.map(c=>`<li><span style="background:${c}"></span>${c}</li>`).join('')}</ul>` : ''}
                    ${data.fonts ? `<ul class="type-spec">${data.fonts.map((font,i)=>`<li><span>${fontRoles[i]}</span><b>${font}</b></li>`).join('')}</ul>` : ''}
                    ${data.mobile ? `<p>${data.mobile}</p>` : ''}
                </div>
                ${mobileShots.length ? `<div class="mobile-pair">
                    ${mobileShots.map(([key,lbl])=>zoomImage(key,data.title + ' บนมือถือ — ' + lbl)).join('')}
                </div>` : designShot ? (designShot[2] === 'phones' ? phones([designShot], data.title) : `<div class="study-stage">${zoomImage(designShot[0], data.title + ' — ' + designShot[1])}</div>`) : ''}
            </div>
        </section>`);
    // On-site footage: real recordings that confirm the project was delivered.
    if (data.footage) sections.push(`<section class="case-section wrap study-footage">
            ${label('ภาพถ่ายจากสถานที่จริง')}
            <h2 class="h2">การฉายภาพบนอาคาร</h2>
            <div class="footage">${data.footage.map(([src, poster, caption, shape]) => `<figure class="footage-item footage-item--${shape}">
                <video src="${encodeURI(src)}" poster="${encodeURI(poster)}" playsinline muted preload="none" ${shape === 'tall' ? 'autoplay loop' : 'controls'} aria-label="${caption}"></video>
                <figcaption>${caption}</figcaption>
            </figure>`).join('')}</div>
        </section>`);
    if (modules.length) sections.push(`<section id="screens" class="case-section study-demo">
            <div class="wrap">
                <div class="case-split case-split--head">
                    <div>${label(data.demoSection || 'อินเทอร์เฟซขณะใช้งาน')}<h2 class="h2">${data.journey || 'เส้นทางของผู้ใช้'}</h2></div>
                    <p class="study-hint">${modules.some(m=>m[2].length > 1 && m[3] !== 'phones') ? 'สลับสถานะด้วยปุ่ม ' : ''}แตะที่หน้าจอเพื่อดูรายละเอียด</p>
                </div>
                ${modules.map(moduleBlock).join('')}
            </div>
        </section>`);
    if (platform || data.arch || technical.length) {
        const engineering = technical.length ? `<div class="engineering">${technical.map(([heading,text])=>`<div data-reveal><h3>${heading}</h3><p>${text}</p></div>`).join('')}</div>` : '';
        sections.push(`<section class="case-section wrap study-tech">
            ${label(platform ? 'สถาปัตยกรรมและการพัฒนา' : data.arch ? (data.arch.label || 'สถาปัตยกรรมและการพัฒนา') : (data.techLabel || 'การพัฒนาทางเทคนิค'))}
            ${platform || data.arch ? '<div class="architecture" id="architecture"></div>' : `<h2 class="h2 study-tech-title">${data.techTitle || 'ระบบทำงานอย่างไร'}</h2>`}
            ${engineering}
            ${platform ? `<details class="study-base">
                <summary>สถาปัตยกรรมร่วมของ Tugrik, Polka และ Vexel</summary>
                <div>
                    <p>หน้าสาธารณะประกอบขึ้นจากเทมเพลต HTML, CSS และโมดูล JavaScript ที่ใช้ร่วมกัน Nuxt ส่งไฟล์หน้าร้านที่พร้อมใช้งาน สินค้ามีที่อยู่ในรูปแบบ <code>/service/…</code> ส่วนแผงผู้ดูแลระบบมีหน้า Vue แยกพร้อมคอมโพเนนต์ PrimeVue</p>
                    <p>ตัวจัดการ Nitro รับคำขอไปยัง API เข้าสู่ระบบได้ด้วยรหัสผ่านหรือรหัสยืนยัน เซิร์ฟเวอร์จัดเก็บแฮชของโทเคนเซสชัน ตรวจสอบสิทธิ์การเข้าถึง และส่งข้อผิดพลาดของแบบฟอร์มกลับมาแยกตามช่อง</p>
                    <p>ใน PostgreSQL ผู้ใช้ แพ็กเกจราคา คำสั่งซื้อ และธุรกรรมยอดคงเหลือเชื่อมโยงถึงกัน การซื้อดำเนินการผ่านฟังก์ชัน place_order สำหรับการคำนวณเป็นรูเบิลมีการกำหนดอัตราแลกเปลี่ยนและค่าธรรมเนียม ในแผงผู้ดูแลระบบ พนักงานอัปเดตแคตตาล็อกและจัดการคำสั่งซื้อ</p>
                </div>
            </details>` : ''}
        </section>`);
    }
    if (materials.length) sections.push(`<section class="case-section wrap study-materials">
            ${label('เอกสารประกอบ')}
            <h2 class="h2">เอกสารประกอบโปรเจกต์</h2>
            <div class="pdf-list">${materials.map(material).join('')}</div>
        </section>`);
    sections.push(`<section class="case-section wrap study-end">
            <div>${label('ผลลัพธ์')}<h2 class="h2">${data.title}</h2>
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
                        ${modules.length ? `<a class="btn" href="#screens">อินเทอร์เฟซ ↓</a>` : ''}
                        ${data.demo ? `<a class="btn ${modules.length ? 'btn--outline' : ''}" href="${data.demo}" target="_blank" rel="noopener noreferrer">${data.demoLabel || 'เปิดเว็บไซต์'} ↗</a>` : ''}
                        ${data.video ? `<a class="btn btn--outline" href="https://vimeo.com/${data.video}" target="_blank" rel="noopener noreferrer">เปิดใน Vimeo ↗</a>` : ''}
                    </div>
                </div>
            </div>
            <dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </header>
        <section class="case-cover wrap">
            ${data.phones ? `<div class="cover-phones">${phones(data.phones, data.title)}</div>` : `<div class="cover-frame${data.video ? ' is-video' : ''}">${cover}</div>`}
            ${!data.phones && data.previews && data.previews.length ? `<div class="study-previews">
                ${data.previews.map(([key,lbl])=>`<button type="button" data-shot="${key}" aria-label="เปิดหน้าจอ — ${lbl}">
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
        intro: 'Tugrik, Polka และ Vexel ใช้สถาปัตยกรรมร่วมกัน แผนภาพแสดงความเชื่อมโยงภายในบริการหนึ่ง',
        flow: { ...interactions[id], heading: data.diagram }
    });
    else if (data.arch) mountArchitecture(story.querySelector('.architecture'), data.title, data.arch);

    const viewport = document.getElementById('lightboxContent');
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.id = 'studyScale';
    scale.textContent = 'ขยาย +';
    scale.className = 'btn btn--light btn--sm';
    scale.addEventListener('click', () => {
        const expanded = viewport.classList.toggle('magnified');
        scale.setAttribute('aria-pressed', String(expanded));
        scale.textContent = expanded ? 'ย่อให้พอดี −' : 'ขยาย +';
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
            screen.setAttribute('aria-label','ขยาย — ' + image.alt);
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
