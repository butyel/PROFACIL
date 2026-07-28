    // ============================================================
    // DATA STORE
    // ============================================================
    const CATEGORIES = [
  'Adestrador de Cães', 'Arquiteto', 'Artesão', 'Assistência Técnica Geral',
  'Auxiliar de Mudança', 'Azulejista', 'Babá', 'Barbeiro',
  'Bombeiro Hidráulico', 'Borracharia', 'Cabeleireiro', 'Calheiro',
  'Caseiro', 'Chaveiro', 'Costureira', 'Cozinheira',
  'Cuidador de Idosos', 'Decorador', 'Dedetizador', 'Desenvolvedor de Sites',
  'Designer Gráfico', 'Designer de Interiores', 'Diarista', 'Dog Walker',
  'Eletricista', 'Encanador', 'Engenheiro Civil', 'Entregador',
  'Faxineiro Pós-Obra', 'Film Maker', 'Fotógrafo', 'Freelancer',
  'Freteiro', 'Funileiro', 'Gesseiro', 'Guincho',
  'Higienizador Automotivo', 'Instalador de Antena', 'Instalador de Drywall', 'Instalador de Energia Solar',
  'Instalador de Insulfilm', 'Instalador de Internet', 'Instalador de Papel de Parede', 'Instalador de Piso Laminado',
  'Instalador de Porcelanato', 'Jardineiro', 'Lava Rápido', 'Limpador de Caixa d\'Água',
  'Limpador de Piscina', 'Limpador de Sofá', 'Manicure', 'Maquiador',
  'Marceneiro', 'Marido de Aluguel', 'Massagista', 'Mecânico Automotivo',
  'Montador de Eventos', 'Montador de Móveis', 'Motorista Particular', 'Mudanças e Carretos',
  'Músico', 'Músico Couvert',
  'Operador de Máquinas', 'Passadeira', 'Pedreiro', 'Personal Trainer',
  'Pintor', 'Piscineiro', 'Polidor Automotivo', 'Porteiro',
  'Professor de Música', 'Professor Particular', 'Programador', 'Segurança Particular', 'Serralheiro',
  'Serviços Gerais', 'Social Media', 'Soldador', 'Sapateiro',
  'Tapeceiro', 'Telhadista', 'Técnico em Alarmes', 'Técnico em Ar-Condicionado',
  'Técnico em Automação Residencial', 'Técnico em Celular', 'Técnico em Cerca Elétrica', 'Técnico em Câmeras de Segurança',
  'Técnico em Eletrodomésticos', 'Técnico em Geladeira', 'Técnico em Impressoras', 'Técnico em Internet/Wi-Fi',
  'Técnico em Máquina de Lavar', 'Técnico em Portão Eletrônico', 'Técnico em Redes', 'Técnico em Refrigeração',
  'Técnico em Som Automotivo', 'Técnico em TI', 'Veterinário', 'Vidraceiro',
  'Zelador'
];
    const CAT_ICONS = {
  'Pedreiro': 'fa-bricks', 'Pintor': 'fa-paint-roller', 'Eletricista': 'fa-bolt', 'Encanador': 'fa-faucet',
  'Marceneiro': 'fa-hammer', 'Jardineiro': 'fa-seedling', 'Diarista': 'fa-broom',
  'Azulejista': 'fa-border-all', 'Gesseiro': 'fa-paint-roller', 'Serralheiro': 'fa-tools', 'Soldador': 'fa-fire',
  'Vidraceiro': 'fa-window-maximize', 'Calheiro': 'fa-hard-hat', 'Telhadista': 'fa-home',
  'Instalador de Drywall': 'fa-hammer', 'Instalador de Papel de Parede': 'fa-paint-roller',
  'Instalador de Piso Laminado': 'fa-border-all', 'Instalador de Porcelanato': 'fa-border-all',
  'Instalador de Energia Solar': 'fa-solar-panel', 'Técnico em Ar-Condicionado': 'fa-snowflake',
  'Técnico em Refrigeração': 'fa-snowflake', 'Técnico em Eletrodomésticos': 'fa-plug',
  'Técnico em Máquina de Lavar': 'fa-tools', 'Técnico em Geladeira': 'fa-snowflake',
  'Técnico em Cerca Elétrica': 'fa-bolt', 'Técnico em Câmeras de Segurança': 'fa-video',
  'Técnico em Alarmes': 'fa-bell', 'Técnico em Portão Eletrônico': 'fa-door-open',
  'Chaveiro': 'fa-key', 'Dedetizador': 'fa-bug', 'Limpador de Caixa d\'Água': 'fa-water',
  'Limpador de Sofá': 'fa-couch', 'Limpador de Piscina': 'fa-swimmer',
  'Piscineiro': 'fa-swimmer', 'Faxineiro Pós-Obra': 'fa-broom', 'Passadeira': 'fa-iron',
  'Cozinheira': 'fa-utensils', 'Cuidador de Idosos': 'fa-hand-holding-heart', 'Babá': 'fa-baby',
  'Dog Walker': 'fa-dog', 'Adestrador de Cães': 'fa-dog', 'Veterinário': 'fa-paw',
  'Mecânico Automotivo': 'fa-car', 'Funileiro': 'fa-car', 'Guincho': 'fa-truck',
  'Borracharia': 'fa-car-side', 'Lava Rápido': 'fa-soap',
  'Motorista Particular': 'fa-car', 'Freteiro': 'fa-truck', 'Mudanças e Carretos': 'fa-truck-moving',
  'Montador de Eventos': 'fa-calendar-check', 'Decorador': 'fa-palette',
  'Designer de Interiores': 'fa-draw-polygon', 'Arquiteto': 'fa-drafting-compass', 'Engenheiro Civil': 'fa-hard-hat',
  'Fotógrafo': 'fa-camera', 'Film Maker': 'fa-film', 'Social Media': 'fa-share-alt', 'Designer Gráfico': 'fa-palette',
  'Desenvolvedor de Sites': 'fa-code', 'Programador': 'fa-laptop-code', 'Técnico em Redes': 'fa-network-wired',
  'Técnico em Celular': 'fa-mobile-screen', 'Técnico em Impressoras': 'fa-print', 'Técnico em Internet/Wi-Fi': 'fa-wifi',
  'Professor Particular': 'fa-chalkboard-teacher', 'Personal Trainer': 'fa-dumbbell', 'Massagista': 'fa-hands',
  'Manicure': 'fa-hand-sparkles', 'Cabeleireiro': 'fa-cut', 'Barbeiro': 'fa-cut', 'Maquiador': 'fa-paint-brush',
  'Costureira': 'fa-tshirt', 'Sapateiro': 'fa-shoe-prints', 'Artesão': 'fa-hands', 'Técnico em TI': 'fa-laptop',
  'Entregador': 'fa-bicycle', 'Segurança Particular': 'fa-shield-alt', 'Bombeiro Hidráulico': 'fa-fire-extinguisher',
  'Operador de Máquinas': 'fa-tractor', 'Caseiro': 'fa-home', 'Zelador': 'fa-broom', 'Porteiro': 'fa-building',
  'Auxiliar de Mudança': 'fa-truck-moving', 'Montador de Móveis': 'fa-couch',
  'Tapeceiro': 'fa-tshirt', 'Polidor Automotivo': 'fa-car', 'Higienizador Automotivo': 'fa-car',
  'Instalador de Insulfilm': 'fa-car-side', 'Instalador de Antena': 'fa-satellite-dish',
  'Técnico em Som Automotivo': 'fa-music', 'Técnico em Automação Residencial': 'fa-home',
  'Instalador de Internet': 'fa-wifi',
  'Assistência Técnica Geral': 'fa-tools', 'Serviços Gerais': 'fa-toolbox', 'Marido de Aluguel': 'fa-wrench',
  'Freelancer': 'fa-user-tie',
  'Músico': 'fa-music', 'Músico Couvert': 'fa-music',
  'Professor de Música': 'fa-chalkboard-teacher'
};
    const CITIES = ['Presidente Epitácio', 'Bataguassu', 'Caiuá', 'Presidente Venceslau', 'Piquerobi', 'Panorama', 'Paulicéia', 'Bernardes', 'Santo Anastácio'];

function getData(k) {
  try {
    const raw = localStorage.getItem(k);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error(`[ProFácil] Dados corrompidos em "${k}", tentando backup...`, e);
    try {
      const backup = localStorage.getItem('__backup_' + k);
      if (backup) {
        const parsed = JSON.parse(backup);
        localStorage.setItem(k, backup);
        console.warn(`[ProFácil] Backup de "${k}" restaurado com sucesso`);
        return parsed;
      }
    } catch (e2) {
      console.error(`[ProFácil] Backup de "${k}" também corrompido`, e2);
    }
    return [];
  }
}
function setData(k, v) {
  try {
    const json = JSON.stringify(v);
    localStorage.setItem('__backup_' + k, json);
    localStorage.setItem(k, json);
    syncToFirestore(k, v);
  } catch (e) {
    console.error(`[ProFácil] Erro ao salvar "${k}":`, e);
    if (e.name === 'QuotaExceededError' || e.code === 22) {
      const size = new Blob([JSON.stringify(v)]).size;
      alert(`O armazenamento local estourou (${(size / 1024 / 1024).toFixed(1)}MB necessários). Remova fotos antigas do portfólio para liberar espaço.`);
    }
  }
}
function getObj(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { console.error(`[ProFácil] Erro ao ler "${k}":`, e); return null; } }
function setObj(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
window.addEventListener('storage', e => {
  if (['professionals', 'clients', 'demands', 'reviews', 'reports', 'notifications'].includes(e.key)) {
    if (currentUser?.type === 'admin') {
      const el = document.getElementById('adminContent');
      if (el && el.innerHTML.trim()) {
        notify('Dados atualizados em outra aba. Recarregue para ver as alterações.', 'info');
      }
    }
  }
});

// ============================================================
// FIREBASE / FIRESTORE SYNC
// ============================================================
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBF9YlUZJumsQigGEW1HIbwY6WBzBBYz1w',
  authDomain: 'pro-facil-2026.firebaseapp.com',
  projectId: 'pro-facil-2026',
  storageBucket: 'pro-facil-2026.firebasestorage.app',
  messagingSenderId: '171320296772',
  appId: '1:171320296772:web:aebdae4014929a355e0311',
  measurementId: 'G-WM9V6L0JKW'
};

let db = null;
let firebaseReady = false;

try {
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
    firebaseReady = true;
    console.log('[ProFácil] Firebase Firestore conectado');
  }
} catch (e) {
  console.warn('[ProFácil] Firebase não disponível, usando apenas localStorage', e);
}

const SYNC_KEYS = ['professionals', 'clients', 'reviews', 'demands', 'reports', 'notifications'];

async function syncFromFirestore() {
  if (!firebaseReady || !db) return false;
  try {
    const globalData = getObj('lastSync');
    if (globalData?.version && globalData.version >= 2) {
      const snapshot = await db.collection('app_data').get();
      if (snapshot.empty) {
        for (const key of SYNC_KEYS) {
          const data = getData(key);
          if (data.length) {
            await db.collection('app_data').doc(key).set({ data });
          }
        }
        console.log('[ProFácil] Dados locais enviados para o Firestore');
      } else {
        let updated = 0;
        for (const doc of snapshot.docs) {
          const key = doc.id;
          if (SYNC_KEYS.includes(key)) {
            const remoteData = doc.data()?.data;
            if (remoteData && Array.isArray(remoteData)) {
              localStorage.setItem(key, JSON.stringify(remoteData));
              localStorage.setItem('__backup_' + key, JSON.stringify(remoteData));
              updated++;
            }
          }
        }
        for (const key of SYNC_KEYS) {
          if (!snapshot.docs.find(d => d.id === key)) {
            const data = getData(key);
            if (data.length) {
              await db.collection('app_data').doc(key).set({ data });
            }
          }
        }
        if (updated > 0) {
          console.log(`[ProFácil] Sincronizados ${updated} conjuntos do Firestore`);
        }
      }
    } else {
      const snapshot = await db.collection('app_data').get();
      if (!snapshot.empty) {
        let updated = 0;
        for (const doc of snapshot.docs) {
          const key = doc.id;
          if (SYNC_KEYS.includes(key)) {
            const remoteData = doc.data()?.data;
            if (remoteData && Array.isArray(remoteData)) {
              localStorage.setItem(key, JSON.stringify(remoteData));
              localStorage.setItem('__backup_' + key, JSON.stringify(remoteData));
              updated++;
            }
          }
        }
        if (updated > 0) {
          console.log(`[ProFácil] Sincronizados ${updated} conjuntos do Firestore`);
        }
      } else {
        for (const key of SYNC_KEYS) {
          const data = getData(key);
          if (data.length) {
            await db.collection('app_data').doc(key).set({ data });
          }
        }
        console.log('[ProFácil] Dados locais enviados para o Firestore');
      }
    }
    setObj('lastSync', { version: 2, at: Date.now() });
    return true;
  } catch (e) {
    console.warn('[ProFácil] Erro na sincronização Firestore:', e);
    return false;
  }
}

async function syncToFirestore(key, data) {
  if (!firebaseReady || !db || !SYNC_KEYS.includes(key)) return;
  try {
    await db.collection('app_data').doc(key).set({ data });
  } catch (e) {
    console.warn(`[ProFácil] Erro ao salvar "${key}" no Firestore:`, e);
  }
}

async function manualSync() {
  const btn = document.getElementById('syncBtn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sincronizando...'; }
  try {
    if (!firebaseReady || !db) {
      notify('Firestore não está conectado. Verifique o Firebase Console.', 'error');
      return;
    }
    for (const key of SYNC_KEYS) {
      const data = getData(key);
      await db.collection('app_data').doc(key).set({ data });
    }
    setObj('lastSync', { version: 2, at: Date.now() });
    notify('Dados sincronizados com a nuvem!', 'success');
  } catch (e) {
    console.error('[ProFácil] Erro na sincronização manual:', e);
    notify('Erro ao sincronizar. Verifique o console.', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sync"></i> Sincronizar agora'; }
  }
}

function getNotifications() { return getData('notifications'); }
function addNotification(userId, msg, type, action) {
  const notifs = getNotifications();
  notifs.unshift({ id: 'n' + Date.now(), userId, msg, type, action: action || null, read: false, date: new Date().toISOString().split('T')[0] });
  setData('notifications', notifs);
}
function getUnreadCount(userId) { return getNotifications().filter(n => n.userId === userId && !n.read).length; }
function markNotifsRead(userId) {
  const notifs = getNotifications();
  notifs.forEach(n => { if (n.userId === userId) n.read = true; });
  setData('notifications', notifs);
}

    function initData() {
      const hasData = !!localStorage.getItem('professionals');
      if (hasData) return;
      const pros = [
        { id: 'p1', type: 'pro', name: 'Carlos Mendes', email: 'carlos@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99765-4321', categories: ['Eletricista', 'Pedreiro'], desc: 'Eletricista com 15 anos de experiência. Instalações residenciais e comerciais. Atendo toda a região.', status: 'approved', level: 'premium', destaque: true, rating: 4.8, ratingCount: 32, createdAt: '2024-01-10', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=carlos@test.com', priceMin: 100, priceMax: 200, jobsDone: 127, experience: '15 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p2', type: 'pro', name: 'Ana Paula Costa', email: 'ana@test.com', pass: '123456', city: 'Bataguassu', phone: '(18) 99765-0000', categories: ['Pintor', 'Gesseiro'], desc: 'Pintora profissional, especializada em pintura decorativa e residencial. Mais de 200 projetos concluídos.', status: 'approved', level: 'verified', destaque: true, rating: 4.6, ratingCount: 18, createdAt: '2024-02-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=ana@test.com', priceMin: 150, priceMax: 350, jobsDone: 89, experience: '12 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p3', type: 'pro', name: 'Roberto Alves', email: 'roberto@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99988-7766', categories: ['Encanador', 'Bombeiro Hidráulico'], desc: 'Encanador com experiência em reparos emergenciais e instalações completas. Orçamento sem compromisso.', status: 'approved', level: 'basic', destaque: false, rating: 4.2, ratingCount: 9, createdAt: '2024-03-15', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=roberto@test.com', priceMin: 80, priceMax: 150, jobsDone: 47, experience: '8 anos', serviceRadius: 'Região toda', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p4', type: 'pro', name: 'Marcos Silva', email: 'marcos@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99777-5555', categories: ['Marceneiro', 'Montador de Móveis'], desc: 'Marceneiro artesanal. Móveis sob medida, restaurações e projetos personalizados.', status: 'pending', level: 'basic', destaque: false, rating: 0, ratingCount: 0, createdAt: '2025-05-19', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=marcos@test.com', priceMin: 120, priceMax: 250, jobsDone: 0, experience: '5 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p5', type: 'pro', name: 'Lúcia Ferreira', email: 'lucia@test.com', pass: '123456', city: 'Panorama', phone: '(18) 99888-3333', categories: ['Diarista', 'Faxineiro Pós-Obra'], desc: 'Diarista com referências. Limpeza residencial e comercial, organização e higienização.', status: 'approved', level: 'verified', destaque: true, rating: 5.0, ratingCount: 41, createdAt: '2024-01-28', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=lucia@test.com', priceMin: 100, priceMax: 180, jobsDone: 215, experience: '10 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p6', type: 'pro', name: 'José Oliveira', email: 'jose@test.com', pass: '123456', city: 'Presidente Venceslau', phone: '(18) 99666-1111', categories: ['Azulejista', 'Instalador de Porcelanato'], desc: 'Azulejista com 20 anos de experiência. Especialista em porcelanato e pisos de alto padrão.', status: 'approved', level: 'premium', destaque: true, rating: 4.9, ratingCount: 27, createdAt: '2024-03-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=jose@test.com', priceMin: 130, priceMax: 280, jobsDone: 198, experience: '20 anos', serviceRadius: '100 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p7', type: 'pro', name: 'Cristina Santos', email: 'cristina@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99777-8888', categories: ['Cozinheira', 'Passadeira'], desc: 'Cozinheira profissional especializada em eventos e refeições diárias. Cardápio personalizado.', status: 'approved', level: 'verified', destaque: false, rating: 4.7, ratingCount: 15, createdAt: '2024-05-10', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=cristina@test.com', priceMin: 120, priceMax: 250, jobsDone: 156, experience: '8 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p8', type: 'pro', name: 'André Lima', email: 'andre@test.com', pass: '123456', city: 'Bataguassu', phone: '(18) 99555-4444', categories: ['Técnico em Ar-Condicionado', 'Técnico em Refrigeração'], desc: 'Técnico em climatização. Instalação, manutenção e limpeza de ar-condicionado. 10 anos de experiência.', status: 'approved', level: 'basic', destaque: false, rating: 4.3, ratingCount: 12, createdAt: '2024-06-15', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=andre@test.com', priceMin: 90, priceMax: 180, jobsDone: 67, experience: '10 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p9', type: 'pro', name: 'Márcio Pereira', email: 'marcio@test.com', pass: '123456', city: 'Caiuá', phone: '(18) 99333-2222', categories: ['Serralheiro', 'Soldador'], desc: 'Serralheiro e soldador. Portões, grades, estruturas metálicas e reparos em geral.', status: 'approved', level: 'basic', destaque: false, rating: 4.1, ratingCount: 8, createdAt: '2024-07-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=marcio@test.com', priceMin: 80, priceMax: 200, jobsDone: 34, experience: '6 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p10', type: 'pro', name: 'Fernanda Rocha', email: 'fernanda@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99111-2233', categories: ['Manicure', 'Cabeleireiro', 'Maquiador'], desc: 'Profissional de beleza com 8 anos de experiência. Atendo em domicílio ou no meu salão.', status: 'approved', level: 'verified', destaque: true, rating: 4.9, ratingCount: 35, createdAt: '2024-02-20', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=fernanda@test.com', priceMin: 60, priceMax: 120, jobsDone: 312, experience: '8 anos', serviceRadius: '20 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p11', type: 'pro', name: 'Ricardo Souza', email: 'ricardo@test.com', pass: '123456', city: 'Santo Anastácio', phone: '(18) 99789-0123', categories: ['Mecânico Automotivo', 'Funileiro'], desc: 'Mecânico geral e funileiro. Diagnóstico, reparos e pintura automotiva. 15 anos de estrada.', status: 'approved', level: 'premium', destaque: false, rating: 4.5, ratingCount: 22, createdAt: '2024-04-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=ricardo@test.com', priceMin: 100, priceMax: 250, jobsDone: 89, experience: '15 anos', serviceRadius: '100 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p12', type: 'pro', name: 'Patrícia Nunes', email: 'patricia@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99654-3210', categories: ['Personal Trainer', 'Massagista'], desc: 'Personal trainer e massagista. Atendimento domiciliar para todas as idades.', status: 'approved', level: 'verified', destaque: false, rating: 4.6, ratingCount: 14, createdAt: '2024-08-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=patricia@test.com', priceMin: 70, priceMax: 150, jobsDone: 45, experience: '6 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p13', type: 'pro', name: 'Edson Martins', email: 'edson@test.com', pass: '123456', city: 'Presidente Venceslau', phone: '(18) 99444-5678', categories: ['Chaveiro', 'Instalador de Antena'], desc: 'Chaveiro 24h. Abertura de portas, troca de segredos, instalação de antenas e câmeras.', status: 'approved', level: 'basic', destaque: false, rating: 4.0, ratingCount: 7, createdAt: '2024-09-10', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=edson@test.com', priceMin: 60, priceMax: 150, jobsDone: 23, experience: '12 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p14', type: 'pro', name: 'Juliana Castro', email: 'juliana@test.com', pass: '123456', city: 'Panorama', phone: '(18) 99777-1111', categories: ['Fotógrafo', 'Film Maker'], desc: 'Fotógrafa e cinegrafista. Ensaios, eventos, casamentos e material publicitário.', status: 'approved', level: 'verified', destaque: true, rating: 4.7, ratingCount: 19, createdAt: '2024-03-20', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=juliana@test.com', priceMin: 200, priceMax: 500, jobsDone: 78, experience: '9 anos', serviceRadius: '100 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p15', type: 'pro', name: 'Gustavo Barbosa', email: 'gustavo@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99888-9999', categories: ['Desenvolvedor de Sites', 'Programador', 'Técnico em TI'], desc: 'Desenvolvedor full-stack. Criação de sites, sistemas e suporte técnico para empresas.', status: 'approved', level: 'premium', destaque: false, rating: 4.8, ratingCount: 11, createdAt: '2024-05-05', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=gustavo@test.com', priceMin: 150, priceMax: 300, jobsDone: 56, experience: '11 anos', serviceRadius: 'Remoto', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p16', type: 'pro', name: 'Sandra Dias', email: 'sandra@test.com', pass: '123456', city: 'Paulicéia', phone: '(18) 99321-4321', categories: ['Cuidador de Idosos', 'Babá'], desc: 'Cuidadora de idosos e babá com referências. 12 anos de experiência. Disponibilidade de horários.', status: 'approved', level: 'verified', destaque: false, rating: 4.9, ratingCount: 28, createdAt: '2024-06-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=sandra@test.com', priceMin: 80, priceMax: 160, jobsDone: 34, experience: '12 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p17', type: 'pro', name: 'Luis Fernando', email: 'luis@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99666-7777', categories: ['Instalador de Energia Solar'], desc: 'Especialista em energia solar. Projetos residenciais e comerciais. Economia garantida.', status: 'approved', level: 'premium', destaque: true, rating: 4.9, ratingCount: 16, createdAt: '2024-07-10', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=luis@test.com', priceMin: 200, priceMax: 500, jobsDone: 112, experience: '7 anos', serviceRadius: '100 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p18', type: 'pro', name: 'Débora Almeida', email: 'debora@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99555-8888', categories: ['Designer de Interiores', 'Decorador'], desc: 'Designer de interiores. Projetos residenciais e comerciais com estilo e funcionalidade.', status: 'approved', level: 'verified', destaque: false, rating: 4.5, ratingCount: 13, createdAt: '2024-08-15', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=debora@test.com', priceMin: 150, priceMax: 400, jobsDone: 43, experience: '9 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p19', type: 'pro', name: 'Wilson Cruz', email: 'wilson@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99444-3322', categories: ['Técnico em Câmeras de Segurança', 'Técnico em Alarmes', 'Técnico em Cerca Elétrica'], desc: 'Técnico em segurança eletrônica. Instalação e manutenção de câmeras, alarmes e cercas elétricas.', status: 'approved', level: 'basic', destaque: false, rating: 4.3, ratingCount: 10, createdAt: '2024-09-01', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=wilson@test.com', priceMin: 80, priceMax: 180, jobsDone: 67, experience: '14 anos', serviceRadius: '50 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p20', type: 'pro', name: 'Renata Martins', email: 'renata@test.com', pass: '123456', city: 'Bataguassu', phone: '(18) 99711-2233', categories: ['Costureira', 'Tapeceiro'], desc: 'Costureira e tapeceira. Consertos, ajustes e reforma de roupas e estofados.', status: 'approved', level: 'basic', destaque: false, rating: 4.4, ratingCount: 7, createdAt: '2024-04-10', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=renata@test.com', priceMin: 50, priceMax: 120, jobsDone: 89, experience: '7 anos', serviceRadius: '30 km', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p21', type: 'pro', name: 'Pedro Augusto', email: 'pedro@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99333-4455', categories: ['Engenheiro Civil', 'Arquiteto'], desc: 'Engenheiro civil e arquiteto. Projetos, reformas, laudos técnicos e acompanhamento de obras.', status: 'approved', level: 'premium', destaque: true, rating: 4.7, ratingCount: 24, createdAt: '2024-01-15', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=pedro@test.com', priceMin: 250, priceMax: 600, jobsDone: 134, experience: '18 anos', serviceRadius: 'Região toda', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
        { id: 'p22', type: 'pro', name: 'Cláudia Oliveira', email: 'claudia@test.com', pass: '123456', city: 'Presidente Epitácio', phone: '(18) 99222-3344', categories: ['Designer Gráfico', 'Social Media'], desc: 'Designer gráfico e social media. Criação de artes, identidade visual e gestão de redes sociais.', status: 'approved', level: 'verified', destaque: false, rating: 4.6, ratingCount: 18, createdAt: '2024-06-20', portfolio: [], reports: [], photo: 'https://i.pravatar.cc/150?u=claudia@test.com', priceMin: 100, priceMax: 250, jobsDone: 78, experience: '6 anos', serviceRadius: 'Remoto', serviceHours: 'Seg a Sex 8h-18h, Sáb 8h-12h' },
      ];
      const clients = [
        { id: 'c1', type: 'client', name: 'João Souza', email: 'joao@test.com', pass: '123456', phone: '(18) 91111-1111', city: 'Presidente Epitácio', createdAt: '2024-02-10' },
        { id: 'c2', type: 'client', name: 'Maria Lima', email: 'maria@test.com', pass: '123456', phone: '(18) 92222-2222', city: 'Presidente Epitácio', createdAt: '2024-03-05' },
        { id: 'c3', type: 'client', name: 'Antônio Carlos', email: 'antonio@test.com', pass: '123456', phone: '(18) 93333-3333', city: 'Presidente Venceslau', createdAt: '2024-04-10' },
        { id: 'c4', type: 'client', name: 'Fernanda Oliveira', email: 'fernanda@test.com', pass: '123456', phone: '(18) 94444-4444', city: 'Bataguassu', createdAt: '2024-05-01' },
        { id: 'c5', type: 'client', name: 'Rafael Costa', email: 'rafael@test.com', pass: '123456', phone: '(18) 95555-5555', city: 'Presidente Epitácio', createdAt: '2024-06-15' },
      ];
      const reviews = [
        { id: 'r1', proId: 'p1', clientId: 'c1', clientName: 'João Souza', rating: 5, comment: 'Excelente profissional! Resolveu rapidamente com qualidade.', date: '2024-03-10' },
        { id: 'r2', proId: 'p1', clientId: 'c2', clientName: 'Maria Lima', rating: 4, comment: 'Ótimo serviço, veio na hora marcada.', date: '2024-03-20' },
        { id: 'r3', proId: 'p2', clientId: 'c1', clientName: 'João Souza', rating: 5, comment: 'Pintura impecável, muito cuidadosa com a limpeza.', date: '2024-04-01' },
        { id: 'r4', proId: 'p5', clientId: 'c2', clientName: 'Maria Lima', rating: 5, comment: 'Perfeita! A casa ficou impecável.', date: '2024-04-10' },
        { id: 'r5', proId: 'p6', clientId: 'c3', clientName: 'Antônio Carlos', rating: 5, comment: 'Melhor azulejista da região. Trabalho impecável, recomendo.', date: '2024-06-01' },
        { id: 'r6', proId: 'p10', clientId: 'c4', clientName: 'Fernanda Oliveira', rating: 5, comment: 'A Fernanda é incrível! Fez minha maquiagem de casamento, ficou perfeita.', date: '2024-07-10' },
        { id: 'r7', proId: 'p14', clientId: 'c5', clientName: 'Rafael Costa', rating: 4, comment: 'Fotógrafa muito talentosa. As fotos do evento ficaram lindas.', date: '2024-08-05' },
        { id: 'r8', proId: 'p17', clientId: 'c1', clientName: 'João Souza', rating: 5, comment: 'Instalação solar impecável. Economia na conta de luz já no primeiro mês.', date: '2024-09-01' },
        { id: 'r9', proId: 'p21', clientId: 'c3', clientName: 'Antônio Carlos', rating: 5, comment: 'Engenheiro competente e preço justo. Projeto aprovado sem problemas.', date: '2024-05-15' },
        { id: 'r10', proId: 'p8', clientId: 'c2', clientName: 'Maria Lima', rating: 4, comment: 'Instalou o ar-condicionado rapidinho. Preço bom e serviço de qualidade.', date: '2024-08-20' },
        { id: 'r11', proId: 'p11', clientId: 'c5', clientName: 'Rafael Costa', rating: 4, comment: 'Consertou meu carro em tempo recorde. Justo e honesto.', date: '2024-07-22' },
        { id: 'r12', proId: 'p15', clientId: 'c4', clientName: 'Fernanda Oliveira', rating: 5, comment: 'Criou o site da minha empresa. Ficou lindo e funcional. Super recomendo!', date: '2024-09-10' },
      ];
      const demands = [
        { id: 'd1', clientId: 'c1', clientName: 'João Souza', title: 'Instalação de tomadas', category: 'Eletricista', desc: 'Preciso instalar 5 tomadas novas na sala e quartos.', city: 'Presidente Epitácio', status: 'open', createdAt: '2024-04-15' },
        { id: 'd2', clientId: 'c2', clientName: 'Maria Lima', title: 'Pintura completa da casa', category: 'Pintor', desc: 'Preciso pintar 3 quartos, sala e cozinha.', city: 'Presidente Epitácio', status: 'open', createdAt: '2024-04-18' },
        { id: 'd3', clientId: 'c3', clientName: 'Antônio Carlos', title: 'Conserto de torneira', category: 'Encanador', desc: 'Torneira da cozinha está vazando. Precisa de reparo urgente.', city: 'Presidente Venceslau', status: 'open', createdAt: '2025-05-10' },
        { id: 'd4', clientId: 'c4', clientName: 'Fernanda Oliveira', title: 'Montagem de móveis planejados', category: 'Montador de Móveis', desc: 'Comprei móveis novos e preciso de ajuda para montar. São 3 armários e 1 estante.', city: 'Bataguassu', status: 'open', createdAt: '2025-05-15' },
        { id: 'd5', clientId: 'c5', clientName: 'Rafael Costa', title: 'Limpeza de caixa d\'água', category: 'Limpador de Caixa d\'Água', desc: 'Caixa d\'água de 1000L precisa de limpeza e higienização.', city: 'Presidente Epitácio', status: 'open', createdAt: '2025-05-18' },
      ];
      setData('professionals', pros);
      setData('clients', clients);
      setData('reviews', reviews);
      setData('demands', demands);
      setData('reports', []);
    }

    // ============================================================
    // STATE
    // ============================================================
    let currentUser = null;
let filterState = { cat: '', city: '', stars: 0, level: '', sort: 'rating' };
let regType = 'client';
let currentProId = null;
let currentPage = 1;
const PER_PAGE = 12;

function debounce(fn, ms) {
  let t;
  return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), ms); };
}

    // ============================================================
    // INIT
    // ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initData();
  buildCityDropdowns();
  buildHomeCategories();
  buildFeatured();
  buildFilterCats();
  buildRegisterCats();
  checkSession();
  setupPhoneMasks();
  syncFromFirestore().then(synced => {
    if (synced && currentUser?.type === 'admin') {
      const el = document.getElementById('adminContent');
      if (el && el.innerHTML.trim()) {
        notify('Dados sincronizados da nuvem!', 'success');
      }
    }
  });
});

function checkSession() {
  const u = getObj('currentUser');
  if (u) { currentUser = u; updateNav(); updateNotifBadge(); }
}

function updateNav() {
  const loginBtn = document.getElementById('navLoginBtn');
  const regBtn = document.getElementById('navRegisterBtn');
  const dashBtn = document.getElementById('navDashBtn');
  const logoutBtn = document.getElementById('navLogout');
  if (currentUser) {
    loginBtn.style.display = 'none';
    regBtn.style.display = 'none';
    dashBtn.style.display = 'flex';
    logoutBtn.style.display = 'flex';
  } else {
    loginBtn.style.display = 'flex';
    regBtn.style.display = 'flex';
    dashBtn.style.display = 'none';
    logoutBtn.style.display = 'none';
  }
}

function buildCityDropdowns() {
  const selectors = ['homeCity', 'filterCity', 'regCity'];
  selectors.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    CITIES.forEach(c => {
      const o = document.createElement('option');
      o.value = c;
      o.textContent = c;
      sel.appendChild(o);
    });
  });
}

function phoneMask(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  input.value = v;
}

function setupPhoneMasks() {
  document.addEventListener('input', e => {
    if (e.target.id === 'regPhone' || e.target.id === 'pPhone') phoneMask(e.target);
  });
}

    // ============================================================
    // NAVIGATION
    // ============================================================
    function showPage(id) {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      window.scrollTo(0, 0);
      if (id === 'search-page') applyFilters();
    }

    function goHome() { showPage('home-page'); buildFeatured(); }

    function goToDashboard() {
      if (!currentUser) { showPage('login-page'); return; }
      if (currentUser.type === 'admin') { showPage('admin-dashboard'); adminTab('dashboard'); return; }
      if (currentUser.type === 'client') { showPage('client-dashboard'); clientTab('search'); return; }
      if (currentUser.type === 'pro') { showPage('pro-dashboard'); proTab('profile'); return; }
    }

    function toggleSidebar() {
      ['clientSidebar', 'proSidebar', 'adminSidebar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('open');
      });
      const anyOpen = ['clientSidebar', 'proSidebar', 'adminSidebar'].some(id => {
        const el = document.getElementById(id);
        return el && el.classList.contains('open');
      });
      const backdrop = document.getElementById('sidebarBackdrop');
      if (backdrop) backdrop.classList.toggle('visible', anyOpen);
    }

    function closeSidebar() {
      ['clientSidebar', 'proSidebar', 'adminSidebar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('open');
      });
      const backdrop = document.getElementById('sidebarBackdrop');
      if (backdrop) backdrop.classList.remove('visible');
    }

    // ============================================================
    // HOME
    // ============================================================
    function buildHomeCategories() {
      const el = document.getElementById('homeCategories');
      el.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" onclick="searchByCategory('${c}')">
      <i class="fas ${CAT_ICONS[c]}"></i>
      <span>${c}</span>
    </div>
  `).join('');
    }

    function buildFeatured() {
      const pros = getData('professionals').filter(p => p.status === 'approved').sort(() => Math.random() - 0.5).slice(0, 8);
      document.getElementById('featuredProfs').innerHTML = pros.map(p => profCard(p)).join('');
      if (pros.length === 0) {
        document.getElementById('featuredProfs').innerHTML = '<div class="empty" style="grid-column:1/-1"><i class="fas fa-hard-hat"></i><h3>Nenhum profissional cadastrado ainda</h3><p>Seja o primeiro a se cadastrar!</p></div>';
      }
    }

function searchByCategory(cat) {
  filterState.cat = cat;
  document.getElementById('filterCat').value = cat;
  currentPage = 1;
  showPage('search-page');
  applyFilters();
}

const debouncedApplyFilters = debounce(() => { currentPage = 1; applyFilters(); }, 250);

function doSearch() {
  const q = document.getElementById('homeSearch').value;
  const city = document.getElementById('homeCity').value;
  filterState.city = city;
  if (city) document.getElementById('filterCity').value = city;
  if (q) {
    const matched = CATEGORIES.find(c => c.toLowerCase().includes(q.toLowerCase()));
    if (matched) { filterState.cat = matched; document.getElementById('filterCat').value = matched; }
  }
  currentPage = 1;
  showPage('search-page');
  applyFilters();
}

const debouncedHomeSearch = debounce(() => doSearch(), 300);

    // ============================================================
    // SEARCH & FILTERS
    // ============================================================
    function buildFilterCats() {
      const sel = document.getElementById('filterCat');
      CATEGORIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; sel.appendChild(o); });
    }

function setStarFilter(n) {
  filterState.stars = filterState.stars === n ? 0 : n;
  document.querySelectorAll('#starFilter button').forEach((b, i) => b.classList.toggle('active', i < filterState.stars));
  currentPage = 1;
  applyFilters();
}

function toggleFilters() {
  document.getElementById('filterBox').classList.toggle('filter-open');
}

function clearFilters() {
  filterState = { cat: '', city: '', stars: 0, level: '', sort: 'rating' };
  document.getElementById('filterCat').value = '';
  document.getElementById('filterCity').value = '';
  document.getElementById('filterLevel').value = '';
  document.getElementById('sortSelect').value = 'rating';
  document.querySelectorAll('#starFilter button').forEach(b => b.classList.remove('active'));
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  filterState.cat = document.getElementById('filterCat').value;
  filterState.city = document.getElementById('filterCity').value;
  filterState.level = document.getElementById('filterLevel').value;
  filterState.sort = document.getElementById('sortSelect').value;
  let pros = getData('professionals').filter(p => p.status === 'approved');
  if (filterState.cat) pros = pros.filter(p => p.categories.includes(filterState.cat));
  if (filterState.city) pros = pros.filter(p => p.city === filterState.city);
  if (filterState.stars) pros = pros.filter(p => p.rating >= filterState.stars);
  if (filterState.level) pros = pros.filter(p => p.level === filterState.level);
  if (filterState.sort === 'rating') pros.sort((a, b) => b.rating - a.rating);
  else if (filterState.sort === 'recent') pros.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  else if (filterState.sort === 'destaque') pros.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
  else if (filterState.sort === 'price') pros.sort((a, b) => (a.priceMin || 999) - (b.priceMin || 999));
  document.getElementById('resultCount').textContent = `${pros.length} profissional${pros.length !== 1 ? 'is' : ''} encontrado${pros.length !== 1 ? 's' : ''}`;
  const totalPages = Math.ceil(pros.length / PER_PAGE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * PER_PAGE;
  const pagePros = pros.slice(start, start + PER_PAGE);
  document.getElementById('searchResults').innerHTML = pagePros.length ? pagePros.map(p => profCard(p)).join('') : `<div class="empty" style="grid-column:1/-1"><i class="fas fa-search"></i><h3 style="font-size:20px">Nenhum profissional encontrado</h3><p style="font-size:15px;max-width:400px;margin:0 auto">Tente ajustar os filtros ou buscar por outra categoria. Temos profissionais em diversas áreas esperando por você!</p><button class="btn btn-primary" style="margin:20px auto 0" onclick="clearFilters()"><i class="fas fa-sliders-h"></i> Limpar filtros</button></div>`;
  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const container = document.getElementById('paginationContainer');
  if (!container) return;
  if (totalPages <= 1) { container.classList.add('hidden'); return; }
  container.classList.remove('hidden');
  let html = `<button class="page-btn" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (totalPages > 7 && i > 2 && i < totalPages - 1 && Math.abs(i - currentPage) > 1) {
      if (i === 3 || i === totalPages - 2) html += `<span style="color:var(--muted);padding:0 4px">...</span>`;
      continue;
    }
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
  html += `<button class="page-btn" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
  container.innerHTML = html;
}

function goToPage(n) {
  currentPage = n;
  applyFilters();
  document.getElementById('searchResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

    // ============================================================
    // PROF CARD
    // ============================================================
    function profCard(p) {
      const stars = renderStars(p.rating);
      const badge = levelBadge(p.level);
      const initials = p.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      return `
    <div class="prof-card" onclick="viewProfile('${p.id}')">
      ${p.destaque ? '<div style="position:absolute;top:12px;right:12px"><span class="badge badge-destaque"><i class="fas fa-star"></i> Destaque</span></div>' : ''}
      <div class="prof-card-top">
        <div class="prof-avatar">${p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy">` : initials}</div>
        <div>
          <div class="prof-name">${p.name}</div>
          <div class="prof-cat">${p.categories.join(', ')}</div>
          <div style="margin-top:4px">${badge}${p.confiavel ? '<span class="badge badge-confiavel" title="Profissional confiável com base em avaliações"><i class="fas fa-shield-alt"></i> Confiável</span>' : ''}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
        ${stars} <span style="font-size:13px;font-weight:600">${p.rating > 0 ? p.rating.toFixed(1) : 'Sem avaliações'}</span>
        <span style="color:var(--muted);font-size:12px">(${p.ratingCount})</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin:8px 0">
        <span><i class="fas fa-briefcase"></i> ${p.jobsDone || 0} serviços</span>
        <span><i class="fas fa-tag"></i> R$ ${p.priceMin || '—'} - R$ ${p.priceMax || '—'}</span>
      </div>
      <div class="prof-footer">
        <span class="prof-city"><i class="fas fa-map-marker-alt" style="color:var(--pri-500)"></i> ${p.city}</span>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();viewProfile('${p.id}')">Ver perfil</button>
      </div>
    </div>
  `;
    }

    function levelBadge(level) {
      if (level === 'premium') return '<span class="badge badge-premium"><i class="fas fa-crown"></i> Premium</span>';
      if (level === 'verified') return '<span class="badge badge-verified"><i class="fas fa-check-circle"></i> Verificado</span>';
      return '<span class="badge badge-basic">Básico</span>';
    }

    function renderStars(rating, size = '') {
      let html = '<span class="stars">';
      for (let i = 1; i <= 5; i++) {
        if (rating >= i) html += '<i class="fas fa-star"></i>';
        else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
        else html += '<i class="far fa-star"></i>';
      }
      return html + '</span>';
    }

    // ============================================================
    // PROFILE VIEW
    // ============================================================
    function viewProfile(id) {
      currentProId = id;
      const pros = getData('professionals');
      const p = pros.find(x => x.id === id);
      if (!p || p.status !== 'approved') { notify('Perfil não disponível', 'error'); return; }
      const reviews = getData('reviews').filter(r => r.proId === id);
      const initials = p.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      const badge = levelBadge(p.level);

      document.getElementById('profileHeroContent').innerHTML = `
    <div class="profile-big-avatar">${p.photo ? `<img src="${p.photo}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : initials}</div>
    <div class="profile-info">
      <h1>${p.name}</h1>
      <div class="profile-badges">
        ${badge}
        ${p.destaque ? '<span class="badge badge-destaque"><i class="fas fa-star"></i> Destaque</span>' : ''}
        ${p.confiavel ? '<span class="badge badge-confiavel"><i class="fas fa-shield-alt"></i> Confiável</span>' : ''}
      </div>
      <div class="profile-meta">
        <span><i class="fas fa-briefcase" style="color:var(--pri-500)"></i> ${p.categories.join(', ')}</span>
        <span><i class="fas fa-map-marker-alt" style="color:var(--pri-500)"></i> ${p.city}</span>
        <span>${renderStars(p.rating)} ${p.rating > 0 ? p.rating.toFixed(1) : 'Sem avaliações'} (${p.ratingCount} avaliações)</span>
        <span><i class="fas fa-clock" style="color:var(--pri-500)"></i> ${p.experience || '—'} de experiência</span>
        <span><i class="fas fa-road" style="color:var(--pri-500)"></i> Raio: ${p.serviceRadius || '—'}</span>
      </div>
    </div>
  `;

      const ratingDist = [5, 4, 3, 2, 1].map(n => {
        const count = reviews.filter(r => r.rating === n).length;
        const pct = reviews.length ? Math.round(count / reviews.length * 100) : 0;
        return `<div class="rating-bar"><span>${n}</span><div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div><span>${count}</span></div>`;
      }).join('');

      const reviewsHtml = reviews.length ? reviews.map(r => `
    <div class="review-item">
      <div class="review-author">${r.clientName}</div>
      <div class="review-date">${renderStars(r.rating)} ${new Date(r.date).toLocaleDateString('pt-BR')}</div>
      <div class="review-text">${r.comment}</div>
    </div>
  `).join('') : '<div class="empty"><i class="fas fa-star"></i><h3>Sem avaliações ainda</h3></div>';

      const canReview = currentUser && currentUser.type === 'client';
      const canContact = currentUser;

      document.getElementById('profileBodyContent').innerHTML = `
    <div class="profile-main">
      <div class="card-box">
        <h3><i class="fas fa-user" style="color:var(--pri-500);margin-right:8px"></i>Sobre</h3>
        <p style="color:var(--muted);line-height:1.8">${p.desc || 'Nenhuma descrição adicionada.'}</p>
      </div>
      <div class="card-box">
        <h3><i class="fas fa-check-circle" style="color:var(--pri-500);margin-right:8px"></i>Serviços oferecidos</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${p.categories.map(c => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0"><i class="fas fa-check" style="color:var(--green);font-size:12px"></i><span style="font-size:14px">${c}</span></div>`).join('')}
        </div>
      </div>
      ${p.portfolio && p.portfolio.length ? `<div class="card-box"><h3><i class="fas fa-images" style="color:var(--pri-500);margin-right:8px"></i>Portfólio</h3><div class="gallery">${p.portfolio.map(img => `<img src="${img}" alt="Foto do portfólio">`).join('')}</div></div>` : ''}
      <div class="card-box">
        <h3><i class="fas fa-star" style="color:var(--gold);margin-right:8px"></i>Avaliações</h3>
        ${reviews.length ? `<div style="margin-bottom:20px">${ratingDist}</div>` : ''}
        ${canReview ? `<button class="btn btn-primary btn-sm" style="margin-bottom:16px" onclick="openReviewModal('${p.id}','${p.name}')"><i class="fas fa-pen"></i> Deixar avaliação</button>` : (!currentUser ? `<p style="color:var(--muted);font-size:13px;margin-bottom:16px"><a onclick="showPage('login-page')" style="color:var(--pri-500);cursor:pointer">Entre</a> para avaliar este profissional.</p>` : '')}
        ${reviewsHtml}
      </div>
    </div>
    <div class="profile-sidebar">
      <div class="contact-card card-box">
        <h3>Contato</h3>
        <p class="cta">Entre em contato direto com o profissional</p>
        ${canContact ? `
          <a href="https://wa.me/55${p.phone.replace(/\D/g, '')}" target="_blank" class="btn btn-success" style="width:100%;justify-content:center;margin-bottom:10px"><i class="fab fa-whatsapp"></i> WhatsApp</a>
          <div style="background:var(--surface2);border-radius:8px;padding:12px;font-size:13px;color:var(--muted);margin-bottom:10px">
            <div style="margin-bottom:6px"><i class="fas fa-clock"></i> ${p.serviceHours || 'Consulte horários'}</div>
            <div><i class="fas fa-road"></i> Raio de atendimento: ${p.serviceRadius || '—'}</div>
          </div>
          <button class="btn btn-primary" style="width:100%;justify-content:center;margin-bottom:10px" onclick="openBudgetRequest('${p.id}')"><i class="fas fa-envelope"></i> Solicitar Orçamento</button>
          <div style="background:var(--surface2);border-radius:8px;padding:12px;font-size:13px;color:var(--muted)">${p.phone}</div>
        ` : `<button class="btn btn-primary" style="width:100%;justify-content:center" onclick="showPage('login-page')"><i class="fas fa-lock"></i> Entre para ver contato</button>`}
        <button class="btn btn-ghost btn-sm" style="width:100%;margin-top:10px;color:var(--red);border-color:var(--red)" onclick="reportProfile('${p.id}')"><i class="fas fa-flag"></i> Denunciar</button>
      </div>
    </div>
  `;
      showPage('profile-page');
    }

    function openReviewModal(proId, proName) {
      let selectedRating = 0;
      openModal(`
    <h3>Avaliar ${proName}</h3>
    <div class="form-group">
      <label>Sua nota</label>
      <div class="star-input" id="starInput">
        ${[1, 2, 3, 4, 5].map(n => `<i class="far fa-star" data-n="${n}" onclick="setReviewStar(${n})"></i>`).join('')}
      </div>
    </div>
    <div class="form-group">
      <label>Comentário</label>
      <textarea id="reviewComment" placeholder="Descreva sua experiência com este profissional..."></textarea>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="submitReview('${proId}')">Enviar avaliação</button>
    </div>
  `);
      window._reviewRating = 0;
    }

    function setReviewStar(n) {
      window._reviewRating = n;
      document.querySelectorAll('#starInput i').forEach((el, i) => {
        el.className = i < n ? 'fas fa-star' : 'far fa-star';
        el.style.color = i < n ? 'var(--gold)' : '';
      });
    }

    function submitReview(proId) {
      const rating = window._reviewRating;
      const comment = document.getElementById('reviewComment').value.trim();
      if (!rating) { notify('Selecione uma nota', 'error'); return; }
      if (!comment) { notify('Escreva um comentário', 'error'); return; }
      const reviews = getData('reviews');
      const already = reviews.find(r => r.proId === proId && r.clientId === currentUser.id);
      if (already) { notify('Você já avaliou este profissional', 'error'); closeModal(); return; }
      const rev = { id: 'r' + Date.now(), proId, clientId: currentUser.id, clientName: currentUser.name, rating, comment, date: new Date().toISOString().split('T')[0] };
      reviews.push(rev);
      setData('reviews', reviews);
      // update pro rating
      const pros = getData('professionals');
      const proIdx = pros.findIndex(p => p.id === proId);
      if (proIdx >= 0) {
        const proRevs = reviews.filter(r => r.proId === proId);
        pros[proIdx].rating = proRevs.reduce((s, r) => s + r.rating, 0) / proRevs.length;
        pros[proIdx].ratingCount = proRevs.length;
        setData('professionals', pros);
      }
      updateConfianteBadge(proId);
      closeModal();
      notify('Avaliação enviada!', 'success');
      viewProfile(proId);
    }

    function reportProfile(proId) {
      if (!currentUser) { showPage('login-page'); return; }
      openModal(`
    <h3>Denunciar perfil</h3>
    <div class="form-group">
      <label>Motivo</label>
      <textarea id="reportReason" placeholder="Descreva o motivo da denúncia..."></textarea>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" onclick="submitReport('${proId}')">Enviar denúncia</button>
    </div>
  `);
    }

    function submitReport(proId) {
      const reason = document.getElementById('reportReason').value.trim();
      if (!reason) { notify('Descreva o motivo', 'error'); return; }
      const reports = getData('reports');
      reports.push({ id: 'rp' + Date.now(), proId, reportedBy: currentUser.id, reason, date: new Date().toISOString().split('T')[0] });
      setData('reports', reports);
      closeModal();
      notify('Denúncia enviada para análise', 'success');
    }

    // ============================================================
    // AUTH
    // ============================================================
    function selectType(t) {
      regType = t;
      document.getElementById('typeClient').classList.toggle('active', t === 'client');
      document.getElementById('typePro').classList.toggle('active', t === 'pro');
      document.getElementById('proFields').classList.toggle('hidden', t === 'client');
    }

    function buildRegisterCats() {
      document.getElementById('regCats').innerHTML = CATEGORIES.map(c => `
    <label class="checkbox-item">
      <input type="checkbox" value="${c}" name="regCat"> <span>${c}</span>
    </label>
  `).join('');
    }

function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  const input = el.previousElementSibling;
  if (input) input.classList.add('input-error');
}

function clearFieldErrors() {
  document.querySelectorAll('.form-error').forEach(el => { el.textContent = ''; el.classList.add('hidden'); });
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
}

function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const textEl = btn.querySelector('.btn-text');
  const loaderEl = btn.querySelector('.btn-loader');
  if (textEl) textEl.classList.toggle('hidden', loading);
  if (loaderEl) loaderEl.classList.toggle('hidden', !loading);
  btn.disabled = loading;
}

function openRecoverPass() {
  openModal(`
    <h3>Recuperar senha</h3>
    <p style="color:var(--muted);margin-bottom:var(--space-4)">Digite seu e-mail cadastrado. Enviaremos sua senha.</p>
    <div class="form-group">
      <label for="recoverEmail">E-mail</label>
      <input type="email" id="recoverEmail" placeholder="seu@email.com" style="width:100%">
      <span class="form-error hidden" id="recoverEmailError"></span>
    </div>
    <div id="recoverResult" style="margin-bottom:var(--space-4)"></div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="recoverPass()">Recuperar</button>
    </div>
  `);
}

function recoverPass() {
  const email = document.getElementById('recoverEmail').value.trim();
  const errEl = document.getElementById('recoverEmailError');
  const resultEl = document.getElementById('recoverResult');
  if (!email) { errEl.textContent = 'Informe seu e-mail'; errEl.classList.remove('hidden'); return; }
  errEl.classList.add('hidden');

  const pros = getData('professionals');
  const clients = getData('clients');
  const user = [...pros, ...clients].find(u => u.email === email);

  if (!user) {
    resultEl.innerHTML = `<div style="background:var(--red-bg);border:1px solid var(--red);border-radius:8px;padding:12px;font-size:14px;color:var(--red)"><i class="fas fa-exclamation-circle"></i> Nenhuma conta encontrada com este e-mail.</div>`;
    return;
  }

  resultEl.innerHTML = `
    <div style="background:var(--green-bg);border:1px solid var(--green);border-radius:8px;padding:var(--space-4)">
      <div style="font-weight:600;margin-bottom:8px;color:var(--green)"><i class="fas fa-check-circle"></i> Conta encontrada!</div>
      <div style="font-size:14px;margin-bottom:4px"><strong>Nome:</strong> ${user.name}</div>
      <div style="font-size:14px;margin-bottom:4px"><strong>Tipo:</strong> ${user.type === 'client' ? 'Cliente' : 'Profissional'}</div>
      <div style="font-size:14px;margin-bottom:4px"><strong>E-mail:</strong> ${user.email}</div>
      <div style="font-size:14px;padding:8px 12px;background:var(--surface);border-radius:6px;margin-top:8px;text-align:center">
        <span style="color:var(--muted);font-size:12px">Sua senha:</span>
        <span style="font-size:18px;font-weight:700;font-family:var(--font-display);letter-spacing:1px;color:var(--pri-500)">${user.pass}</span>
      </div>
      <div style="margin-top:12px;text-align:center">
        <button class="btn btn-primary btn-sm" onclick="closeModal();showPage('login-page')" style="justify-content:center">
          <i class="fas fa-arrow-left"></i> Voltar ao login
        </button>
      </div>
    </div>
  `;
}

function doLogin() {
  clearFieldErrors();
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  let valid = true;
  if (!email) { showFieldError('loginEmailError', 'Informe seu e-mail'); valid = false; }
  if (!pass) { showFieldError('loginPassError', 'Informe sua senha'); valid = false; }
  if (!valid) return;
  setLoading('loginBtn', true);
  setTimeout(() => {
    if (email === 'admin@profacil.com' && pass === 'admin123') {
      currentUser = { type: 'admin', name: 'Administrador' };
      setObj('currentUser', currentUser);
      updateNav();
      showPage('admin-dashboard');
      adminTab('dashboard');
      notify('Bem-vindo, Administrador!', 'success');
      setLoading('loginBtn', false);
      return;
    }
    const pros = getData('professionals');
    const clients = getData('clients');
    const all = [...pros, ...clients];
    const user = all.find(u => u.email === email && u.pass === pass);
    if (!user) { showFieldError('loginEmailError', 'E-mail ou senha incorretos'); setLoading('loginBtn', false); return; }
    currentUser = user;
    setObj('currentUser', user);
    updateNav();
    if (user.type === 'client') { showPage('client-dashboard'); clientTab('search'); }
    else { showPage('pro-dashboard'); proTab('profile'); }
    notify(`Bem-vindo, ${user.name}!`, 'success');
    setLoading('loginBtn', false);
  }, 400);
}

    function showAdminLogin() {
      document.getElementById('loginEmail').value = 'admin@profacil.com';
      document.getElementById('loginPass').value = 'admin123';
      notify('Credenciais de admin preenchidas. Clique em Entrar.', 'info');
    }

function doRegister() {
  clearFieldErrors();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  const city = document.getElementById('regCity').value;
  let valid = true;
  if (!name) { notify('Informe seu nome', 'error'); valid = false; }
  if (!email) { showFieldError('regEmailError', 'Informe seu e-mail'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('regEmailError', 'E-mail inválido'); valid = false; }
  if (!pass) { showFieldError('regPassError', 'Informe uma senha'); valid = false; }
  else if (pass.length < 6) { showFieldError('regPassError', 'Mínimo 6 caracteres'); valid = false; }
  if (!city) { notify('Selecione sua cidade', 'error'); valid = false; }
  if (regType === 'pro') {
    const phone = document.getElementById('regPhone').value.trim();
    if (phone && phone.replace(/\D/g, '').length < 10) { showFieldError('regPhoneError', 'Telefone incompleto'); valid = false; }
    const cats = [...document.querySelectorAll('input[name="regCat"]:checked')];
    if (!cats.length) { notify('Selecione ao menos uma categoria', 'error'); valid = false; }
  }
  if (!valid) return;
  const all = [...getData('professionals'), ...getData('clients')];
  if (all.find(u => u.email === email)) { showFieldError('regEmailError', 'E-mail já cadastrado'); return; }
  setLoading('registerBtn', true);
  setTimeout(() => {
    const id = (regType === 'pro' ? 'p' : 'c') + Date.now();
    if (regType === 'client') {
      const clients = getData('clients');
      const user = { id, type: 'client', name, email, pass, city, createdAt: new Date().toISOString().split('T')[0] };
      clients.push(user);
      setData('clients', clients);
      currentUser = user;
      setObj('currentUser', user);
      updateNav();
      showPage('client-dashboard');
      clientTab('search');
      notify('Conta criada com sucesso!', 'success');
    } else {
      const phone = document.getElementById('regPhone').value;
      const experience = document.getElementById('regExperience').value;
      const priceMin = parseInt(document.getElementById('regPriceMin').value) || 0;
      const priceMax = parseInt(document.getElementById('regPriceMax').value) || 0;
      const serviceRadius = document.getElementById('regRadius').value;
      const desc = document.getElementById('regDesc').value;
      const cats = [...document.querySelectorAll('input[name="regCat"]:checked')].map(i => i.value);
      const photoInput = document.getElementById('regPhoto');
      const pros = getData('professionals');
      const user = {
        id, type: 'pro', name, email, pass, city, phone,
        categories: cats, desc, experience, priceMin, priceMax, serviceRadius,
        photo: null, status: 'pending', level: 'basic', destaque: false,
        rating: 0, ratingCount: 0, jobsDone: 0, serviceHours: 'Consulte horários',
        createdAt: new Date().toISOString().split('T')[0], portfolio: [], reports: []
      };
      // handle photo
      if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = e => {
          user.photo = e.target.result;
          pros.push(user);
          setData('professionals', pros);
          currentUser = user;
          setObj('currentUser', user);
          updateNav();
          showPage('pro-dashboard');
          proTab('profile');
          notify('Cadastro enviado para aprovação!', 'info');
          setLoading('registerBtn', false);
        };
        reader.readAsDataURL(photoInput.files[0]);
        return;
      }
      pros.push(user);
      setData('professionals', pros);
      currentUser = user;
      setObj('currentUser', user);
      updateNav();
      showPage('pro-dashboard');
      proTab('profile');
      notify('Cadastro enviado para aprovação!', 'info');
    }
    setLoading('registerBtn', false);
  }, 400);
}

function logout() {
      currentUser = null;
      localStorage.removeItem('currentUser');
      updateNav();
      showPage('home-page');
      buildFeatured();
      notify('Sessão encerrada', 'info');
    }

    // ============================================================
    // CLIENT DASHBOARD
    // ============================================================
    function clientTab(tab) {
      if (window.innerWidth <= 768) closeSidebar();
      document.getElementById('clientName').textContent = currentUser?.name || '';
      document.getElementById('clientCity').textContent = currentUser?.city || '';
      document.querySelectorAll('#clientSidebar .sidebar-menu li a').forEach(a => a.classList.remove('active'));
      const content = document.getElementById('clientContent');
      if (tab === 'search') {
        content.innerHTML = `
      <div class="page-header"><h2>Buscar Profissionais</h2><p>Encontre o profissional certo para seu serviço</p></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;margin-bottom:24px">
        ${CATEGORIES.map(c => `<div class="cat-card" onclick="searchFromClient('${c}')"><i class="fas ${CAT_ICONS[c]}"></i><span>${c}</span></div>`).join('')}
      </div>
      <div class="prof-grid" id="clientSearchResults"></div>
    `;
        const pros = getData('professionals').filter(p => p.status === 'approved');
        document.getElementById('clientSearchResults').innerHTML = pros.map(p => profCard(p)).join('');
      } else if (tab === 'demands') {
        renderClientDemands();
      } else if (tab === 'budgets') {
        renderClientBudgets();
      } else if (tab === 'reviews') {
        renderClientReviews();
      } else if (tab === 'notifications') {
        renderClientNotifications();
      } else if (tab === 'settings') {
        renderClientSettings();
      }
    }

    function searchFromClient(cat) {
      filterState.cat = cat;
      document.getElementById('filterCat').value = cat;
      showPage('search-page');
      applyFilters();
    }

    function renderClientDemands() {
      const demands = getData('demands').filter(d => d.clientId === currentUser.id);
      document.getElementById('clientContent').innerHTML = `
    <div class="page-header"><h2>Minhas Demandas</h2><p>Publique o que você precisa e receba contatos de profissionais</p></div>
    <button class="btn btn-primary" style="margin-bottom:24px" onclick="openDemandModal()"><i class="fas fa-plus"></i> Nova demanda</button>
    <div class="demand-grid">
      ${demands.length ? demands.map(d => `
        <div class="demand-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <h4>${d.title}</h4>
            <span class="badge ${d.status === 'open' ? 'badge-verified' : 'badge-basic'}">${d.status === 'open' ? 'Aberta' : 'Encerrada'}</span>
          </div>
          <p>${d.desc}</p>
          <div class="demand-meta">
            <span><i class="fas fa-tag"></i>${d.category}</span>
            <span><i class="fas fa-map-marker-alt"></i>${d.city}</span>
            <span><i class="fas fa-calendar"></i>${new Date(d.createdAt).toLocaleDateString('pt-BR')}</span>
          </div>
          ${d.status === 'open' ? `<button class="btn btn-ghost btn-sm" onclick="closeDemand('${d.id}')">Encerrar demanda</button>` : ''}
        </div>
      `).join('') : '<div class="empty"><i class="fas fa-clipboard-list"></i><h3>Nenhuma demanda ainda</h3><p>Crie sua primeira demanda e receba contatos</p></div>'}
    </div>
  `;
    }

    function openDemandModal() {
      openModal(`
    <h3>Nova demanda</h3>
    <div class="form-group"><label>Título</label><input type="text" id="dTitle" placeholder="Ex: Preciso de eletricista urgente"></div>
    <div class="form-group"><label>Categoria</label>
      <select id="dCat">${CATEGORIES.map(c => `<option>${c}</option>`).join('')}</select>
    </div>
    <div class="form-group"><label>Descrição</label><textarea id="dDesc" placeholder="Descreva detalhes do serviço..."></textarea></div>
    <div class="form-row">
      <div class="form-group"><label>Cidade</label>
        <select id="dCity">${CITIES.map(c => `<option ${c === currentUser.city ? 'selected' : ''}>${c}</option>`).join('')}</select>
      </div>
      <div class="form-group"><label>Bairro (opcional)</label><input type="text" id="dBairro" placeholder="Ex: Centro"></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="submitDemand()">Publicar demanda</button>
    </div>
  `);
    }

    function submitDemand() {
      const title = document.getElementById('dTitle').value.trim();
      const cat = document.getElementById('dCat').value;
      const desc = document.getElementById('dDesc').value.trim();
      const city = document.getElementById('dCity').value;
      if (!title || !desc) { notify('Preencha todos os campos', 'error'); return; }
      const demands = getData('demands');
      demands.push({ id: 'd' + Date.now(), clientId: currentUser.id, clientName: currentUser.name, title, category: cat, desc, city, bairro: document.getElementById('dBairro').value, status: 'open', createdAt: new Date().toISOString().split('T')[0] });
      setData('demands', demands);
      closeModal();
      notify('Demanda publicada!', 'success');
      renderClientDemands();
    }

    function closeDemand(id) {
      const demands = getData('demands');
      const idx = demands.findIndex(d => d.id === id);
      if (idx >= 0) { demands[idx].status = 'closed'; setData('demands', demands); }
      notify('Demanda encerrada', 'info');
      renderClientDemands();
    }

// ============================================================
// SOLICITAR ORÇAMENTO
// ============================================================
function openBudgetRequest(proId) {
  if (!currentUser || currentUser.type !== 'client') {
    notify('Faça login como cliente para solicitar orçamento', 'error');
    showPage('login-page');
    return;
  }
  const pros = getData('professionals');
  const p = pros.find(x => x.id === proId);
  if (!p) { notify('Profissional não encontrado', 'error'); return; }

  document.getElementById('budgetProInfo').textContent = `Solicitação para ${p.name} — ${p.categories.join(', ')}`;
  document.getElementById('budgetForm').innerHTML = `
    <div class="form-group">
      <label for="budgetDesc">Descrição do serviço <span style="color:var(--red)">*</span></label>
      <textarea id="budgetDesc" placeholder="Descreva o que precisa ser feito, detalhes do serviço..." rows="4"></textarea>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="budgetDate">Quando precisa <span style="color:var(--red)">*</span></label>
        <input type="date" id="budgetDate" min="${new Date().toISOString().split('T')[0]}">
      </div>
      <div class="form-group">
        <label for="budgetBairro">Endereço / Bairro <span style="color:var(--red)">*</span></label>
        <input type="text" id="budgetBairro" placeholder="Ex: Centro, próximo à praça">
      </div>
    </div>
    <div class="form-group">
      <label for="budgetPhotos">Fotos do local <span style="color:var(--muted);font-weight:400">(opcional, até 3)</span></label>
      <input type="file" id="budgetPhotos" accept="image/*" multiple style="font-size:14px">
      <div id="budgetPhotoPreview" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"></div>
      <span style="font-size:12px;color:var(--muted)">Máx. 3 fotos. Tire fotos do local para ajudar o profissional.</span>
    </div>
    <div style="display:flex;gap:12px;margin-top:var(--space-6)">
      <button class="btn btn-ghost" onclick="showPage('profile-page')" style="flex:1;justify-content:center">Cancelar</button>
      <button class="btn btn-primary" onclick="submitBudgetRequest('${p.id}')" style="flex:1;justify-content:center">
        <i class="fas fa-paper-plane"></i> Enviar Solicitação
      </button>
    </div>
  `;

  document.getElementById('budgetPhotos').addEventListener('change', function() {
    const preview = document.getElementById('budgetPhotoPreview');
    preview.innerHTML = '';
    const files = Array.from(this.files).slice(0, 3);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = document.createElement('img');
        img.src = e.target.result;
        img.style.cssText = 'width:80px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border)';
        preview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  });

  showPage('budget-page');
}

function submitBudgetRequest(proId) {
  const desc = document.getElementById('budgetDesc').value.trim();
  const date = document.getElementById('budgetDate').value;
  const bairro = document.getElementById('budgetBairro').value.trim();
  if (!desc) { notify('Descreva o serviço que precisa', 'error'); document.getElementById('budgetDesc').focus(); return; }
  if (!date) { notify('Informe quando precisa do serviço', 'error'); document.getElementById('budgetDate').focus(); return; }
  if (!bairro) { notify('Informe o bairro ou endereço', 'error'); document.getElementById('budgetBairro').focus(); return; }

  const fileInput = document.getElementById('budgetPhotos');
  const photos = [];
  const files = Array.from(fileInput.files).slice(0, 3);
  let loaded = 0;

  if (files.length === 0) {
    saveBudget(proId, desc, date, bairro, photos);
    return;
  }

  fileInput.disabled = true;
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      photos.push(e.target.result);
      loaded++;
      if (loaded === files.length) {
        saveBudget(proId, desc, date, bairro, photos);
      }
    };
    reader.onerror = () => { loaded++; if (loaded === files.length) saveBudget(proId, desc, date, bairro, photos); };
    reader.readAsDataURL(file);
  });
}

function saveBudget(proId, desc, date, bairro, photos) {
  const pros = getData('professionals');
  const p = pros.find(x => x.id === proId);
  const protocol = 'PR-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();

  const budgets = getData('budgets') || [];
  budgets.push({
    id: protocol,
    proId,
    proName: p ? p.name : '—',
    clientId: currentUser.id,
    clientName: currentUser.name,
    clientEmail: currentUser.email,
    description: desc,
    date,
    bairro,
    photos,
    status: 'pending',
    proposal: null,
    messages: [],
    resultPhotos: [],
    createdAt: new Date().toISOString()
  });
  setData('budgets', budgets);
  if (p) addNotification(proId, `Novo pedido de orçamento de ${currentUser.name}: ${desc.substring(0, 60)}...`, 'info', 'proTab(\'budgets\')');

  document.getElementById('budgetForm').innerHTML = `
    <div style="text-align:center;padding:var(--space-10) 0">
      <div style="font-size:48px;color:var(--green);margin-bottom:var(--space-4)"><i class="fas fa-check-circle"></i></div>
      <h3 style="margin-bottom:var(--space-2)">Solicitação enviada com sucesso!</h3>
      <p style="color:var(--muted);margin-bottom:var(--space-6)">Guarde o número de protocolo para acompanhamento.</p>
      <div style="background:var(--surface2);border-radius:12px;padding:var(--space-6);margin-bottom:var(--space-6);display:inline-block">
        <div style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px">Protocolo</div>
        <div style="font-size:24px;font-weight:800;font-family:var(--font-display);letter-spacing:2px;color:var(--pri-500)">${protocol}</div>
      </div>
      <div style="color:var(--muted);font-size:14px;margin-bottom:var(--space-6)">
        <p>Profissional: ${p ? p.name : '—'}</p>
        <p>Serviço: ${desc}</p>
        <p>Previsão: ${new Date(date).toLocaleDateString('pt-BR')}</p>
        <p>Bairro: ${bairro}</p>
      </div>
      <button class="btn btn-primary" onclick="goHome()" style="justify-content:center"><i class="fas fa-home"></i> Voltar ao início</button>
    </div>
  `;
}

function renderAdminBudgets() {
  const budgets = getData('budgets') || [];
  document.getElementById('adminContent').innerHTML = `
    <div class="page-header"><h2>Solicitações de Orçamento</h2><p>Orçamentos solicitados por clientes</p></div>
    ${budgets.length ? `
      <div style="overflow-x:auto">
        <table class="admin-table">
          <thead><tr><th>Protocolo</th><th>Cliente</th><th>Profissional</th><th>Serviço</th><th>Data</th><th>Bairro</th><th>Status</th><th>Fotos</th><th>Solicitado em</th></tr></thead>
          <tbody>${budgets.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(b => `
            <tr>
              <td><strong style="font-family:var(--font-display)">${b.id}</strong></td>
              <td>${b.clientName}</td>
              <td>${b.proName}</td>
              <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${b.description}">${b.description}</td>
              <td>${new Date(b.date).toLocaleDateString('pt-BR')}</td>
              <td>${b.bairro}</td>
              <td><span class="badge ${b.status === 'pending' ? 'badge-basic' : 'badge-verified'}">${b.status === 'pending' ? 'Pendente' : 'Respondido'}</span></td>
              <td>${b.photos && b.photos.length ? `<button class="btn btn-ghost btn-sm" onclick="viewBudgetPhotos('${b.id}')"><i class="fas fa-images"></i> ${b.photos.length}</button>` : '—'}</td>
              <td style="font-size:13px;color:var(--muted)">${new Date(b.createdAt).toLocaleString('pt-BR')}</td>
            </tr>
          `).join('')}</tbody>
        </table>
      </div>
    ` : '<div class="empty"><i class="fas fa-envelope"></i><h3>Nenhuma solicitação</h3><p>Clientes ainda não enviaram orçamentos.</p></div>'}
  `;
}

function viewBudgetPhotos(id) {
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === id);
  if (!b || !b.photos || !b.photos.length) { notify('Nenhuma foto enviada', 'info'); return; }
  openModal(`
    <h3>Fotos — ${b.proName}</h3>
    <p style="color:var(--muted);margin-bottom:var(--space-4)">Protocolo: ${b.id}</p>
    <div style="display:grid;grid-template-columns:1fr;gap:var(--space-4)">${b.photos.map(src => `<img src="${src}" style="width:100%;border-radius:12px;border:1px solid var(--border)" loading="lazy">`).join('')}</div>
  `);
}

// ============================================================
// CLIENT — ORÇAMENTOS (full flow)
// ============================================================
function renderClientBudgets() {
  const budgets = getData('budgets') || [];
  const mine = budgets.filter(b => b.clientId === currentUser.id);
  const statusLabel = {
    pending: 'Aguardando resposta',
    proposal_sent: 'Proposta recebida',
    accepted: 'Serviço em andamento',
    declined_by_pro: 'Recusado pelo profissional',
    declined_by_client: 'Recusado por você',
    completed: 'Concluído'
  };
  const statusClass = {
    pending: 'badge-basic',
    proposal_sent: 'badge-verified',
    accepted: 'badge-premium',
    declined_by_pro: 'badge-basic',
    declined_by_client: 'badge-basic',
    completed: 'badge-verified'
  };
  document.getElementById('clientContent').innerHTML = `
    <div class="page-header"><h2>Meus Orçamentos</h2><p>Acompanhe suas solicitações de orçamento</p></div>
    ${mine.length ? mine.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(b => {
      const lbl = statusLabel[b.status] || b.status;
      const cls = statusClass[b.status] || 'badge-basic';
      const canReview = b.status === 'completed' && !b.reviewed;
      return `
      <div class="demand-card" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Protocolo ${b.id}</div>
            <h4 style="margin-top:4px">${b.proName}</h4>
          </div>
          <span class="badge ${cls}">${lbl}</span>
        </div>
        <p style="margin:8px 0;font-size:14px">${b.description}</p>
        <div class="demand-meta">
          <span><i class="fas fa-calendar"></i> ${new Date(b.date).toLocaleDateString('pt-BR')}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${b.bairro}</span>
          <span><i class="fas fa-clock"></i> ${new Date(b.createdAt).toLocaleDateString('pt-BR')}</span>
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm" onclick="openBudgetChat('${b.id}')"><i class="fas fa-comments"></i> Conversar</button>
          ${b.status === 'proposal_sent' && b.proposal ? `
            <button class="btn btn-success btn-sm" onclick="acceptProposal('${b.id}')"><i class="fas fa-check"></i> Aceitar proposta</button>
            <button class="btn btn-danger btn-sm" onclick="declineProposal('${b.id}')"><i class="fas fa-times"></i> Recusar</button>
          ` : ''}
          ${b.status === 'accepted' ? `
            <button class="btn btn-primary btn-sm" onclick="completeBudget('${b.id}')"><i class="fas fa-check-double"></i> Concluir serviço</button>
          ` : ''}
          ${canReview ? `<button class="btn btn-gold btn-sm" onclick="openBudgetReview('${b.id}')"><i class="fas fa-star"></i> Avaliar</button>` : ''}
        </div>
        ${b.proposal ? `
          <div style="margin-top:12px;background:var(--surface2);border-radius:8px;padding:12px">
            <div style="font-weight:600;margin-bottom:6px">Proposta do profissional</div>
            <div style="font-size:14px;color:var(--muted)">${b.proposal.description}</div>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:14px">
              <span><i class="fas fa-tag"></i> <strong>R$ ${parseFloat(b.proposal.price).toFixed(2)}</strong></span>
              <span><i class="fas fa-calendar-alt"></i> Prazo: ${new Date(b.proposal.deadline).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        ` : ''}
        ${b.resultPhotos && b.resultPhotos.length ? `
          <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
            ${b.resultPhotos.map(src => `<img src="${src}" style="width:60px;height:60px;object-fit:cover;border-radius:6px;border:1px solid var(--border)">`).join('')}
          </div>
        ` : ''}
      </div>
    `}).join('') : '<div class="empty"><i class="fas fa-envelope"></i><h3>Nenhum orçamento</h3><p>Você ainda não solicitou orçamentos.</p></div>'}
  `;
}

// ============================================================
// CLIENT — NOTIFICAÇÕES
// ============================================================
function renderClientNotifications() {
  updateNotifBadge();
  const notifs = getNotifications().filter(n => n.userId === currentUser.id);
  document.getElementById('clientContent').innerHTML = `
    <div class="page-header"><h2>Notificações</h2><p>${notifs.length} notificação${notifs.length !== 1 ? 'ões' : ''}</p></div>
    ${notifs.length ? `
      <button class="btn btn-ghost btn-sm" onclick="markAllNotifsRead()" style="margin-bottom:var(--space-4)"><i class="fas fa-check-double"></i> Marcar todas como lidas</button>
      ${notifs.map(n => `
      <div class="card-box demand-card" style="margin-bottom:12px;border-left:3px solid ${n.type === 'success' ? 'var(--green)' : n.type === 'error' ? 'var(--red)' : 'var(--pri-500)'};cursor:${n.action ? 'pointer' : 'default'};opacity:${n.read ? '.7' : '1'}" onclick="${n.action ? `clickNotification('${n.id}')` : ''}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            ${!n.read ? '<span class="badge badge-destaque" style="font-size:10px;padding:2px 6px;margin-right:6px">NOVA</span>' : ''}
            <i class="fas ${n.type === 'success' ? 'fa-check-circle' : n.type === 'error' ? 'fa-times-circle' : 'fa-info-circle'}" style="color:${n.type === 'success' ? 'var(--green)' : n.type === 'error' ? 'var(--red)' : 'var(--pri-500)'};margin-right:8px"></i>
            ${n.msg}
          </div>
          <span class="demand-meta" style="flex-shrink:0;margin:0"><i class="fas fa-calendar"></i>${new Date(n.date).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
    `).join('')}` : '<div class="empty"><i class="fas fa-bell"></i><h3>Sem notificações</h3><p>Notificações sobre orçamentos e propostas aparecerão aqui</p></div>'}
  `;
}

function acceptProposal(budgetId) {
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b || b.status !== 'proposal_sent') return;
  b.status = 'accepted';
  setData('budgets', budgets);
  addNotification(b.proId, `${b.clientName} aceitou sua proposta! Protocolo ${b.id}`, 'success', 'proTab(\'budgets\')');
  notify('Proposta aceita! Serviço em andamento.', 'success');
  renderClientBudgets();
}

function declineProposal(budgetId) {
  if (!confirm('Tem certeza que deseja recusar esta proposta?')) return;
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  b.status = 'declined_by_client';
  setData('budgets', budgets);
  addNotification(b.proId, `${b.clientName} recusou sua proposta. Protocolo ${b.id}`, 'error', 'proTab(\'budgets\')');
  notify('Proposta recusada.', 'info');
  renderClientBudgets();
}

function completeBudget(budgetId) {
  if (!confirm('Confirmar que o serviço foi concluído?')) return;
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  b.status = 'completed';
  setData('budgets', budgets);
  addNotification(b.proId, `${b.clientName} marcou o serviço como concluído! Protocolo ${b.id}`, 'success', 'proTab(\'budgets\')');
  notify('Serviço concluído! Agora avalie o profissional.', 'success');
  renderClientBudgets();
}

function openBudgetReview(budgetId) {
  let rating = 0;
  let resultPhotos = [];
  openModal(`
    <h3>Avaliar profissional</h3>
    <p style="color:var(--muted);margin-bottom:var(--space-4)">Como foi o serviço? Sua avaliação ajuda outros clientes.</p>
    <div class="form-group">
      <label>Nota</label>
      <div class="star-input" id="reviewStarInput">
        ${[1,2,3,4,5].map(n => `<i class="far fa-star" data-n="${n}" onclick="setReviewStar(${n})" style="font-size:20px;cursor:pointer"></i>`).join('')}
      </div>
    </div>
    <div class="form-group">
      <label>Comentário</label>
      <textarea id="reviewComment" placeholder="Descreva sua experiência..."></textarea>
    </div>
    <div class="form-group">
      <label>Fotos do resultado <span style="color:var(--muted);font-weight:400">(opcional)</span></label>
      <input type="file" id="reviewPhotos" accept="image/*" multiple style="font-size:14px">
      <div id="reviewPhotoPreview" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="window._submitReview()">Enviar avaliação</button>
    </div>
  `);
  window._reviewRating = 0;
  document.getElementById('reviewPhotos').addEventListener('change', function() {
    const preview = document.getElementById('reviewPhotoPreview');
    preview.innerHTML = '';
    Array.from(this.files).slice(0, 3).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = document.createElement('img');
        img.src = e.target.result;
        img.style.cssText = 'width:80px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border)';
        preview.appendChild(img);
        resultPhotos.push(e.target.result);
      };
      reader.readAsDataURL(file);
    });
  });
  window._submitReview = () => {
    const budgets = getData('budgets') || [];
    const b = budgets.find(x => x.id === budgetId);
    if (!b) return;
    const reviews = getData('reviews');
    reviews.push({
      id: 'r' + Date.now(),
      proId: b.proId,
      proName: b.proName,
      clientId: currentUser.id,
      clientName: currentUser.name,
      rating: window._reviewRating || 0,
      comment: document.getElementById('reviewComment').value.trim(),
      date: new Date().toISOString().split('T')[0]
    });
    setData('reviews', reviews);
    // Update pro rating
    const pros = getData('professionals');
    const p = pros.find(x => x.id === b.proId);
    if (p) {
      const proReviews = reviews.filter(r => r.proId === b.proId);
      p.rating = proReviews.reduce((s, r) => s + r.rating, 0) / proReviews.length;
      p.ratingCount = proReviews.length;
      setData('professionals', pros);
    }
    if (b.proId) updateConfianteBadge(b.proId);
    b.reviewed = true;
    b.resultPhotos = resultPhotos;
    setData('budgets', budgets);
    closeModal();
    notify('Avaliação enviada! Obrigado pelo feedback.', 'success');
    renderClientBudgets();
  };
}

// ============================================================
// PRO — ORÇAMENTOS
// ============================================================
function renderProBudgets(pro) {
  const budgets = getData('budgets') || [];
  const mine = budgets.filter(b => b.proId === pro.id);
  const pendingCount = mine.filter(b => b.status === 'pending').length;
  const statusLabel = {
    pending: 'Aguardando resposta',
    proposal_sent: 'Proposta enviada',
    accepted: 'Serviço em andamento',
    declined_by_pro: 'Recusado',
    declined_by_client: 'Recusado pelo cliente',
    completed: 'Concluído'
  };
  const statusClass = {
    pending: 'badge-basic',
    proposal_sent: 'badge-verified',
    accepted: 'badge-premium',
    declined_by_pro: 'badge-basic',
    declined_by_client: 'badge-basic',
    completed: 'badge-verified'
  };
  const badge = document.getElementById('proBudgetBadge');
  if (badge) badge.textContent = pendingCount || '';

  document.getElementById('proContent').innerHTML = `
    <div class="page-header"><h2>Orçamentos</h2><p>Pedidos de orçamento de clientes</p></div>
    ${mine.length ? mine.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(b => {
      const lbl = statusLabel[b.status] || b.status;
      const cls = statusClass[b.status] || 'badge-basic';
      return `
      <div class="card-box" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px">Protocolo ${b.id}</div>
            <h4 style="margin-top:2px">${b.clientName}</h4>
          </div>
          <span class="badge ${cls}">${lbl}</span>
        </div>
        <div style="margin:12px 0;padding:12px;background:var(--surface2);border-radius:8px">
          <p style="font-size:14px;line-height:1.6">${b.description}</p>
        </div>
        <div class="demand-meta" style="margin-bottom:12px">
          <span><i class="fas fa-calendar"></i> ${new Date(b.date).toLocaleDateString('pt-BR')}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${b.bairro}</span>
          <span><i class="fas fa-clock"></i> Solicitado em ${new Date(b.createdAt).toLocaleDateString('pt-BR')}</span>
        </div>
        ${b.photos && b.photos.length ? `
          <div style="margin-bottom:12px">
            <div style="font-size:12px;color:var(--muted);margin-bottom:6px">Fotos do local:</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${b.photos.map(src => `<img src="${src}" style="width:80px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border);cursor:pointer" onclick="openModal('<img src=\\'${src}\\' style=\\'max-width:100%;border-radius:12px\\'>')">`).join('')}</div>
          </div>
        ` : ''}
        ${b.proposal ? `
          <div style="margin-bottom:12px;padding:12px;background:var(--surface3);border-radius:8px;border-left:3px solid var(--pri-500)">
            <div style="font-weight:600;margin-bottom:4px">Sua proposta</div>
            <div style="font-size:14px;color:var(--muted)">${b.proposal.description}</div>
            <div style="display:flex;gap:16px;margin-top:6px;font-size:14px">
              <span><i class="fas fa-tag"></i> <strong>R$ ${parseFloat(b.proposal.price).toFixed(2)}</strong></span>
              <span><i class="fas fa-calendar-alt"></i> Prazo: ${new Date(b.proposal.deadline).toLocaleDateString('pt-BR')}</span>
            </div>
            <div style="margin-top:6px;font-size:12px;color:var(--muted)">Status: ${b.status === 'accepted' ? '<span style="color:var(--green)">Aceita pelo cliente</span>' : b.status === 'declined_by_client' ? '<span style="color:var(--red)">Recusada pelo cliente</span>' : '<span>Aguardando resposta do cliente</span>'}</div>
          </div>
        ` : ''}
        ${b.resultPhotos && b.resultPhotos.length && b.status === 'completed' ? `
          <div style="margin-bottom:12px">
            <div style="font-size:12px;color:var(--muted);margin-bottom:6px">Fotos do resultado:</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${b.resultPhotos.map(src => `<img src="${src}" style="width:80px;height:80px;object-fit:cover;border-radius:8px;border:1px solid var(--border)">`).join('')}</div>
          </div>
        ` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <button class="btn btn-ghost btn-sm" onclick="openBudgetChat('${b.id}')"><i class="fas fa-comments"></i> Conversar</button>
          ${b.status === 'pending' ? `
            <button class="btn btn-primary btn-sm" onclick="openProposalForm('${b.id}')"><i class="fas fa-file-invoice"></i> Enviar proposta</button>
            <button class="btn btn-danger btn-sm" onclick="declineBudget('${b.id}')"><i class="fas fa-times"></i> Recusar</button>
          ` : ''}
          ${b.status === 'accepted' ? (() => {
            const c = (getData('clients') || []).find(x => x.id === b.clientId);
            const phone = c && c.phone ? c.phone.replace(/\D/g, '') : '';
            return phone ? `<a href="https://wa.me/55${phone}" target="_blank" class="btn btn-success btn-sm"><i class="fab fa-whatsapp"></i> WhatsApp</a>` : '';
          })() : ''}
        </div>
      </div>
    `}).join('') : '<div class="empty"><i class="fas fa-envelope"></i><h3>Nenhum orçamento recebido</h3><p>Quando clientes solicitarem orçamento, aparecerão aqui.</p></div>'}
  `;
}

function declineBudget(budgetId) {
  if (!confirm('Recusar este pedido de orçamento?')) return;
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  b.status = 'declined_by_pro';
  setData('budgets', budgets);
  addNotification(b.clientId, `${b.proName} recusou seu pedido de orçamento. Protocolo ${b.id}`, 'error', 'clientTab(\'budgets\')');
  notify('Orçamento recusado.', 'info');
  const pro = getData('professionals').find(p => p.id === currentUser.id);
  if (pro) renderProBudgets(pro);
}

function openProposalForm(budgetId) {
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  openModal(`
    <h3>Enviar proposta</h3>
    <p style="color:var(--muted);margin-bottom:var(--space-4)">Protocolo ${b.id} — ${b.clientName}</p>
    <div class="form-group">
      <label>Valor (R$) <span style="color:var(--red)">*</span></label>
      <input type="number" id="propPrice" placeholder="150,00" step="0.01" min="0">
    </div>
    <div class="form-group">
      <label>Prazo de execução <span style="color:var(--red)">*</span></label>
      <input type="date" id="propDeadline" min="${new Date().toISOString().split('T')[0]}">
    </div>
    <div class="form-group">
      <label>Descrição da proposta</label>
      <textarea id="propDesc" placeholder="Descreva o que será feito, materiais inclusos, garantia..." rows="3">Serviço conforme solicitado. Incluso material e mão de obra.</textarea>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="submitProposal('${budgetId}')">Enviar proposta</button>
    </div>
  `);
}

function submitProposal(budgetId) {
  const price = parseFloat(document.getElementById('propPrice').value);
  const deadline = document.getElementById('propDeadline').value;
  const desc = document.getElementById('propDesc').value.trim();
  if (!price || price <= 0) { notify('Informe um valor válido', 'error'); return; }
  if (!deadline) { notify('Informe o prazo de execução', 'error'); return; }
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  b.proposal = { price, deadline, description: desc || 'Proposta conforme solicitado.', sentAt: new Date().toISOString() };
  b.status = 'proposal_sent';
  setData('budgets', budgets);
  closeModal();
  addNotification(b.clientId, `${b.proName} enviou uma proposta! Protocolo ${b.id}`, 'success', 'clientTab(\'budgets\')');
  notify('Proposta enviada com sucesso!', 'success');
  const pro = getData('professionals').find(p => p.id === currentUser.id);
  if (pro) renderProBudgets(pro);
}

// ============================================================
// CHAT INTERNO
// ============================================================
function openBudgetChat(budgetId) {
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  const otherName = currentUser.type === 'pro' ? b.clientName : b.proName;
  openModal(`
    <div style="min-width:320px;max-width:500px">
      <h3 style="margin-bottom:4px">Conversa — ${otherName}</h3>
      <div style="font-size:12px;color:var(--muted);margin-bottom:var(--space-4)">Protocolo ${b.id}</div>
      <div id="chatMessages" style="max-height:300px;overflow-y:auto;margin-bottom:var(--space-4);display:flex;flex-direction:column;gap:8px">
        ${b.messages && b.messages.length ? b.messages.map(m => `
          <div style="max-width:80%;padding:8px 12px;border-radius:12px;font-size:14px;line-height:1.5;align-self:${m.from === currentUser.id ? 'flex-end' : 'flex-start'};background:${m.from === currentUser.id ? 'var(--pri-500)' : 'var(--surface2)'};color:${m.from === currentUser.id ? '#fff' : 'var(--text)'}">
            ${m.text}
            <div style="font-size:10px;margin-top:4px;opacity:.7">${new Date(m.date).toLocaleTimeString('pt-BR')}</div>
          </div>
        `).join('') : '<div style="text-align:center;color:var(--muted);padding:20px;font-size:14px">Nenhuma mensagem ainda. Inicie a conversa!</div>'}
      </div>
      <div style="display:flex;gap:8px">
        <input type="text" id="chatInput" placeholder="Digite sua mensagem..." style="flex:1;padding:10px 14px;border:1px solid var(--border);border-radius:8px;font-size:14px" onkeydown="if(event.key==='Enter') sendChatMessage('${budgetId}')">
        <button class="btn btn-primary" onclick="sendChatMessage('${budgetId}')"><i class="fas fa-paper-plane"></i></button>
      </div>
    </div>
  `);
  const msgs = document.getElementById('chatMessages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
}

function sendChatMessage(budgetId) {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  const budgets = getData('budgets') || [];
  const b = budgets.find(x => x.id === budgetId);
  if (!b) return;
  if (!b.messages) b.messages = [];
  b.messages.push({ from: currentUser.id, text, date: new Date().toISOString() });
  setData('budgets', budgets);
  input.value = '';
  // notify other party
  const otherId = currentUser.type === 'pro' ? b.clientId : b.proId;
  const otherName = currentUser.type === 'pro' ? b.clientName : b.proName;
  const targetFunc = currentUser.type === 'pro' ? 'proTab' : 'clientTab';
  addNotification(otherId, `Nova mensagem de ${currentUser.name} sobre orçamento ${b.id}`, 'info', `${targetFunc}('budgets')`);
  openBudgetChat(budgetId);
}

// ============================================================
// BADGE "CONFIÁVEL"
// ============================================================
function updateConfianteBadge(proId) {
  const pros = getData('professionals');
  const p = pros.find(x => x.id === (proId || (currentUser && currentUser.id)));
  if (!p) return;
  const reviews = getData('reviews').filter(r => r.proId === p.id);
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const isConfiavel = reviews.length >= 3 && avg >= 4.5;
  if (isConfiavel && !p.confiavel) {
    p.confiavel = true;
    setData('professionals', pros);
    addNotification(p.id, 'Parabéns! Você conquistou o selo "Confiável"!', 'success', 'proTab(\'profile\')');
  } else if (!isConfiavel && p.confiavel) {
    p.confiavel = false;
    setData('professionals', pros);
  }
}

function renderClientReviews() {
  const reviews = getData('reviews').filter(r => r.clientId === currentUser.id);
  const pros = getData('professionals');
  document.getElementById('clientContent').innerHTML = `
    <div class="page-header"><h2>Minhas Avaliações</h2><p>Avaliações que você deixou para profissionais</p></div>
    ${reviews.length ? reviews.map(r => {
      const p = pros.find(x => x.id === r.proId);
      return `<div class="card-box demand-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px">
          <h4>${p ? p.name : 'Profissional'}</h4>
          <div style="display:flex;align-items:center;gap:10px">${renderStars(r.rating)} <span style="font-size:13px;font-weight:600">${r.rating}.0</span></div>
        </div>
        <p style="margin-top:8px">${r.comment}</p>
        <div class="demand-meta" style="display:flex;justify-content:space-between;align-items:center">
          <span><i class="fas fa-calendar"></i>${new Date(r.date).toLocaleDateString('pt-BR')}</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-ghost btn-sm" onclick="editReview('${r.id}')"><i class="fas fa-pen"></i> Editar</button>
            <button class="btn btn-danger btn-sm" onclick="deleteReview('${r.id}')"><i class="fas fa-trash"></i> Excluir</button>
          </div>
        </div>
      </div>`;
    }).join('') : '<div class="empty"><i class="fas fa-star"></i><h3>Você ainda não fez avaliações</h3></div>'}
  `;
}

function editReview(reviewId) {
  const reviews = getData('reviews');
  const r = reviews.find(x => x.id === reviewId);
  if (!r) return;
  openModal(`
    <h3>Editar avaliação</h3>
    <div class="form-group">
      <label>Sua nota</label>
      <div class="star-input" id="starInput">
        ${[1, 2, 3, 4, 5].map(n => `<i class="${n <= r.rating ? 'fas' : 'far'} fa-star" data-n="${n}" onclick="setReviewStar(${n})" style="color:${n <= r.rating ? 'var(--gold)' : ''}"></i>`).join('')}
      </div>
    </div>
    <div class="form-group">
      <label>Comentário</label>
      <textarea id="reviewComment">${r.comment}</textarea>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="saveEditReview('${reviewId}')">Salvar</button>
    </div>
  `);
  window._reviewRating = r.rating;
}

function saveEditReview(reviewId) {
  const rating = window._reviewRating;
  const comment = document.getElementById('reviewComment').value.trim();
  if (!rating) { notify('Selecione uma nota', 'error'); return; }
  if (!comment) { notify('Escreva um comentário', 'error'); return; }
  const reviews = getData('reviews');
  const idx = reviews.findIndex(r => r.id === reviewId);
  if (idx < 0) return;
  reviews[idx].rating = rating;
  reviews[idx].comment = comment;
  setData('reviews', reviews);
  const proId = reviews[idx].proId;
  const pros = getData('professionals');
  const proIdx = pros.findIndex(p => p.id === proId);
  if (proIdx >= 0) {
    const proRevs = reviews.filter(r => r.proId === proId);
    pros[proIdx].rating = proRevs.reduce((s, r) => s + r.rating, 0) / proRevs.length;
    pros[proIdx].ratingCount = proRevs.length;
    setData('professionals', pros);
  }
  updateConfianteBadge(proId);
  closeModal();
  notify('Avaliação atualizada!', 'success');
  renderClientReviews();
}

function deleteReview(reviewId) {
  if (!confirm('Excluir esta avaliação?')) return;
  const reviews = getData('reviews');
  const r = reviews.find(x => x.id === reviewId);
  if (!r) return;
  const proId = r.proId;
  const filtered = reviews.filter(x => x.id !== reviewId);
  setData('reviews', filtered);
  const pros = getData('professionals');
  const proIdx = pros.findIndex(p => p.id === proId);
  if (proIdx >= 0) {
    const proRevs = filtered.filter(r => r.proId === proId);
    pros[proIdx].rating = proRevs.length ? proRevs.reduce((s, r) => s + r.rating, 0) / proRevs.length : 0;
    pros[proIdx].ratingCount = proRevs.length;
    setData('professionals', pros);
  }
  updateConfianteBadge(proId);
  notify('Avaliação excluída!', 'info');
  renderClientReviews();
}

    function renderClientSettings() {
      document.getElementById('clientContent').innerHTML = `
    <div class="page-header"><h2>Configurações</h2></div>
    <div class="card-box" style="max-width:500px">
      <h3>Alterar senha</h3>
      <div class="form-group"><label>Nova senha</label><input type="password" id="newPass" placeholder="Nova senha"></div>
      <div class="form-group"><label>Confirmar senha</label><input type="password" id="confPass" placeholder="Confirme a nova senha"></div>
      <button class="btn btn-primary" onclick="changePass()">Salvar senha</button>
    </div>
    <div class="card-box" style="max-width:500px;margin-top:16px">
      <h3 style="color:var(--red)">Zona de perigo</h3>
      <p style="color:var(--muted);font-size:13px;margin-bottom:16px">Esta ação não pode ser desfeita.</p>
      <button class="btn btn-danger" onclick="deleteAccount()">Excluir minha conta</button>
    </div>
  `;
    }

    function changePass() {
      const np = document.getElementById('newPass').value;
      const cp = document.getElementById('confPass').value;
      if (!np || np.length < 6) { notify('Senha mínima de 6 caracteres', 'error'); return; }
      if (np !== cp) { notify('Senhas não coincidem', 'error'); return; }
      const arr = currentUser.type === 'client' ? getData('clients') : getData('professionals');
      const key = currentUser.type === 'client' ? 'clients' : 'professionals';
      const idx = arr.findIndex(u => u.id === currentUser.id);
      if (idx >= 0) { arr[idx].pass = np; setData(key, arr); currentUser = arr[idx]; setObj('currentUser', currentUser); }
      notify('Senha alterada com sucesso', 'success');
    }

    function deleteAccount() {
      if (!confirm('Tem certeza? Esta ação é irreversível.')) return;
      const key = currentUser.type === 'client' ? 'clients' : 'professionals';
      const arr = getData(key).filter(u => u.id !== currentUser.id);
      setData(key, arr);
      logout();
      notify('Conta excluída', 'info');
    }

    // ============================================================
    // PRO DASHBOARD
    // ============================================================
    function renderProProfileView(p) {
      const initials = p.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      const badgeHtml = levelBadge(p.level);
      const reviews = getData('reviews').filter(r => r.proId === p.id);
      const ratingDist = [5, 4, 3, 2, 1].map(n => {
        const count = reviews.filter(r => r.rating === n).length;
        const pct = reviews.length ? Math.round(count / reviews.length * 100) : 0;
        return `<div class="rating-bar"><span>${n}</span><div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div><span>${count}</span></div>`;
      }).join('');
      const reviewsHtml = reviews.length ? reviews.map(r => `
    <div class="review-item">
      <div class="review-author">${r.clientName}</div>
      <div class="review-date">${renderStars(r.rating)} ${new Date(r.date).toLocaleDateString('pt-BR')}</div>
      <div class="review-text">${r.comment}</div>
    </div>
  `).join('') : '<div class="empty"><i class="fas fa-star"></i><h3>Sem avaliações ainda</h3></div>';
      const statusColor = p.status === 'approved' ? 'var(--green)' : p.status === 'pending' ? 'var(--gold)' : 'var(--red)';
      const statusMap = { approved: 'Aprovado', pending: 'Pendente', rejected: 'Rejeitado' };
      document.getElementById('proContent').innerHTML = `
    <div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">
      <div>
        <h2>Meu Perfil</h2>
        <p>Status: <span style="color:${statusColor};font-weight:700">${statusMap[p.status]}</span></p>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="proTab('profile-edit')"><i class="fas fa-edit"></i> Editar Perfil</button>
    </div>
    ${p.status === 'pending' ? '<div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:16px;margin-bottom:24px;color:var(--gold)"><i class="fas fa-clock"></i> Seu perfil está aguardando aprovação do administrador. Você receberá uma notificação quando for revisado.</div>' : ''}
    ${p.status === 'rejected' ? '<div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:16px;margin-bottom:24px;color:var(--red)"><i class="fas fa-times-circle"></i> Perfil rejeitado. <a onclick="proTab(\'profile-edit\')" style="color:var(--red);text-decoration:underline;cursor:pointer">Corrija os dados</a> e reenvie para aprovação.</div>' : ''}
    <div class="profile-body">
      <div class="profile-main">
        <div class="card-box">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
            <div class="prof-avatar" style="width:80px;height:80px;font-size:28px">${p.photo ? `<img src="${p.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : initials}</div>
            <div>
              <h3 style="margin-bottom:4px">${p.name}</h3>
              <div class="profile-badges" style="gap:4px">
                ${badgeHtml}
                ${p.destaque ? '<span class="badge badge-destaque"><i class="fas fa-star"></i> Destaque</span>' : ''}
                ${p.confiavel ? '<span class="badge badge-confiavel"><i class="fas fa-shield-alt"></i> Confiável</span>' : ''}
              </div>
              <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;font-size:13px;color:var(--muted)">
                <span><i class="fas fa-map-marker-alt" style="color:var(--pri-500)"></i> ${p.city}</span>
                <span>${renderStars(p.rating)} ${p.rating > 0 ? p.rating.toFixed(1) : '—'} (${p.ratingCount} avalições)</span>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:13px;padding:12px;background:var(--surface2);border-radius:8px">
            <span><i class="fas fa-clock" style="color:var(--pri-500)"></i> ${p.experience || '—'}</span>
            <span><i class="fas fa-briefcase" style="color:var(--pri-500)"></i> ${p.jobsDone || 0} serviços</span>
            <span><i class="fas fa-road" style="color:var(--pri-500)"></i> Raio: ${p.serviceRadius || '—'}</span>
            <span><i class="fas fa-tag" style="color:var(--pri-500)"></i> R$ ${p.priceMin || '—'} - R$ ${p.priceMax || '—'}</span>
          </div>
        </div>
        <div class="card-box">
          <h3><i class="fas fa-user" style="color:var(--pri-500);margin-right:8px"></i>Sobre</h3>
          <p style="color:var(--muted);line-height:1.8">${p.desc || 'Nenhuma descrição adicionada.'}</p>
        </div>
        <div class="card-box">
          <h3><i class="fas fa-check-circle" style="color:var(--pri-500);margin-right:8px"></i>Serviços oferecidos</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            ${p.categories.map(c => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0"><i class="fas fa-check" style="color:var(--green);font-size:12px"></i><span style="font-size:14px">${c}</span></div>`).join('')}
          </div>
        </div>
        ${p.portfolio && p.portfolio.length ? `<div class="card-box"><h3><i class="fas fa-images" style="color:var(--pri-500);margin-right:8px"></i>Portfólio</h3><div class="gallery">${p.portfolio.map(img => `<img src="${img}" alt="Foto do portfólio">`).join('')}</div></div>` : ''}
        <div class="card-box">
          <h3><i class="fas fa-star" style="color:var(--gold);margin-right:8px"></i>Avaliações</h3>
          ${reviews.length ? `<div style="margin-bottom:20px">${ratingDist}</div>` : ''}
          ${reviewsHtml}
        </div>
      </div>
    </div>
  `;
    }

    function renderProProfileEdit(pro) {
      const statusColor = pro.status === 'approved' ? 'var(--green)' : pro.status === 'pending' ? 'var(--gold)' : 'var(--red)';
      const statusMap = { approved: 'Aprovado', pending: 'Pendente', rejected: 'Rejeitado' };
      document.getElementById('proContent').innerHTML = `
    <div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">
      <div>
        <h2>Editar Perfil</h2>
        <p>Status: <span style="color:${statusColor};font-weight:700">${statusMap[pro.status]}</span></p>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="proTab('profile')"><i class="fas fa-arrow-left"></i> Voltar</button>
    </div>
    ${pro.status === 'pending' ? '<div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:16px;margin-bottom:24px;color:var(--gold)"><i class="fas fa-clock"></i> Seu perfil está aguardando aprovação do administrador. Você receberá uma notificação quando for revisado.</div>' : ''}
    ${pro.status === 'rejected' ? `<div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:16px;margin-bottom:24px;color:var(--red)"><i class="fas fa-times-circle"></i> Perfil rejeitado. Corrija os dados e reenvie para aprovação.</div>` : ''}
    <div class="card-box" style="max-width:640px">
      <h3>Dados do perfil</h3>
      <div class="form-row">
        <div class="form-group"><label>Nome</label><input type="text" id="pName" value="${pro.name}"></div>
        <div class="form-group"><label>WhatsApp</label><input type="text" id="pPhone" value="${pro.phone || ''}"></div>
      </div>
      <div class="form-group"><label>Cidade</label>
        <select id="pCity">${CITIES.map(c => `<option ${c === pro.city ? 'selected' : ''}>${c}</option>`).join('')}</select>
      </div>
      <div class="form-group">
        <label>Foto de perfil</label>
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:8px">
          <div class="prof-avatar" style="width:72px;height:72px;font-size:24px">${pro.photo ? `<img src="${pro.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : (pro.name || '').split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}</div>
          <div>
            <input type="file" id="pPhoto" accept="image/*" style="font-size:14px" onchange="previewProPhoto(event)">
            <div id="pPhotoPreview" style="margin-top:4px"></div>
          </div>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tempo de experiência</label>
          <select id="pExperience">
            <option value="">Selecione</option>
            ${['Menos de 1 ano','1 ano','2 anos','3 anos','4 anos','5 anos','6 anos','7 anos','8 anos','9 anos','10 anos','11 anos','12 anos','13 anos','14 anos','15 anos','16 anos','17 anos','18 anos','19 anos','20+ anos'].map(o => `<option ${o === (pro.experience || '') ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label>Preço mínimo (R$)</label><input type="number" id="pPriceMin" value="${pro.priceMin || ''}" placeholder="80" min="0"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Preço máximo (R$)</label><input type="number" id="pPriceMax" value="${pro.priceMax || ''}" placeholder="200" min="0"></div>
        <div class="form-group"><label>Raio de atendimento</label>
          <select id="pRadius">
            <option value="">Selecione</option>
            ${['10 km','20 km','30 km','50 km','100 km','Região toda','Remoto'].map(o => `<option ${o === (pro.serviceRadius || '') ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group"><label>Categorias</label>
        <div class="checkbox-grid">${CATEGORIES.map(c => `<label class="checkbox-item"><input type="checkbox" value="${c}" name="pCat" ${pro.categories.includes(c) ? 'checked' : ''}> <span>${c}</span></label>`).join('')}</div>
      </div>
      <div class="form-group"><label for="pDesc">Sobre você</label>
        <textarea id="pDesc" placeholder="Conte um pouco sobre você, sua trajetória, os serviços que oferece e o que te diferencia." rows="4">${pro.desc || ''}</textarea>
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-primary" onclick="saveProProfile()">Salvar alterações</button>
        ${pro.status === 'rejected' ? `<button class="btn btn-gold" onclick="resubmitProfile()">Reenviar para aprovação</button>` : ''}
      </div>
    </div>
  `;
    }

    function proTab(tab) {
      if (window.innerWidth <= 768) closeSidebar();
      const pros = getData('professionals');
      const pro = pros.find(p => p.id === currentUser.id);
      if (!pro) return;
      currentUser = pro;
      document.getElementById('proName').textContent = pro.name;
      const statusMap = { approved: 'Aprovado', pending: 'Pendente', rejected: 'Rejeitado' };
      document.getElementById('proStatus').textContent = statusMap[pro.status] || pro.status;
      document.querySelectorAll('#proSidebar .sidebar-menu li a').forEach(a => a.classList.remove('active'));
      const sidebarTab = tab === 'profile-edit' ? 'profile' : tab;
      const tabLink = document.querySelector(`#proSidebar .sidebar-menu li a[onclick*="'${sidebarTab}'"]`);
      if (tabLink) tabLink.classList.add('active');
      const content = document.getElementById('proContent');

      if (tab === 'profile') {
        renderProProfileView(pro);
      } else if (tab === 'profile-edit') {
        renderProProfileEdit(pro);
      } else if (tab === 'portfolio') {
        renderProPortfolio(pro);
      } else if (tab === 'reviews') {
        const reviews = getData('reviews').filter(r => r.proId === pro.id);
        content.innerHTML = `
      <div class="page-header"><h2>Avaliações recebidas</h2><p>${reviews.length} avaliação${reviews.length !== 1 ? 'ões' : ''}</p></div>
      ${reviews.length ? reviews.map(r => `
        <div class="card-box demand-card" style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between"><h4>${r.clientName}</h4>${renderStars(r.rating)}</div>
          <p style="margin-top:8px">${r.comment}</p>
          <div class="demand-meta"><span><i class="fas fa-calendar"></i>${new Date(r.date).toLocaleDateString('pt-BR')}</span></div>
        </div>
      `).join('') : '<div class="empty"><i class="fas fa-star"></i><h3>Nenhuma avaliação ainda</h3><p>As avaliações dos clientes aparecerão aqui</p></div>'}
    `;
} else if (tab === 'budgets') {
    renderProBudgets(pro);
  } else if (tab === 'demands') {
    renderProDemands(pro);
  } else if (tab === 'notifications') {
    renderProNotifications();
  } else if (tab === 'settings') {
  renderProSettings();
}
    }

    function saveProProfile() {
      const pros = getData('professionals');
      const idx = pros.findIndex(p => p.id === currentUser.id);
      if (idx < 0) return;
      const photoInput = document.getElementById('pPhoto');
      if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = e => {
          pros[idx].photo = e.target.result;
          finishSavePro(pros, idx);
        };
        reader.readAsDataURL(photoInput.files[0]);
      } else {
        finishSavePro(pros, idx);
      }
    }

    function finishSavePro(pros, idx) {
      pros[idx].name = document.getElementById('pName').value.trim();
      pros[idx].phone = document.getElementById('pPhone').value.trim();
      pros[idx].city = document.getElementById('pCity').value;
      pros[idx].experience = document.getElementById('pExperience').value;
      pros[idx].priceMin = parseInt(document.getElementById('pPriceMin').value) || 0;
      pros[idx].priceMax = parseInt(document.getElementById('pPriceMax').value) || 0;
      pros[idx].serviceRadius = document.getElementById('pRadius').value;
      pros[idx].desc = document.getElementById('pDesc').value.trim();
      pros[idx].categories = [...document.querySelectorAll('input[name="pCat"]:checked')].map(i => i.value);
      setData('professionals', pros);
      currentUser = pros[idx];
      setObj('currentUser', currentUser);
      notify('Perfil salvo com sucesso', 'success');
      proTab('profile');
    }

    function previewRegPhoto(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        document.getElementById('regPhotoPreview').innerHTML = `<img src="${ev.target.result}" style="width:72px;height:72px;object-fit:cover;border-radius:50%;border:2px solid var(--pri-500)">`;
      };
      reader.readAsDataURL(file);
    }

    function previewProPhoto(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const preview = document.getElementById('pPhotoPreview');
        preview.innerHTML = `<img src="${ev.target.result}" style="width:72px;height:72px;object-fit:cover;border-radius:50%;border:2px solid var(--pri-500)">`;
      };
      reader.readAsDataURL(file);
    }

    function resubmitProfile() {
      const pros = getData('professionals');
      const idx = pros.findIndex(p => p.id === currentUser.id);
      if (idx < 0) return;
      pros[idx].status = 'pending';
      setData('professionals', pros);
      currentUser = pros[idx];
      setObj('currentUser', currentUser);
      notify('Perfil reenviado para aprovação', 'success');
      proTab('profile');
    }

    function renderProPortfolio(pro) {
      document.getElementById('proContent').innerHTML = `
    <div class="page-header"><h2>Meu Portfólio</h2><p>Adicione fotos dos seus trabalhos (máximo 10)</p></div>
    <div class="card-box" style="max-width:640px">
      <h3>Fotos de trabalhos</h3>
      <div class="upload-area" onclick="document.getElementById('portfolioInput').click()">
        <i class="fas fa-cloud-upload-alt"></i>
        <div style="font-weight:600;margin-bottom:4px">Clique para adicionar fotos</div>
        <div style="font-size:12px">JPG, PNG até 5MB cada</div>
        <input type="file" id="portfolioInput" multiple accept="image/*" onchange="handlePortfolioUpload(event)">
      </div>
      <div class="photo-preview" id="portfolioPreviews">
        ${(pro.portfolio || []).map((img, i) => `<div style="position:relative"><img src="${img}" class="photo-thumb"><button onclick="removePortfolioImg(${i})" style="position:absolute;top:2px;right:2px;background:var(--red);border:none;border-radius:4px;color:#fff;width:20px;height:20px;cursor:pointer;font-size:10px"><i class="fas fa-times"></i></button></div>`).join('')}
      </div>
      <p style="color:var(--muted);font-size:12px;margin-top:12px">${(pro.portfolio || []).length}/10 fotos adicionadas</p>
    </div>
  `;
    }

    function handlePortfolioUpload(e) {
      const files = [...e.target.files];
      const pros = getData('professionals');
      const idx = pros.findIndex(p => p.id === currentUser.id);
      if (idx < 0) return;
      let remaining = 10 - (pros[idx].portfolio || []).length;
      if (remaining <= 0) { notify('Limite de 10 fotos atingido', 'error'); return; }
      files.slice(0, remaining).forEach(file => {
        const reader = new FileReader();
        reader.onload = ev => {
          pros[idx].portfolio = pros[idx].portfolio || [];
          pros[idx].portfolio.push(ev.target.result);
          setData('professionals', pros);
          currentUser = pros[idx];
          setObj('currentUser', currentUser);
          renderProPortfolio(pros[idx]);
        };
        reader.readAsDataURL(file);
      });
    }

function removePortfolioImg(imgIdx) {
  const pros = getData('professionals');
  const idx = pros.findIndex(p => p.id === currentUser.id);
  if (idx < 0) return;
  pros[idx].portfolio.splice(imgIdx, 1);
  setData('professionals', pros);
  currentUser = pros[idx];
  setObj('currentUser', currentUser);
  renderProPortfolio(pros[idx]);
}

function renderProSettings() {
  const pro = getData('professionals').find(p => p.id === currentUser.id);
  if (!pro) return;
  document.getElementById('proContent').innerHTML = `
    <div class="page-header"><h2>Configurações</h2></div>
    <div class="card-box" style="max-width:500px">
      <h3>Alterar senha</h3>
      <div class="form-group"><label>Nova senha</label><input type="password" id="newPass" placeholder="Nova senha"></div>
      <div class="form-group"><label>Confirmar senha</label><input type="password" id="confPass" placeholder="Confirme a nova senha"></div>
      <button class="btn btn-primary" onclick="changePass()">Salvar senha</button>
    </div>
    <div class="card-box" style="max-width:500px;margin-top:16px">
      <h3 style="color:var(--red)">Zona de perigo</h3>
      <p style="color:var(--muted);font-size:13px;margin-bottom:16px">Ao excluir sua conta, seu perfil e todos os dados serão removidos permanentemente.</p>
      <button class="btn btn-danger" onclick="deleteAccount()">Excluir minha conta</button>
    </div>
  `;
}

function renderProNotifications() {
  updateNotifBadge();
  const notifs = getNotifications().filter(n => n.userId === currentUser.id);
  document.getElementById('proContent').innerHTML = `
    <div class="page-header"><h2>Notificações</h2><p>${notifs.length} notificação${notifs.length !== 1 ? 'ões' : ''}</p></div>
    ${notifs.length ? `
      <button class="btn btn-ghost btn-sm" onclick="markAllNotifsRead()" style="margin-bottom:var(--space-4)"><i class="fas fa-check-double"></i> Marcar todas como lidas</button>
      ${notifs.map(n => `
      <div class="card-box demand-card" style="margin-bottom:12px;border-left:3px solid ${n.type === 'success' ? 'var(--green)' : n.type === 'error' ? 'var(--red)' : 'var(--pri-500)'};cursor:${n.action ? 'pointer' : 'default'};opacity:${n.read ? '.7' : '1'}" onclick="${n.action ? `clickNotification('${n.id}')` : ''}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            ${!n.read ? '<span class="badge badge-destaque" style="font-size:10px;padding:2px 6px;margin-right:6px">NOVA</span>' : ''}
            <i class="fas ${n.type === 'success' ? 'fa-check-circle' : n.type === 'error' ? 'fa-times-circle' : 'fa-info-circle'}" style="color:${n.type === 'success' ? 'var(--green)' : n.type === 'error' ? 'var(--red)' : 'var(--pri-500)'};margin-right:8px"></i>
            ${n.msg}
          </div>
          <span class="demand-meta" style="flex-shrink:0;margin:0"><i class="fas fa-calendar"></i>${new Date(n.date).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
    `).join('')}` : '<div class="empty"><i class="fas fa-bell"></i><h3>Sem notificações</h3><p>Quando seu perfil for aprovado ou receber mensagens, aparecerão aqui</p></div>'}
  `;
}

function clickNotification(notifId) {
  const notifs = getNotifications();
  const n = notifs.find(x => x.id === notifId);
  if (!n) return;
  n.read = true;
  setData('notifications', notifs);
  if (n.action) {
    try { eval(n.action); } catch (e) { console.warn('Notif action failed', e); }
  }
}

function markAllNotifsRead() {
  if (!currentUser) return;
  const notifs = getNotifications();
  notifs.forEach(n => { if (n.userId === currentUser.id) n.read = true; });
  setData('notifications', notifs);
  updateNotifBadge();
  renderProNotifications();
  notify('Todas notificações marcadas como lidas', 'info');
}

function updateNotifBadge() {
  if (!currentUser) return;
  const count = getUnreadCount(currentUser.id);
  if (currentUser.type === 'pro') {
    const badge = document.getElementById('proNotifBadge');
    if (badge) badge.textContent = count || '';
    const navBadge = document.getElementById('navNotifBadge');
    if (navBadge) navBadge.textContent = count || '';
    const budgets = getData('budgets') || [];
    const pendingCount = budgets.filter(b => b.proId === currentUser.id && b.status === 'pending').length;
    const bBadge = document.getElementById('proBudgetBadge');
    if (bBadge) bBadge.textContent = pendingCount || '';
  } else if (currentUser.type === 'client') {
    const badge = document.getElementById('clientNotifBadge');
    if (badge) badge.textContent = count || '';
  }
}

function renderProDemands(pro) {
      const demands = getData('demands').filter(d => d.status === 'open' && pro.categories.includes(d.category) && d.city === pro.city);
      document.getElementById('proContent').innerHTML = `
    <div class="page-header"><h2>Demandas disponíveis</h2><p>Clientes procurando profissionais como você na sua cidade</p></div>
    <div class="demand-grid">
      ${demands.length ? demands.map(d => `
        <div class="demand-card">
          <h4>${d.title}</h4>
          <p>${d.desc}</p>
          <div class="demand-meta">
            <span><i class="fas fa-tag"></i>${d.category}</span>
            <span><i class="fas fa-map-marker-alt"></i>${d.city}${d.bairro ? ', ' + d.bairro : ''}</span>
            <span><i class="fas fa-calendar"></i>${new Date(d.createdAt).toLocaleDateString('pt-BR')}</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="showClientContact('${d.clientId}','${d.clientName}')"><i class="fas fa-phone"></i> Tenho interesse</button>
        </div>
      `).join('') : '<div class="empty"><i class="fas fa-bell"></i><h3>Nenhuma demanda na sua região</h3><p>Quando clientes postarem serviços na sua categoria e cidade, aparecerão aqui</p></div>'}
    </div>
  `;
    }

    function showClientContact(clientId, clientName) {
      const clients = getData('clients');
      const client = clients.find(c => c.id === clientId);
      if (!client) return;
      notify(`Contato de ${clientName}: ${client.email}`, 'info');
    }

    // ============================================================
    // ADMIN DASHBOARD
    // ============================================================
    function adminTab(tab) {
      if (window.innerWidth <= 768) closeSidebar();
      const pros = getData('professionals');
      const clients = getData('clients');
      const demands = getData('demands');
      const reports = getData('reports');
      const pending = pros.filter(p => p.status === 'pending');
      document.getElementById('pendingBadge').textContent = pending.length || '';
      const content = document.getElementById('adminContent');
      document.querySelectorAll('#adminSidebar .sidebar-menu li a').forEach(a => a.classList.remove('active'));

      if (tab === 'dashboard') {
        const approved = pros.filter(p => p.status === 'approved');
        const openDemands = demands.filter(d => d.status === 'open');
        const budgets = getData('budgets') || [];
        const pendingBudgets = budgets.filter(b => b.status === 'pending').length;
        const catCount = {};
        pros.forEach(p => p.categories.forEach(c => catCount[c] = (catCount[c] || 0) + 1));
        const topCats = Object.entries(catCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
        content.innerHTML = `
      <div class="page-header"><h2>Dashboard</h2><p>Visão geral da plataforma</p></div>
      <div class="metrics">
        <div class="metric-card"><div class="metric-icon"><i class="fas fa-hard-hat"></i></div><div class="metric-value">${pros.length}</div><div class="metric-label">Profissionais</div></div>
        <div class="metric-card"><div class="metric-icon"><i class="fas fa-check"></i></div><div class="metric-value">${approved.length}</div><div class="metric-label">Aprovados</div></div>
        <div class="metric-card"><div class="metric-icon" style="background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.3)"><i class="fas fa-clock" style="color:var(--gold)"></i></div><div class="metric-value" style="color:var(--gold)">${pending.length}</div><div class="metric-label">Pendentes</div></div>
        <div class="metric-card"><div class="metric-icon"><i class="fas fa-users"></i></div><div class="metric-value">${clients.length}</div><div class="metric-label">Clientes</div></div>
        <div class="metric-card"><div class="metric-icon"><i class="fas fa-clipboard-list"></i></div><div class="metric-value">${openDemands.length}</div><div class="metric-label">Demandas abertas</div></div>
        <div class="metric-card"><div class="metric-icon" style="background:rgba(16,185,129,0.1);border-color:rgba(16,185,129,0.2)"><i class="fas fa-envelope" style="color:var(--green)"></i></div><div class="metric-value" style="color:var(--green)">${budgets.length}</div><div class="metric-label">Orçamentos</div></div>
        <div class="metric-card"><div class="metric-icon" style="background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.3)"><i class="fas fa-clock" style="color:var(--gold)"></i></div><div class="metric-value" style="color:var(--gold)">${pendingBudgets}</div><div class="metric-label">Orç. pendentes</div></div>
        <div class="metric-card"><div class="metric-icon" style="background:rgba(239,68,68,0.1);border-color:rgba(239,68,68,0.3)"><i class="fas fa-flag" style="color:var(--red)"></i></div><div class="metric-value" style="color:var(--red)">${reports.length}</div><div class="metric-label">Denúncias</div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
        <div class="card-box">
          <h3>Categorias mais cadastradas</h3>
          ${topCats.map(([cat, n]) => `<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)"><span>${cat}</span><span class="badge badge-basic">${n} profissionais</span></div>`).join('')}
        </div>
        <div class="card-box">
          <h3>Acesso rápido</h3>
          ${pending.length ? `<div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:8px;padding:14px;margin-bottom:12px"><div style="color:var(--gold);font-weight:700;margin-bottom:6px"><i class="fas fa-exclamation-triangle"></i> ${pending.length} perfil${pending.length > 1 ? 'is' : ''} aguardando aprovação</div><button class="btn btn-gold btn-sm" onclick="adminTab('pending')">Revisar agora</button></div>` : '<div style="color:var(--green);padding:14px;background:rgba(16,185,129,0.1);border-radius:8px;border:1px solid rgba(16,185,129,0.2)"><i class="fas fa-check-circle"></i> Nenhum perfil pendente</div>'}
          ${reports.length ? `<div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:14px"><div style="color:var(--red);font-weight:700;margin-bottom:6px"><i class="fas fa-flag"></i> ${reports.length} denúncia${reports.length > 1 ? 's' : ''} para revisar</div><button class="btn btn-danger btn-sm" onclick="adminTab('reports')">Ver denúncias</button></div>` : ''}
        </div>
      </div>
    `;
      } else if (tab === 'pending') {
        content.innerHTML = `
      <div class="page-header"><h2>Perfis Pendentes</h2><p>${pending.length} aguardando revisão</p></div>
      ${pending.length ? pending.map(p => `
        <div class="card-box" style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">
            <div>
              <div style="font-family:var(--font-main);font-weight:700;font-size:16px;margin-bottom:4px">${p.name}</div>
              <div style="color:var(--muted);font-size:13px">${p.email} | ${p.city} | ${new Date(p.createdAt).toLocaleDateString('pt-BR')}</div>
              <div style="margin-top:8px">${p.categories.map(c => `<span class="badge badge-basic" style="margin-right:4px">${c}</span>`).join('')}</div>
              ${p.desc ? `<div style="margin-top:12px;color:var(--muted);font-size:13px;line-height:1.6">${p.desc}</div>` : ''}
              ${p.phone ? `<div style="margin-top:8px;font-size:13px;color:var(--muted)"><i class="fas fa-phone"></i> ${p.phone}</div>` : ''}
            </div>
            <div class="actions">
              <button class="btn btn-success btn-sm" onclick="approvePro('${p.id}')"><i class="fas fa-check"></i> Aprovar</button>
              <button class="btn btn-danger btn-sm" onclick="openRejectModal('${p.id}')"><i class="fas fa-times"></i> Rejeitar</button>
            </div>
          </div>
        </div>
      `).join('') : '<div class="empty"><i class="fas fa-check-circle"></i><h3>Nenhum perfil pendente</h3><p>Todos os cadastros foram revisados</p></div>'}
    `;
      } else if (tab === 'professionals') {
        content.innerHTML = `
      <div class="page-header"><h2>Todos os Profissionais</h2></div>
      <div class="table-wrap">
        <div class="table-header">
          <input class="table-search" placeholder="Buscar por nome..." oninput="filterAdminTable(this.value,'pros-table')">
        </div>
        <table id="pros-table">
          <thead><tr><th>Nome</th><th>Categoria</th><th>Cidade</th><th>Nível</th><th>Status</th><th>Destaque</th><th>Ações</th></tr></thead>
          <tbody>
            ${pros.map(p => `
              <tr>
                <td><div style="font-weight:600">${p.name}</div><div style="color:var(--muted);font-size:12px">${p.email}</div></td>
                <td>${p.categories.join(', ')}</td>
                <td>${p.city}</td>
                <td>${levelBadge(p.level)}</td>
                <td><span class="status-dot ${p.status === 'approved' ? 'status-active' : p.status === 'pending' ? 'status-pending' : 'status-rejected'}"></span>${p.status === 'approved' ? 'Aprovado' : p.status === 'pending' ? 'Pendente' : 'Rejeitado'}</td>
                <td>${p.destaque ? '<span class="badge badge-destaque"><i class="fas fa-star"></i> Sim</span>' : 'Não'}</td>
                <td class="actions">
                  ${p.status !== 'approved' ? `<button class="btn btn-success btn-sm" onclick="approvePro('${p.id}')">Aprovar</button>` : ''}
                  ${p.status === 'approved' ? `<button class="btn btn-ghost btn-sm" onclick="toggleDestaque('${p.id}')">${p.destaque ? 'Rem. destaque' : 'Destacar'}</button>` : ''}
                  <button class="btn btn-ghost btn-sm" onclick="changeLevel('${p.id}')">Nível</button>
                  <button class="btn btn-danger btn-sm" onclick="deletePro('${p.id}')">Excluir</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
      } else if (tab === 'clients') {
        content.innerHTML = `
      <div class="page-header"><h2>Clientes</h2></div>
      <div class="table-wrap">
        <div class="table-header">
          <input class="table-search" placeholder="Buscar por nome..." oninput="filterAdminTable(this.value,'clients-table')">
        </div>
        <table id="clients-table">
          <thead><tr><th>Nome</th><th>E-mail</th><th>Cidade</th><th>Cadastro</th><th>Ações</th></tr></thead>
          <tbody>
            ${clients.map(c => `
              <tr>
                <td><div style="font-weight:600">${c.name}</div></td>
                <td>${c.email}</td>
                <td>${c.city}</td>
                <td>${new Date(c.createdAt).toLocaleDateString('pt-BR')}</td>
                <td class="actions"><button class="btn btn-danger btn-sm" onclick="deleteClient('${c.id}')">Excluir</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
      } else if (tab === 'demands') {
        content.innerHTML = `
      <div class="page-header"><h2>Demandas</h2></div>
      <div class="demand-grid">
        ${demands.map(d => `
          <div class="demand-card">
            <div style="display:flex;justify-content:space-between">
              <h4>${d.title}</h4>
              <span class="badge ${d.status === 'open' ? 'badge-verified' : 'badge-basic'}">${d.status === 'open' ? 'Aberta' : 'Encerrada'}</span>
            </div>
            <div style="color:var(--muted);font-size:12px;margin-bottom:6px">${d.clientName}</div>
            <p>${d.desc}</p>
            <div class="demand-meta">
              <span><i class="fas fa-tag"></i>${d.category}</span>
              <span><i class="fas fa-map-marker-alt"></i>${d.city}</span>
              <span><i class="fas fa-calendar"></i>${new Date(d.createdAt).toLocaleDateString('pt-BR')}</span>
            </div>
            <button class="btn btn-danger btn-sm" onclick="adminDeleteDemand('${d.id}')">Excluir</button>
          </div>
        `).join('')}
      </div>
    `;
      } else if (tab === 'budgets') {
        renderAdminBudgets();
      } else if (tab === 'reports') {
        content.innerHTML = `
      <div class="page-header"><h2>Denúncias</h2></div>
      ${reports.length ? reports.map(r => {
          const p = pros.find(x => x.id === r.proId);
          return `<div class="card-box" style="margin-bottom:16px">
          <div style="font-weight:700;margin-bottom:4px">Profissional: ${p ? p.name : 'Removido'}</div>
          <div style="color:var(--muted);font-size:13px;margin-bottom:10px">${r.reason}</div>
          <div style="display:flex;gap:8px">
            ${p ? `<button class="btn btn-danger btn-sm" onclick="deletePro('${r.proId}');adminTab('reports')">Remover profissional</button>` : ''}
            <button class="btn btn-ghost btn-sm" onclick="dismissReport('${r.id}')">Ignorar denúncia</button>
          </div>
        </div>`;
        }).join('') : '<div class="empty"><i class="fas fa-flag"></i><h3>Nenhuma denúncia</h3></div>'}
    `;
      } else if (tab === 'settings') {
        const syncStatus = firebaseReady ? '<span style="color:var(--green)"><i class="fas fa-check-circle"></i> Conectado</span>' : '<span style="color:var(--red)"><i class="fas fa-times-circle"></i> Offline (apenas localStorage)</span>';
        content.innerHTML = `
      <div class="page-header"><h2>Configurações</h2></div>
      <div class="card-box" style="max-width:500px">
        <h3><i class="fas fa-cloud" style="color:var(--pri-500);margin-right:8px"></i>Sincronização Firebase</h3>
        <p style="color:var(--muted);font-size:13px;margin-bottom:12px">Status: ${syncStatus}</p>
        <p style="color:var(--muted);font-size:13px;margin-bottom:12px">Os dados são salvos automaticamente na nuvem sempre que você cadastra ou altera algo. Use o botão abaixo para forçar uma sincronização manual.</p>
        <button class="btn btn-primary btn-sm" onclick="manualSync()" id="syncBtn"><i class="fas fa-sync"></i> Sincronizar agora</button>
      </div>
      <div class="card-box" style="max-width:500px">
        <h3>Acesso de teste</h3>
        <p style="color:var(--muted);font-size:13px;margin-bottom:12px">Credenciais padrão do administrador:</p>
        <div style="background:var(--surface2);border-radius:8px;padding:14px;font-size:13px">
          <div><strong>E-mail:</strong> admin@profacil.com</div>
          <div><strong>Senha:</strong> admin123</div>
        </div>
      </div>
      <div class="card-box" style="max-width:500px;margin-top:16px">
        <h3>Categorias disponíveis</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px">${CATEGORIES.map(c => `<span class="badge badge-basic">${c}</span>`).join('')}</div>
      </div>
    `;
      }
    }

function approvePro(id) {
  const pros = getData('professionals');
  const idx = pros.findIndex(p => p.id === id);
  if (idx >= 0) { pros[idx].status = 'approved'; setData('professionals', pros); addNotification(id, 'Seu perfil foi aprovado! Agora você aparece nas buscas.', 'success', 'proTab(\'profile\')'); }
  notify('Profissional aprovado!', 'success');
  adminTab('pending');
}

    function openRejectModal(id) {
      openModal(`
    <h3>Rejeitar perfil</h3>
    <div class="form-group"><label>Motivo da rejeição</label><textarea id="rejectReason" placeholder="Informe o motivo para o profissional corrigir..."></textarea></div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" onclick="rejectPro('${id}')">Rejeitar</button>
    </div>
  `);
    }

function rejectPro(id) {
  const reason = document.getElementById('rejectReason').value.trim();
  if (!reason) { notify('Informe o motivo', 'error'); return; }
  const pros = getData('professionals');
  const idx = pros.findIndex(p => p.id === id);
  if (idx >= 0) { pros[idx].status = 'rejected'; pros[idx].rejectReason = reason; setData('professionals', pros); addNotification(id, `Seu perfil foi rejeitado. Motivo: ${reason}`, 'error', 'proTab(\'profile\')'); }
  closeModal();
  notify('Perfil rejeitado', 'info');
  adminTab('pending');
}

    function toggleDestaque(id) {
      const pros = getData('professionals');
      const idx = pros.findIndex(p => p.id === id);
      if (idx >= 0) { pros[idx].destaque = !pros[idx].destaque; setData('professionals', pros); }
      notify('Status de destaque atualizado', 'success');
      adminTab('professionals');
    }

    function changeLevel(id) {
      openModal(`
    <h3>Alterar nível do perfil</h3>
    <div class="form-group"><label>Nível</label>
      <select id="newLevel">
        <option value="basic">Básico</option>
        <option value="verified">Verificado</option>
        <option value="premium">Premium</option>
      </select>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="saveLevel('${id}')">Salvar</button>
    </div>
  `);
    }

    function saveLevel(id) {
      const level = document.getElementById('newLevel').value;
      const pros = getData('professionals');
      const idx = pros.findIndex(p => p.id === id);
      if (idx >= 0) { pros[idx].level = level; setData('professionals', pros); }
      closeModal();
      notify('Nível atualizado', 'success');
      adminTab('professionals');
    }

    function deletePro(id) {
      if (!confirm('Excluir este profissional?')) return;
      setData('professionals', getData('professionals').filter(p => p.id !== id));
      notify('Profissional excluído', 'info');
      adminTab('professionals');
    }

    function deleteClient(id) {
      if (!confirm('Excluir este cliente?')) return;
      setData('clients', getData('clients').filter(c => c.id !== id));
      notify('Cliente excluído', 'info');
      adminTab('clients');
    }

    function adminDeleteDemand(id) {
      if (!confirm('Excluir esta demanda?')) return;
      setData('demands', getData('demands').filter(d => d.id !== id));
      notify('Demanda excluída', 'info');
      adminTab('demands');
    }

    function dismissReport(id) {
      setData('reports', getData('reports').filter(r => r.id !== id));
      notify('Denúncia ignorada', 'info');
      adminTab('reports');
    }

    function filterAdminTable(q, tableId) {
      const rows = document.querySelectorAll(`#${tableId} tbody tr`);
      rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
      });
    }

    // ============================================================
    // MODAL
    // ============================================================
    function openModal(html) {
      document.getElementById('modalContent').innerHTML = html;
      document.getElementById('modalOverlay').classList.remove('hidden');
    }

    function closeModal(e) {
      if (!e || e.target === document.getElementById('modalOverlay')) {
        document.getElementById('modalOverlay').classList.add('hidden');
      }
    }

    // ============================================================
    // NOTIFICATIONS
    // ============================================================
function notify(msg, type = 'info') {
  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
  const color = type === 'success' ? 'var(--green)' : type === 'error' ? 'var(--red)' : 'var(--pri-500)';
  const el = document.createElement('div');
  el.className = `notif-item ${type}`;
  el.innerHTML = `<i class="fas ${icon}" style="color:${color}"></i> ${msg}`;
  document.getElementById('notifContainer').appendChild(el);
  setTimeout(() => { el.classList.add('fade-out'); setTimeout(() => el.remove(), 300); }, 3700);
}
