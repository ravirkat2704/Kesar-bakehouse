import menu from '../server/menu.json';

const cats = {
  bun: { name: 'Buns', hi: 'बन', color: '#f0a30a', made: 'maida, milk, butter, yeast, sugar', pair: 'Masala chai', fresh: 'Same day', taste: 'Soft, fluffy, lightly sweet' },
  bread: { name: 'Breads', hi: 'ब्रेड', color: '#7d9a52', made: 'wheat or maida, yeast, salt, a little ghee', pair: 'Butter, jam or sabzi', fresh: '2 days', taste: 'Soft crumb, golden crust' },
  stick: { name: 'Sticks', hi: 'स्टिक', color: '#d98b3a', made: 'flour, butter, seeds & spices', pair: 'Chai, soup or dips', fresh: '2 weeks', taste: 'Crisp, snappy, savoury' },
  biscuit: { name: 'Biscuits', hi: 'बिस्कुट', color: '#b8754a', made: 'flour, ghee, sugar, cardamom', pair: 'Dunked in chai', fresh: '3 weeks', taste: 'Crumbly, buttery' },
  cake: { name: 'Cakes', hi: 'केक', color: '#c8325f', made: 'eggless sponge, fresh cream, nuts', pair: 'A birthday candle', fresh: '2 days, chilled', taste: 'Moist, rich, celebratory' },
  pastry: { name: 'Pastries', hi: 'पेस्ट्री', color: '#9b4fa0', made: 'flaky layers, butter, fillings', pair: 'Kulhad chai', fresh: 'Same day', taste: 'Buttery, layered, indulgent' },
  festive: { name: 'Festive', hi: 'त्योहार', color: '#e0651e', made: 'dry fruits, ghee, mawa, kesar', pair: 'Gifting to family', fresh: '1 week', taste: 'Rich and traditional' },
};

export function getMenu(cat = 'all', q = '') {
  const s = String(q).toLowerCase();
  return {
    cats,
    items: menu.filter((m) => (cat === 'all' || m.c === cat) && (!s || (m.name + m.desc).toLowerCase().includes(s))),
  };
}

export function createOrder({ name, phone, mode, address, note, items } = {}) {
  if (!name || !/^[6-9]\d{9}$/.test(phone || '')) {
    return { ok: false, error: 'Enter your name and a valid 10-digit mobile number.' };
  }
  if (!Array.isArray(items) || !items.length) {
    return { ok: false, error: 'Your basket is empty.' };
  }
  if (mode === 'delivery' && !address) {
    return { ok: false, error: 'Add a delivery address.' };
  }

  const lines = items
    .map((i) => ({ m: menu.find((x) => x.id === i.id), n: Math.max(1, Math.min(20, +i.n || 1)) }))
    .filter((l) => l.m);
  const sub = lines.reduce((s, l) => s + l.m.price * l.n, 0);
  const fee = mode === 'delivery' && sub < 500 ? 40 : 0;

  let existing = [];
  try {
    existing = JSON.parse(localStorage.getItem('kb_orders') || '[]');
  } catch {}

  const order = {
    id: 'KB' + String(1001 + existing.length),
    name,
    phone,
    mode,
    address,
    note,
    lines: lines.map((l) => ({ name: l.m.name, n: l.n })),
    subtotal: sub,
    fee,
    total: sub + fee,
    at: new Date().toISOString(),
  };

  try {
    localStorage.setItem('kb_orders', JSON.stringify([...existing, order]));
  } catch {}

  return { ok: true, data: order };
}

export function trackVisit(increment) {
  let count = 1248;
  try {
    const saved = parseInt(localStorage.getItem('kb_visits') || '', 10);
    if (!Number.isNaN(saved)) count = saved;
    if (increment) {
      count += 1;
      localStorage.setItem('kb_visits', String(count));
    }
  } catch {}
  return count;
}
