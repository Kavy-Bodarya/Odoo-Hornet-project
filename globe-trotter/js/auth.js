document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('auth-error');

    // Redirect to dashboard if session exists
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
        if (session) window.location.href = 'dashboard.html';
    });

    const handleAuth = async (action) => {
        const email = emailInput.value;
        const password = passwordInput.value;
        errorMsg.textContent = '';

        if (!email || !password) {
            errorMsg.textContent = 'Please enter both email and password.';
            return;
        }

        try {
            let result;
            if (action === 'login') {
                result = await supabaseClient.auth.signInWithPassword({ email, password });
            } else {
                result = await supabaseClient.auth.signUp({ email, password });
            }

            if (result.error) throw result.error;
            
            if (action === 'signup' && !result.data.session) {
                errorMsg.textContent = 'Check your email for the confirmation link.';
            } else {
                window.location.href = 'dashboard.html';
            }
        } catch (error) {
            errorMsg.textContent = error.message;
        }
    };

    document.getElementById('login-btn').addEventListener('click', () => handleAuth('login'));
    document.getElementById('signup-btn').addEventListener('click', () => handleAuth('signup'));
});
