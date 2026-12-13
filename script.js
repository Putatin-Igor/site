// 1. Общие функции: тёмная тема, часы в подвале и появление секций при скролле
const themeToggle = document.querySelector('#theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem(
            'theme',
            document.body.classList.contains('dark-theme') ? 'dark' : 'light'
        );
    });
}

window.addEventListener('load', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }
});

const footerClock = document.getElementById('footer-clock');
function updateClock() {
    if (footerClock) {
        footerClock.textContent = 'Текущее время: ' + new Date().toLocaleTimeString('ru-RU');
    }
}
updateClock();
setInterval(updateClock, 1000);

const sections = document.querySelectorAll('main section');
if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach((sec) => {
        sec.classList.add('reveal');
        observer.observe(sec);
    });
}

// 2. Главная страница (index.html): приветствие, слайдер и валидация формы
const greetButton = document.querySelector('#greet-button');
if (greetButton) {
    greetButton.addEventListener('click', () => {
        alert('Добро пожаловать на сайт!');
    });
}

const slides = [
    { src: 'https://picsum.photos/seed/secarch/600/360', caption: 'Архитектура нулевого доверия (Zero Trust)' },
    { src: 'https://picsum.photos/seed/mesh/600/360', caption: 'Межсервисная маршрутизация Envoy и Istio' },
    { src: 'https://picsum.photos/seed/vault/600/360', caption: 'Управление ключами и секретами в HashiCorp Vault' }
];
const sliderImage = document.querySelector('#slider-image');
const sliderCaption = document.querySelector('#slider-caption');
const sliderPrev = document.querySelector('#slider-prev');
const sliderNext = document.querySelector('#slider-next');
let slideIndex = 0;

function renderSlide() {
    if (sliderImage && sliderCaption) {
        sliderImage.src = slides[slideIndex].src;
        sliderCaption.textContent = slides[slideIndex].caption;
    }
}

if (sliderPrev && sliderNext) {
    sliderPrev.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        renderSlide();
    });
    sliderNext.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % slides.length;
        renderSlide();
    });
    renderSlide();
}

const feedbackForm = document.querySelector('#feedback-form');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (event) => {
        const email = feedbackForm.querySelector('#email');
        const message = feedbackForm.querySelector('#message');
        const emailError = feedbackForm.querySelector('#email-error');
        const messageError = feedbackForm.querySelector('#message-error');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let isValid = true;

        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = 'Введите корректный email';
            isValid = false;
        } else {
            emailError.textContent = '';
        }

        if (message.value.trim().length < 10) {
            messageError.textContent = 'Сообщение должно содержать минимум 10 символов';
            isValid = false;
        } else {
            messageError.textContent = '';
        }

        if (!isValid) {
            event.preventDefault();
        }
    });
}

// 3. Страница «Обо мне» (about.html): показать/скрыть подробности биографии
const detailsButton = document.querySelector('#details-button');
const detailsBlock = document.querySelector('#details');
if (detailsButton && detailsBlock) {
    detailsButton.addEventListener('click', () => {
        detailsBlock.classList.toggle('hidden');
        detailsButton.textContent = detailsBlock.classList.contains('hidden')
            ? 'Показать подробности'
            : 'Скрыть подробности';
    });
}

// 4. Страница «Друзья» (friends.html): динамическое добавление друга
const addFriendBtn = document.querySelector('#add-friend-btn');
const friendFormBox = document.querySelector('#friend-form-box');
const friendNameInput = document.querySelector('#friend-name-input');
const saveFriendBtn = document.querySelector('#save-friend-btn');
const friendsList = document.querySelector('#friends-list');

if (addFriendBtn && friendFormBox && saveFriendBtn && friendsList) {
    addFriendBtn.addEventListener('click', () => {
        friendFormBox.classList.toggle('hidden');
        friendNameInput.focus();
    });

    saveFriendBtn.addEventListener('click', () => {
        const name = friendNameInput.value.trim();
        if (name !== '') {
            const li = document.createElement('li');
            li.textContent = name;
            friendsList.appendChild(li);
            friendNameInput.value = '';
        }
    });
}

// 5. Страница «Увлечения» (hobbies.html): галерея, To-Do (localStorage) и карта
const galleryMain = document.querySelector('#gallery-main');
const galleryThumbs = document.querySelectorAll('.gallery-thumb');
galleryThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
        if (galleryMain) {
            galleryMain.src = thumb.src;
            galleryMain.alt = thumb.alt;
        }
        galleryThumbs.forEach((item) => item.classList.remove('active'));
        thumb.classList.add('active');
    });
});

const todoInput = document.querySelector('#todo-input');
const todoAddBtn = document.querySelector('#todo-add-btn');
const todoList = document.querySelector('#todo-list');
let tasks = JSON.parse(localStorage.getItem('todo_tasks') || '[]');

function saveAndRenderTodos() {
    if (!todoList) return;
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
    todoList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.done ? 'todo-item done' : 'todo-item';

        const label = document.createElement('label');
        label.className = 'choice-label';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.addEventListener('change', () => {
            tasks[index].done = checkbox.checked;
            saveAndRenderTodos();
        });

        const span = document.createElement('span');
        span.textContent = task.text;
        label.appendChild(checkbox);
        label.appendChild(span);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-secondary';
        delBtn.textContent = 'Удалить';
        delBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveAndRenderTodos();
        });

        li.appendChild(label);
        li.appendChild(delBtn);
        todoList.appendChild(li);
    });
}

if (todoAddBtn && todoInput && todoList) {
    todoAddBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (text !== '') {
            tasks.push({ text, done: false });
            todoInput.value = '';
            saveAndRenderTodos();
        }
    });
    saveAndRenderTodos();
}

const interactiveMap = document.querySelector('#interactive-map');
const mapMarker = document.querySelector('#map-marker');
const mapCoords = document.querySelector('#map-coords');
if (interactiveMap && mapMarker && mapCoords) {
    interactiveMap.addEventListener('click', (event) => {
        const rect = interactiveMap.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        mapMarker.style.left = x + 'px';
        mapMarker.style.top = y + 'px';
        mapMarker.classList.remove('hidden');
        mapCoords.textContent = 'Координаты метки: X = ' + x + ' px, Y = ' + y + ' px';
    });
}

// 6. Страница «Группа» (group.html): скрытие расписания
const scheduleToggle = document.querySelector('#schedule-toggle');
const scheduleTargets = [];
const scheduleCaption = Array.from(document.querySelectorAll('table caption'))
    .find((caption) => caption.textContent.toLowerCase().includes('расписание'));

if (scheduleCaption) {
    const scheduleTable = scheduleCaption.closest('table');
    const tableWrapper = scheduleTable.closest('.table-scroll') || scheduleTable;
    const prevSibling = tableWrapper.previousElementSibling;
    if (prevSibling && prevSibling.classList.contains('table-controls')) {
        scheduleTargets.push(prevSibling);
    }
    scheduleTargets.push(tableWrapper);
} else {
    const fallbackBlock = document.querySelector('#schedule-block');
    if (fallbackBlock && (!scheduleToggle || !fallbackBlock.contains(scheduleToggle))) {
        scheduleTargets.push(fallbackBlock);
    }
}

if (scheduleToggle && scheduleTargets.length > 0) {
    const syncScheduleBtn = () => {
        const isHidden = scheduleTargets.every((el) => el.classList.contains('hidden'));
        scheduleToggle.textContent = isHidden
            ? 'Показать расписание'
            : 'Скрыть расписание';
    };

    syncScheduleBtn();
    scheduleToggle.addEventListener('click', () => {
        const shouldHide = !scheduleTargets.every((el) => el.classList.contains('hidden'));
        scheduleTargets.forEach((el) => el.classList.toggle('hidden', shouldHide));
        syncScheduleBtn();
    });
}

// 7. Профильная страница (sps.html): уровни архитектуры, фильтр, узлы и валидация
const archButtons = document.querySelectorAll('.arch-mode-btn');
const archLayers = document.querySelectorAll('.arch-layer');
const infraToggle = document.querySelector('#infra-toggle');
const infraLayer = document.querySelector('#infra-layer');

function applyArchMode(mode) {
    archButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    archLayers.forEach((layer) => {
        const levels = layer.dataset.levels || '';
        layer.classList.toggle('hidden', mode !== 'all' && !levels.includes(mode));
    });
    localStorage.setItem('sps_arch_mode', mode);
}

if (archButtons.length > 0) {
    const savedMode = localStorage.getItem('sps_arch_mode') || 'all';
    applyArchMode(savedMode);
    archButtons.forEach((btn) => {
        btn.addEventListener('click', () => applyArchMode(btn.dataset.mode));
    });
}

if (infraToggle && infraLayer) {
    infraToggle.addEventListener('click', () => {
        infraLayer.classList.toggle('hidden');
        infraToggle.textContent = infraLayer.classList.contains('hidden')
            ? 'Показать инфраструктурный слой'
            : 'Скрыть инфраструктурный слой';
    });
}

const flowNodes = document.querySelectorAll('.flow-node');
const flowDetails = document.querySelector('#flow-details');
flowNodes.forEach((node) => {
    node.addEventListener('click', () => {
        flowNodes.forEach((item) => item.classList.remove('selected'));
        node.classList.add('selected');
        if (flowDetails) {
            flowDetails.textContent = node.dataset.info || '';
        }
    });
});

const subsystemFilter = document.querySelector('#subsystem-filter');
const componentSearch = document.querySelector('#component-search');
const registryRows = document.querySelectorAll('#registry tbody tr');

function filterRegistry() {
    const selected = subsystemFilter ? subsystemFilter.value : 'all';
    const query = componentSearch ? componentSearch.value.trim().toLowerCase() : '';
    registryRows.forEach((row) => {
        const matchSub = selected === 'all' || row.dataset.subsystem === selected;
        const matchText = row.textContent.toLowerCase().includes(query);
        row.style.display = matchSub && matchText ? '' : 'none';
    });
}

if (subsystemFilter) subsystemFilter.addEventListener('change', filterRegistry);
if (componentSearch) componentSearch.addEventListener('input', filterRegistry);

const spsForm = document.querySelector('#sps-config-form');
if (spsForm) {
    spsForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nodeName = spsForm.querySelector('#node-name');
        const pollInput = spsForm.querySelector('#poll-interval');
        const statusEl = spsForm.querySelector('#sps-form-status');
        const nodePattern = /^[a-z0-9-]{3,32}$/;

        if (!nodePattern.test(nodeName.value.trim())) {
            statusEl.textContent = 'Ошибка: имя узла должно содержать 3–32 строчные латинские буквы, цифры или дефис.';
            statusEl.style.color = '#e74c3c';
            return;
        }

        const pollVal = Number(pollInput.value);
        if (Number.isNaN(pollVal) || pollVal < 100 || pollVal > 60000) {
            statusEl.textContent = 'Ошибка: период опроса должен быть в диапазоне 100–60000 мс.';
            statusEl.style.color = '#e74c3c';
            return;
        }

        localStorage.setItem('sps_last_node', nodeName.value.trim());
        statusEl.textContent = 'Конфигурация узла «' + nodeName.value.trim() + '» проверена и сохранена в localStorage.';
        statusEl.style.color = '#155724';
    });
}