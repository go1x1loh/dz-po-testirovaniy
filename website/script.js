// Simulated database
let users = [];
let notes = {};
let clickCount = 0;
let dateThirteenClicks = 0;

// Баг 1: Символ подчеркивания в логине
function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    if (username.includes('_')) {
        // Намеренно ломаем сайт при наличии underscore
        document.body.innerHTML = document.body.innerHTML.split('').reverse().join('');
        return;
    }

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        showWorkspace(username);
    } else {
        alert('Invalid credentials');
    }
}

// Баг 2: Счетчик кликов по числу 13
document.addEventListener('DOMContentLoaded', () => {
    const datePicker = document.getElementById('date-picker');
    const clickCounter = document.getElementById('click-counter');
    
    datePicker.addEventListener('change', (e) => {
        const selectedDate = new Date(e.target.value);
        if (selectedDate.getDate() === 13) {
            clickCounter.classList.remove('hidden');
            dateThirteenClicks++;
            clickCounter.querySelector('span').textContent = dateThirteenClicks;
            
            if (dateThirteenClicks === 13) {
                // Намеренно добавляем глючную анимацию
                document.querySelectorAll('*').forEach(element => {
                    element.classList.add('glitch');
                });
            }
        }
    });
});

// Баг 3: Счетчик кликов и зеркальное отражение
document.addEventListener('DOMContentLoaded', () => {
    const countButton = document.getElementById('count-button');
    const countDisplay = document.getElementById('click-count');
    
    countButton.addEventListener('click', () => {
        clickCount++;
        countDisplay.textContent = clickCount;
        
        if (clickCount === 66) {
            // Намеренно отражаем весь контент
            document.body.classList.add('mirror');
        }
    });
});

// Баг 4: Заметки и специальные символы
function saveNote() {
    const noteContent = document.getElementById('note-area').value;
    const currentUser = document.getElementById('user-display').textContent;
    
    if (noteContent.includes('⚡')) {
        // Намеренно удаляем все заметки при использовании символа молнии
        document.getElementById('notes-list').innerHTML = '';
        notes = {};
        return;
    }

    if (!notes[currentUser]) {
        notes[currentUser] = [];
    }
    
    notes[currentUser].push(noteContent);
    updateNotesList(currentUser);
}

// Баг 5: Регистрация с определенной длиной пароля
function register() {
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;

    if (password.length === 7) {
        // Намеренно регистрируем пользователя с обратным именем
        const reversedUsername = username.split('').reverse().join('');
        users.push({ username: reversedUsername, password });
        alert('Registration successful! But something strange happened to your username...');
        return;
    }

    if (username && password) {
        users.push({ username, password });
        alert('Registration successful!');
    }
}

function showWorkspace(username) {
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('workspace').classList.remove('hidden');
    document.getElementById('user-display').textContent = username;
}

function updateNotesList(username) {
    const notesList = document.getElementById('notes-list');
    notesList.innerHTML = '';
    
    if (notes[username]) {
        notes[username].forEach((note, index) => {
            const noteElement = document.createElement('div');
            noteElement.textContent = `Note ${index + 1}: ${note}`;
            notesList.appendChild(noteElement);
        });
    }
}

function logout() {
    document.getElementById('workspace').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
}
