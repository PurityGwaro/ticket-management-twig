const DEMO_USER = {
    email: 'demo@test.com',
    password: 'password123',
    name: 'Demo User'
};

function isAuthenticated() {
    const currentUser = localStorage.getItem('Tickify_current_user');
    return currentUser !== null;
}

function getCurrentUser() {
    const userStr = localStorage.getItem('Tickify_current_user');
    return userStr ? JSON.parse(userStr) : null;
}

function getUsers() {
    const usersStr = localStorage.getItem('Tickify_users');
    return usersStr ? JSON.parse(usersStr) : [];
}

function saveUsers(users) {
    localStorage.setItem('Tickify_users', JSON.stringify(users));
}

function setCurrentUser(user) {
    localStorage.setItem('Tickify_current_user', JSON.stringify(user));
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (email === DEMO_USER.email && password === DEMO_USER.password) {
        const demoUserData = {
            id: 'demo',
            email: DEMO_USER.email,
            name: DEMO_USER.name,
            isDemo: true
        };
        setCurrentUser(demoUserData);
        showToast('Login successful! Welcome back!', 'success');
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 500);
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        showToast('No user found with this email or password', 'error');
        return;
    }

    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;
    setCurrentUser(userWithoutPassword);
    
    showToast('Login successful! Welcome back!', 'success');
    setTimeout(() => {
        window.location.href = '/dashboard';
    }, 500);
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    const terms = document.getElementById('signup-terms').checked;

    if (!terms) {
        showToast('You must agree to the terms and conditions', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    const users = getUsers();
    const userExists = users.some(u => u.email === email);

    if (userExists) {
        showToast('User with this email already exists', 'error');
        return;
    }

    const newUser = {
        id: generateUUID(),
        email,
        password,
        name,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    setCurrentUser(userWithoutPassword);

    showToast('Signup successful! Welcome!', 'success');
    setTimeout(() => {
        window.location.href = '/dashboard';
    }, 500);
}

function handleLogout() {
    localStorage.removeItem('Tickify_current_user');
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = '/';
    }, 500);
}
