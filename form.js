document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const userField = document.getElementById('username').value;
    const passField = document.getElementById('password').value;

    // Simple validation logic
    if (userField === 'admin' && passField === 'admin123') {
        alert('Login Successful! Welcome back.');
        // window.location.href = 'dashboard.html'; // Redirect here
    } else {
        alert('Invalid credentials. Please use the demo credentials provided below.');
    }
});