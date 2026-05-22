document.addEventListener('DOMContentLoaded', () => {
    const SESSION_KEY = 'todoapp_current_user';
    const USERS_KEY = 'todoapp_registered_users';

    const authView = document.getElementById('auth-view');
    const todoView = document.getElementById('todo-view');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginError = document.getElementById('login-error');
    const signupError = document.getElementById('signup-error');
    const currentUserEl = document.getElementById('current-user');
    const logoutButton = document.getElementById('logout-button');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authPanels = document.querySelectorAll('.auth-panel');

    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');
    const todoCount = document.getElementById('todo-count');

    let currentUser = localStorage.getItem(SESSION_KEY) || '';
    let todos = [];
    let currentFilter = 'all';

    function loadUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        } catch {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function storageKeyForUser(username) {
        return `todos_${username}`;
    }

    function showAuth(messageEl, message) {
        if (messageEl) {
            if (message) {
                messageEl.textContent = message;
                messageEl.hidden = false;
            } else {
                messageEl.hidden = true;
            }
        }
    }

    function showLogin() {
        authView.hidden = false;
        todoView.hidden = true;
    }

    function showTodoApp(username) {
        currentUser = username;
        localStorage.setItem(SESSION_KEY, username);
        currentUserEl.textContent = username;
        authView.hidden = true;
        todoView.hidden = false;
        todos = JSON.parse(localStorage.getItem(storageKeyForUser(username)) || '[]');
        renderTodos();
    }

    function setAuthTab(tab) {
        authTabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
        authPanels.forEach((panel) => {
            const isLogin = panel.id === 'login-form';
            panel.classList.toggle('active', (tab === 'login' && isLogin) || (tab === 'signup' && !isLogin));
        });
    }

    authTabs.forEach((btn) => {
        btn.addEventListener('click', () => setAuthTab(btn.dataset.tab));
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirm = document.getElementById('signup-password-confirm').value;
        if (!username || !password) {
            showAuth(signupError, 'Username and password are required.');
            return;
        }
        if (password !== confirm) {
            showAuth(signupError, 'Passwords do not match.');
            return;
        }
        const users = loadUsers();
        if (users.some((u) => u.username === username)) {
            showAuth(signupError, 'Username already taken.');
            return;
        }
        users.push({ username, password });
        saveUsers(users);
        signupForm.reset();
        showAuth(signupError, '');
        setAuthTab('login');
        document.getElementById('login-username').value = username;
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value.trim();
        const loginPassword = document.getElementById('login-password').value;
        if (!username || !loginPassword) {
            showAuth(loginError, 'Enter username and password.');
            return;
        }
        const users = loadUsers();
        const match = users.find((u) => u.username === username && u.password === loginPassword);
        if (!match) {
            showAuth(loginError, 'Invalid username or password. Sign up first.');
            return;
        }
        showAuth(loginError, '');
        loginForm.reset();
        showTodoApp(username);
    });

    logoutButton.addEventListener('click', () => {
        if (currentUser) {
            localStorage.setItem(storageKeyForUser(currentUser), JSON.stringify(todos));
        }
        localStorage.removeItem(SESSION_KEY);
        currentUser = '';
        todos = [];
        showLogin();
    });

    function saveTodos() {
        if (!currentUser) return;
        localStorage.setItem(storageKeyForUser(currentUser), JSON.stringify(todos));
    }

    function renderTodos() {
        todoList.innerHTML = '';
        const filteredTodos = todos.filter((todo) => {
            if (currentFilter === 'active') return !todo.completed;
            if (currentFilter === 'completed') return todo.completed;
            return true;
        });

        if (filteredTodos.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'todo-item empty-state';
            empty.textContent = 'No todos yet.';
            todoList.appendChild(empty);
        }

        filteredTodos.forEach((todo) => {
            const li = document.createElement('li');
            li.className = 'todo-item' + (todo.completed ? ' completed' : '');

            const contentDiv = document.createElement('div');
            contentDiv.className = 'todo-item-content';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'todo-checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => toggleTodo(todo.id));

            const textSpan = document.createElement('span');
            textSpan.className = 'todo-text';
            textSpan.textContent = todo.text;

            contentDiv.appendChild(checkbox);
            contentDiv.appendChild(textSpan);

            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '&times;';
            deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

            li.appendChild(contentDiv);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });

        const active = todos.filter((t) => !t.completed).length;
        todoCount.textContent = `${active} item${active === 1 ? '' : 's'} left`;
    }

    function addTodo() {
        const text = todoInput.value.trim();
        if (!text) return;
        todos.push({ id: Date.now().toString(), text, completed: false });
        saveTodos();
        renderTodos();
        todoInput.value = '';
    }

    function toggleTodo(id) {
        todos = todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveTodos();
        renderTodos();
    }

    function deleteTodo(id) {
        todos = todos.filter((todo) => todo.id !== id);
        saveTodos();
        renderTodos();
    }

    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            if (btn.id === 'clearCompletedBtn') return;
            filterBtns.forEach((b) => {
                if (b.id !== 'clearCompletedBtn') b.classList.remove('active');
            });
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderTodos();
        });
    });

    clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter((t) => !t.completed);
        saveTodos();
        renderTodos();
    });

    const users = loadUsers();
    const session = localStorage.getItem(SESSION_KEY);
    if (session && users.some((u) => u.username === session)) {
        showTodoApp(session);
    } else {
        showLogin();
    }
});
