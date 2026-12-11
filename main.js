const STORAGE_KEY = 'harcama_takipcisi_transactions_v1';

const seedTransactions = [
  { id: crypto.randomUUID(), type: 'expense', category: 'Yemek', title: 'Kahve ve atıştırmalık', amount: 120, date: '2026-12-02', note: 'Ders arasında' },
  { id: crypto.randomUUID(), type: 'income', category: 'Part-time', title: 'Hafta sonu ödeme', amount: 1800, date: '2026-12-01', note: 'Ek gelir' },
  { id: crypto.randomUUID(), type: 'expense', category: 'Ulaşım', title: 'Metro kart yükleme', amount: 200, date: '2026-12-03', note: '' },
  { id: crypto.randomUUID(), type: 'expense', category: 'Eğitim', title: 'Online kurs', amount: 350, date: '2026-12-04', note: 'Web geliştirme' },
  { id: crypto.randomUUID(), type: 'income', category: 'Aile', title: 'Aylık destek', amount: 4000, date: '2026-12-01', note: '' },
  { id: crypto.randomUUID(), type: 'expense', category: 'Sosyal', title: 'Kahve buluşması', amount: 175, date: '2026-12-05', note: 'Arkadaşlarla' },
];

const categories = ['Yemek', 'Ulaşım', 'Eğitim', 'Kira', 'Sosyal', 'Sağlık', 'Alışveriş', 'Diğer'];

const app = document.querySelector('#app');

function formatCurrency(value) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value);
}

function loadTransactions() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return seedTransactions;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : seedTransactions;
  } catch {
    return seedTransactions;
  }
}

function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

let state = {
  transactions: loadTransactions(),
  filter: 'all',
  search: '',
};

saveTransactions(state.transactions);

function getFilteredTransactions() {
  const query = state.search.trim().toLowerCase();
  return state.transactions
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .filter((tx) => (state.filter === 'all' ? true : tx.type === state.filter))
    .filter((tx) => {
      if (!query) return true;
      return [tx.title, tx.category, tx.note, tx.date].some((field) => field.toLowerCase().includes(query));
    });
}

function getSummary() {
  const income = state.transactions.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
  const expense = state.transactions.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
  const balance = income - expense;
  return { income, expense, balance };
}

function getCategoryStats() {
  const expenseTx = state.transactions.filter((tx) => tx.type === 'expense');
  const totalExpense = expenseTx.reduce((sum, tx) => sum + tx.amount, 0) || 1;
  const totals = categories.map((category) => {
    const amount = expenseTx.filter((tx) => tx.category === category).reduce((sum, tx) => sum + tx.amount, 0);
    return { category, amount, percent: Math.round((amount / totalExpense) * 100) };
  }).filter((item) => item.amount > 0);
  return totals.length ? totals : [{ category: 'Henüz harcama yok', amount: 0, percent: 0 }];
}

function render() {
  const { income, expense, balance } = getSummary();
  const visibleTransactions = getFilteredTransactions();
  const categoryStats = getCategoryStats();

  app.innerHTML = `
    <div class="shell">
      <header class="hero">
        <div>
          <span class="eyebrow">AI Destekli Web Geliştirme Projesi</span>
          <h1>Harcama Takipçisi</h1>
          <p class="hero-text">Gelir ve giderlerini ekle, LocalStorage'da sakla, kategoriye göre analiz et.</p>
        </div>
        <div class="hero-card">
          <p>Teknolojiler</p>
          <strong>HTML • CSS • JavaScript</strong>
          <span>LocalStorage ile kalıcı veri</span>
        </div>
      </header>

      <section class="summary-grid">
        <article class="card summary-card">
          <span>Toplam Gelir</span>
          <strong>${formatCurrency(income)}</strong>
        </article>
        <article class="card summary-card">
          <span>Toplam Gider</span>
          <strong>${formatCurrency(expense)}</strong>
        </article>
        <article class="card summary-card ${balance >= 0 ? 'positive' : 'negative'}">
          <span>Bakiye</span>
          <strong>${formatCurrency(balance)}</strong>
        </article>
        <article class="card summary-card">
          <span>İşlem Sayısı</span>
          <strong>${state.transactions.length}</strong>
        </article>
      </section>

      <section class="content-grid">
        <div class="card panel">
          <div class="panel-head">
            <h2>Yeni İşlem</h2>
            <p>Gelir veya gider ekle</p>
          </div>
          <form id="tx-form" class="form-grid">
            <label>
              Tür
              <select name="type" required>
                <option value="expense">Gider</option>
                <option value="income">Gelir</option>
              </select>
            </label>
            <label>
              Kategori
              <select name="category" required>
                ${categories.map((c) => `<option value="${c}">${c}</option>`).join('')}
              </select>
            </label>
            <label class="full">
              Başlık
              <input name="title" type="text" placeholder="Örn. market alışverişi" required maxlength="40" />
            </label>
            <label>
              Tutar (TL)
              <input name="amount" type="number" min="1" step="1" placeholder="250" required />
            </label>
            <label>
              Tarih
              <input name="date" type="date" required value="${new Date().toISOString().slice(0, 10)}" />
            </label>
            <label class="full">
              Not
              <textarea name="note" rows="3" placeholder="İsteğe bağlı kısa açıklama"></textarea>
            </label>
            <button class="btn primary full" type="submit">İşlemi Ekle</button>
          </form>
        </div>

        <div class="card panel">
          <div class="panel-head">
            <h2>Filtreler</h2>
            <p>Kayıtları ara ve süz</p>
          </div>
          <div class="filters">
            <div class="segmented" role="tablist" aria-label="İşlem filtresi">
              ${[
                { id: 'all', label: 'Tümü' },
                { id: 'income', label: 'Gelir' },
                { id: 'expense', label: 'Gider' },
              ].map(({ id, label }) => `<button type="button" class="seg-btn ${state.filter === id ? 'active' : ''}" data-filter="${id}">${label}</button>`).join('')}
            </div>
            <label class="search-box">
              Ara
              <input id="search-input" type="search" placeholder="Başlık, kategori, not..." value="${state.search}" />
            </label>
          </div>

          <div class="panel-head mt-24">
            <h2>Kategori Dağılımı</h2>
            <p>Giderlerin yoğunlaştığı alanlar</p>
          </div>
          <div class="category-list">
            ${categoryStats.map((item) => `
              <div class="category-item">
                <div class="category-row">
                  <span>${item.category}</span>
                  <strong>${formatCurrency(item.amount)}</strong>
                </div>
                <div class="bar"><span style="width:${item.percent}%"></span></div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="card panel transactions-panel">
        <div class="panel-head">
          <h2>İşlem Listesi</h2>
          <p>${visibleTransactions.length} kayıt gösteriliyor</p>
        </div>
        <div id="transaction-list" class="transaction-list">
          ${visibleTransactions.length ? visibleTransactions.map((tx) => `
            <article class="transaction ${tx.type}">
              <div>
                <div class="transaction-top">
                  <strong>${tx.title}</strong>
                  <span class="pill ${tx.type}">${tx.type === 'income' ? 'Gelir' : 'Gider'}</span>
                </div>
                <p>${tx.category} • ${tx.date}${tx.note ? ` • ${tx.note}` : ''}</p>
              </div>
              <div class="transaction-end">
                <strong>${tx.type === 'income' ? '+' : '-'}${formatCurrency(tx.amount)}</strong>
                <button class="icon-btn" data-delete="${tx.id}" aria-label="Sil">Sil</button>
              </div>
            </article>
          `).join('') : '<p class="empty">Filtreye uygun kayıt bulunamadı.</p>'}
        </div>
      </section>

      <footer class="footer-note">
        <p>Yapay zeka desteği: fikir planlama, metin düzenleme, kod iskeleti ve test kontrolü için kullanıldı.</p>
      </footer>
    </div>
  `;

  bindEvents();
}

function bindEvents() {
  const form = document.querySelector('#tx-form');
  const searchInput = document.querySelector('#search-input');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const deleteButtons = document.querySelectorAll('[data-delete]');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const transaction = {
      id: crypto.randomUUID(),
      type: formData.get('type'),
      category: formData.get('category'),
      title: String(formData.get('title')).trim(),
      amount: Number(formData.get('amount')),
      date: String(formData.get('date')),
      note: String(formData.get('note')).trim(),
    };

    if (!transaction.title || !transaction.amount || !transaction.date) return;

    state.transactions = [transaction, ...state.transactions];
    saveTransactions(state.transactions);
    form.reset();
    form.querySelector('input[name="date"]').value = new Date().toISOString().slice(0, 10);
    render();
  });

  searchInput?.addEventListener('input', (event) => {
    state.search = event.target.value;
    render();
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.filter = button.dataset.filter;
      render();
    });
  });

  deleteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.delete;
      state.transactions = state.transactions.filter((tx) => tx.id !== id);
      saveTransactions(state.transactions);
      render();
    });
  });
}

render();
