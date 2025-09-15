const sectionsList = document.getElementById('sectionsList');
const sectionContent = document.getElementById('sectionContent');

const data = {
  students: [],
  teachers: [],
  classes: [],
  sections: [],
  subjects: [],
  schedule: [],
  exams: [],
  grades: [],
  attendance: [],
  parents: [],
  fees: [],
  staff: [],
  payroll: [],
  library: [],
  inventory: [],
  activities: [],
  transport: [],
  reports: [],
  security: []
};

sectionsList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    const section = e.target.dataset.section;
    renderSection(section);
  }
});

function renderSection(section) {
  sectionContent.innerHTML = `<h2>${section}</h2>
  <input type="text" id="newItem" placeholder="أدخل عنصر جديد"/>
  <button onclick="addItem('${section}')">إضافة</button>
  <ul id="list${section}"></ul>`;

  const ul = document.getElementById(`list${section}`);
  data[section].forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });
}

function addItem(section) {
  const input = document.getElementById('newItem');
  const value = input.value.trim();
  if (value) {
    data[section].push(value);
    renderSection(section);
  }
}
