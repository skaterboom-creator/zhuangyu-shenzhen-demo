(() => {
  const params = new URLSearchParams(location.search);
  const page = location.pathname.match(/\/(p\d{2})-[^/]+\//)?.[1];
  const one = (q) => document.querySelector(q);
  const all = (q) => [...document.querySelectorAll(q)];
  const text = (q, value) => { const node = one(q); if (node) node.textContent = value; };
  const routes = {
    p01:'p01-home/P01_Home.html', p02:'p02-categories/P02_Categories.html',
    p03:'p03-ai-start/P03_AI_Start.html', p06:'p06-look-detail/P06_Look_Detail.html',
    p07:'p07-artist-list/P07_Artist_List.html', p08:'p08-artist-detail/P08_Artist_Detail.html',
    p09:'p09-booking-confirm/P09_Booking_Confirm.html', p10:'p10-order-detail/P10_Order_Detail.html',
    p11:'p11-spaces/P11_Spaces.html', p13:'p13-orders/P13_Orders.html',
    p14:'p14-profile/P14_Profile.html', p15:'p15-institutions/P15_Institutions.html'
  };
  const url = (id, values) => {
    const search = new URLSearchParams(values).toString();
    return '../' + routes[id] + (search ? '?' + search : '');
  };
  const go = (id, values) => { location.href = url(id, values); };
  const bind = (q, callback) => one(q)?.addEventListener('click', callback);
  const looks = {
    thai:['轻泰氛围感日常妆',45], peach:['清透蜜桃原生感',40], smoky:['冷调猫系烟熏妆',60]
  };
  const look = Object.prototype.hasOwnProperty.call(looks, params.get('look')) ? params.get('look') : 'thai';
  const clean = new URLSearchParams(params);
  for (const key of ['photo','faceRatio','faceShape','points','skinType']) clean.delete(key);
  const keep = Object.fromEntries(clean);
  const way = {
    0:['到店化妆','南山区科技园南区 · 光影工作室'],
    30:['上门服务','深圳上门 · 具体地址待确认'],
    50:['活动现场','深圳活动现场 · 具体地址待确认'],
    39:['自助空间','南山 · 光影美妆舱']
  };
  const ordersKey = 'zhuangyu.demoOrders';
  const orders = () => {
    try { const list = JSON.parse(localStorage.getItem(ordersKey)); return Array.isArray(list) ? list : []; }
    catch { return []; }
  };
  const save = (list) => {
    try { localStorage.setItem(ordersKey, JSON.stringify(list.slice(0,15))); return true; }
    catch { return false; }
  };
  const reset = () => {
    try { sessionStorage.removeItem('zhuangyu.faceSummary'); sessionStorage.removeItem('zhuangyu.skinPreference'); } catch {}
  };
  const defaultSlot = /^\d\d:\d\d$/.test(params.get('slot') || '') ? params.get('slot') : '18:30';
  const timeAt = (slot) => (params.get('when') === '明天' ? '明天' : params.get('when')?.includes('周末') ? '本周末' : '今天') + ' ' + slot;
  const chen = params.get('artist') === 'chen';
  const space = params.get('space') === '1';
  const cos = params.get('confirm') === '1';

  if (page === 'p01') {
    bind('#start-ai-btn', () => { reset(); go('p03', {area:one('#current-city-label')?.textContent.trim() || '深圳 · 全城'}); });
    bind('#direct-find-btn', () => go('p02'));
    bind('#nearby-space-btn', () => go('p11'));
    bind('#quick-orders-btn', () => go('p13'));
    all('.category-option').forEach(btn => btn.addEventListener('click', () => go('p02',{category:btn.dataset.category})));
    all('article.demo-book-btn').forEach((item, index) => {
      const action = () => go('p06',{look:['thai','smoky','peach'][index % 3]});
      item.addEventListener('click',action);
      item.tabIndex = 0;
      item.setAttribute('role','link');
      item.addEventListener('keydown', e => { if (e.key === 'Enter') action(); });
    });
    all('button.demo-book-btn').forEach(btn => btn.addEventListener('click', () => {
      const label = btn.textContent;
      go(label.includes('保障') ? 'p15' : label.includes('镜位') ? 'p11' : 'p08');
    }));
    const tabs = {'首页':'p01','找妆':'p02','订单':'p13','我的':'p14'};
    all('nav[aria-label="小程序主导航"] button').forEach(btn => {
      const target = tabs[btn.querySelector('[data-design-text-token="label-sm"]')?.textContent.trim()];
      if (target) btn.addEventListener('click', () => go(target));
    });
  }
  if (page === 'p02') all('.cat-pill').find(btn => btn.dataset.cat === params.get('category'))?.click();
  if (page === 'p03') bind('#continue-btn', reset);
  if (page === 'p07') {
    if (params.has('area')) text('#artist-area', params.get('area'));
    if (params.has('when')) text('#artist-when', params.get('when'));
    if (params.has('people')) text('#artist-people', params.get('people').replace(/\s*人$/,'') + ' 人');
    all('a[href*="P08_Artist_Detail.html"]').forEach((a,i) => { a.href = url('p08',{...keep,look,...(i ? {artist:'chen'} : {})}); });
    all('a[href*="P06_Look_Detail.html"]').forEach(a => { a.href = url('p06',{...keep,look}); });
  }
  if (page === 'p08') {
    let selectedCos = cos;
    let slot = defaultSlot;
    const services = all('.svc-option');
    const slots = all('.slot-btn');
    const update = () => {
      one('#book-next-btn').href = url('p09',{...keep,look,slot,confirm:selectedCos?'1':'0'});
      if (chen && !selectedCos) text('#selected-svc-price','¥298');
    };
    if (chen) {
      text('h1','陈念 · 自由化妆师');
      text('.svc-option .tabular-nums','¥298');
      if (services[1]) services[1].hidden = true;
    }
    services.forEach(btn => btn.addEventListener('click', () => { selectedCos = btn.dataset.confirm === 'true'; update(); }));
    slots.forEach(btn => btn.addEventListener('click', () => { slot = btn.textContent.trim(); update(); }));
    if (cos && !chen) services.find(btn => btn.dataset.confirm === 'true')?.click();
    slots.find(btn => btn.textContent.trim() === slot)?.click();
    all('a[href*="P07_Artist_List.html"]').forEach(a => { a.href = url('p07',{...keep,look}); });
    bind('#book-next-btn',update);
    update();
  }
  if (page === 'p11') {
    let slot = '18:00';
    const choices = all('.space-slot');
    const update = () => {
      const link = one('#space-modal a[href*="P09_Booking_Confirm.html"]');
      if (link) link.href = url('p09',{space:1,slot});
      choices.forEach(btn => {
        const active = btn.textContent.trim() === slot;
        btn.classList.toggle('border-light-primary',active);
        btn.classList.toggle('border-light-outline-variant',!active);
        btn.classList.toggle('bg-light-secondary-container',active);
        btn.classList.toggle('bg-light-surface-container-lowest',!active);
        btn.setAttribute('aria-pressed',String(active));
      });
    };
    choices.forEach(btn => btn.addEventListener('click', () => { slot = btn.textContent.trim(); update(); }));
    update();
  }
  if (page === 'p09') {
    const name = space ? '自助化妆镜位' : cos ? '二次元 COS 角色全妆' : looks[look][0];
    const provider = space ? '光影美妆舱' : chen ? '陈念' : '林知夏';
    const duration = space ? 60 : cos ? 90 : looks[look][1];
    const base = space ? 39 : cos ? 358 : chen ? 298 : 268;
    const time = timeAt(defaultSlot);
    let fee = space ? 39 : chen ? 30 : 0;
    const status = cos || chen ? 'pending' : 'upcoming';
    const submit = one('#submit-booking-btn');
    const back = one('a[href*="P08_Artist_Detail.html"]');
    if (back) back.href = space ? url('p11') : url('p08',keep);
    text('#confirm-svc-summary',provider+' · '+name+'（'+duration+' 分钟'+(status==='pending'?'，待确认':'')+'）');
    text('#booking-time',time);
    if (space) all('main li, main p').forEach(el => {
      if (el.children.length) return;
      if (el.textContent.includes('底妆、眼妆、自然假睫毛')) el.textContent = '• 包含：预约时段内的独立镜位与灯光';
      if (el.textContent.includes('复杂盘发、假发修剪')) el.textContent = '• 不含：化妆师服务与个人化妆品';
    });
    const render = () => {
      const extra = space ? 0 : fee;
      text('#booking-place',way[fee][1]);
      text('#base-price','¥'+base);
      text('#extra-fee','¥'+extra);
      text('#total-price','¥'+(base+extra));
      text('#bottom-total','¥'+(base+extra));
      submit.href = url('p10',{pending:status==='pending'?'1':'0',look,slot:defaultSlot,fee,when:params.get('when')||'',...(space?{space:1}:{}),...(chen?{artist:'chen'}:{})});
      all('.way-btn').forEach(btn => {
        const active = Number(btn.dataset.fee) === fee;
        btn.hidden = (space || chen) && !active;
        btn.classList.toggle('border-light-primary',active);
        btn.classList.toggle('bg-light-secondary-container',active);
        btn.classList.toggle('text-light-on-secondary-container',active);
        btn.classList.toggle('border-light-outline-variant',!active);
        btn.classList.toggle('bg-light-surface-container-lowest',!active);
        btn.classList.toggle('text-light-on-surface',!active);
        btn.setAttribute('aria-pressed',String(active));
        if (space && active) btn.textContent = '自助镜位';
      });
    };
    all('.way-btn').forEach(btn => btn.addEventListener('click', () => { fee = Number(btn.dataset.fee); render(); }));
    submit.addEventListener('click', () => {
      const id = 'DEMO-' + Date.now().toString(36).toUpperCase();
      const row = {id,name,provider,time,place:way[fee][1],way:way[fee][0],amount:base+(space?0:fee),status};
      if (save([row,...orders()])) submit.href = url('p10',{order:id});
    });
    render();
  }
  if (page === 'p10') {
    const saved = orders().find(row => row.id === params.get('order'));
    const pending = params.get('pending') === '1';
    const fee = way[Number(params.get('fee'))] ? Number(params.get('fee')) : 0;
    const row = saved || {
      id:pending?'DEMO-0842':'DEMO-0841', name:space?'自助化妆镜位':pending&&!chen?'二次元 COS 角色全妆':params.has('look')?looks[look][0]:'柔雾约会快妆',
      provider:space?'光影美妆舱':chen?'陈念':pending?'Kira':'林知夏',
      time:timeAt(defaultSlot),place:way[fee][1],amount:space?39:(chen?298:pending?358:268)+fee,status:pending?'pending':'upcoming'
    };
    let status = row.status;
    let timeout;
    const toast = value => {
      const element = one('#toast');
      if (!element) return;
      clearTimeout(timeout); element.hidden = false; element.textContent = value;
      timeout = setTimeout(() => { element.hidden = true; },2200);
    };
    const render = () => {
      const cancelled = status === 'cancelled', wait = status === 'pending';
      text('#status-icon',cancelled?'cancel':wait?'hourglass_top':'check_circle');
      text('#status-title',cancelled?'演示预约已取消':wait?'等待服务方确认':'演示预约成功');
      text('#status-sub',cancelled?'本地演示记录已更新，无真实退款':wait?'已提交演示申请，等待服务方确认':'此为演示结果，不会产生真实扣款');
      text('#toggle-status-btn',wait?'切换成功态':'切换待确认态');
      one('#toggle-status-btn').hidden = cancelled || Boolean(saved);
      one('#cancel-demo-btn').hidden = cancelled;
    };
    for (const [key,value] of Object.entries({id:row.id,svc:row.name,amt:'¥'+row.amount,time:row.time,place:row.place,provider:row.provider})) text('#order-'+key,value);
    bind('#toggle-status-btn',() => { status = status==='pending'?'upcoming':'pending'; render(); });
    bind('#cancel-demo-btn',() => {
      status = 'cancelled';
      if (saved) save(orders().map(item => item.id===row.id ? {...item,status} : item));
      render(); toast('已取消演示预约');
    });
    bind('#support-demo-btn',() => toast('演示客服入口 · 工作日 09:00–21:00'));
    render();
  }
  if (page === 'p13') {
    const template = one('article.order-card');
    const data = orders();
    if (!template || !data.length) return;
    data.forEach(row => {
      const card = template.cloneNode(true);
      card.dataset.status = row.status;
      const fields = card.querySelectorAll('[data-design-text-token]');
      fields[0].textContent = ({pending:'待确认',upcoming:'待服务',cancelled:'已取消'})[row.status]+' · 本机演示';
      fields[1].textContent = '¥'+row.amount;
      fields[2].textContent = row.name+' · '+row.provider;
      fields[3].textContent = row.time+' · '+row.way;
      card.querySelector('a').href = url('p10',{order:row.id});
      template.before(card);
    });
    all('.order-tab').forEach(tab => tab.addEventListener('click',() => {
      const cards = all('article.order-card');
      cards.forEach(card => { card.hidden = tab.dataset.status !== 'all' && card.dataset.status !== tab.dataset.status; });
      one('#orders-empty').hidden = cards.some(card => !card.hidden);
    }));
  }
})();
