"use strict";
function getSafeRedirect() {
    const params = new URLSearchParams(window.location.search);
    const target = params.get('redirect') || 'shop.html';
    // Allow only simple relative page names inside /pages/
    if (/^[a-zA-Z0-9_-]+\.html(\?.*)?$/.test(target)) {
        return target;
    }
    return 'shop.html';
}
function showAuthMessage(message, isError = true) {
    const box = document.getElementById('auth-message');
    if (!box)
        return;
    box.textContent = message;
    box.className = `auth-message ${isError ? 'error' : 'success'}`;
    box.style.display = 'block';
}
function getGuestPayload() {
    const guestCart = Cart.getLocalItems().map((item) => ({
        id: item.id,
        productId: item.productId,
        size: item.size,
        quantity: item.quantity
    }));
    const guestWishlist = Wishlist.getLocalItems().map((item) => item.id || item._id);
    return { guestCart, guestWishlist };
}
function initPasswordToggle() {
    document.querySelectorAll('.toggle-password-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target || 'password';
            const input = document.getElementById(targetId);
            if (!input)
                return;
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            btn.textContent = show ? 'Hide' : 'Show';
        });
    });
}
document.addEventListener('DOMContentLoaded', async () => {
    initPasswordToggle();
    await dhwaniReady;
    const redirectTarget = getSafeRedirect();
    if (Auth.isLoggedIn()) {
        window.location.href = redirectTarget;
        return;
    }
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Signing in...';
            }
            try {
                const { guestCart, guestWishlist } = getGuestPayload();
                const data = await apiFetch('/api/auth/login', {
                    method: 'POST',
                    body: JSON.stringify({ email, password, guestCart, guestWishlist })
                });
                Auth.setUser(data.user);
                Cart.saveLocal([]);
                Wishlist.saveLocal([]);
                await Promise.all([Cart.syncFromServer(), Wishlist.syncFromServer()]);
                showAuthMessage('Welcome back! Redirecting...', false);
                window.location.href = redirectTarget;
            }
            catch (err) {
                showAuthMessage(err.message || 'Invalid email or password.');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Login';
                }
            }
        });
    }
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = signupForm.querySelector('button[type="submit"]');
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Creating account...';
            }
            try {
                const { guestCart, guestWishlist } = getGuestPayload();
                const data = await apiFetch('/api/auth/signup', {
                    method: 'POST',
                    body: JSON.stringify({ name, email, password, guestCart, guestWishlist })
                });
                Auth.setUser(data.user);
                Cart.saveLocal([]);
                Wishlist.saveLocal([]);
                await Promise.all([Cart.syncFromServer(), Wishlist.syncFromServer()]);
                showAuthMessage('Account created! Redirecting...', false);
                window.location.href = redirectTarget;
            }
            catch (err) {
                showAuthMessage(err.message || 'Could not create account.');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Sign Up';
                }
            }
        });
    }
});
