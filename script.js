const form = document.getElementById('form');
const list = document.getElementById('list');
const search = document.getElementById('search');

let entries = JSON.parse(localStorage.getItem('entries')) || [];

function save() {
  localStorage.setItem('entries', JSON.stringify(entries));
}

function esc(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function render() {
  const q = search.value.trim().toLowerCase();

  // نفلتر: نسيب بس التسجيلات اللي فيها الكلمة
  const shown = entries.filter(function (e) {
    return (e.subject + e.learned + e.notes).toLowerCase().includes(q);
  });

  if (shown.length === 0) {
    list.innerHTML = '<p>مفيش تسجيلات.</p>';
    return;
  }

  list.innerHTML = '';
  for (const e of shown) {
    list.innerHTML += `
      <div class="entry">
        <h3>${esc(e.subject)} <small>${e.date}</small></h3>
        <p>${esc(e.learned)}</p>
        ${e.notes ? `<p>📝 ${esc(e.notes)}</p>` : ''}
        <button class="del" data-id="${e.id}">حذف</button>
      </div>`;
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const entry = {
    id: Date.now(), // رقم مميز لكل تسجيل
    subject: document.getElementById('subject').value,
    learned: document.getElementById('learned').value,
    notes: document.getElementById('notes').value,
    date: new Date().toLocaleDateString('ar-EG'),
  };

  entries.unshift(entry);
  save();
  render();
  form.reset();
});

// الحذف: بنسمع على الـ list كلها ونشوف الزرار اللي اتضغط
list.addEventListener('click', function (event) {
  if (!event.target.classList.contains('del')) return;

  const id = Number(event.target.dataset.id);
  if (!confirm('متأكد إنك عايز تحذف التسجيل ده؟')) return;

  entries = entries.filter(function (e) {
    return e.id !== id;
  });
  save();
  render();
});

// البحث: كل حرف تكتبه يعيد الرسم
search.addEventListener('input', render);

render();