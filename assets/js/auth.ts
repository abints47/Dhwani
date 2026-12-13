declare const dhwaniReady: Promise<void>;
declare const Auth: {
  isLoggedIn(): boolean;
  setUser(user: any): void;
};
declare const Cart: {
  getLocalItems(): any[];
  saveLocal(items: any[]): void;
  syncFromServer(): Promise<any[]>;
};
declare const Wishlist: {
  getLocalItems(): any[];
  saveLocal(items: any[]): void;
  syncFromServer(): Promise<any[]>;
};
declare function apiFetch(path: string, options?: RequestInit): Promise<any>;

function getSafeRedirect(): string {
  const params = new URLSearchParams(window.location.search);
  const target = params.get('redirect') || 'shop.html';
  // Allow only simple relative page names inside /pages/
  if (/^[a-zA-Z0-9_-]+\.html(\?.*)?$/.test(target)) {
    return target;
  }
  return 'shop.html';
}

function showAuthMessage(message: string, isError = true): void {
  const box = document.getElementById('auth-message');
  if (!box) return;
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

function initPasswordToggle(): void {
  document.querySelectorAll<HTMLButtonElement>('.toggle-password-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target || 'password';
      const input = document.getElementById(targetId) as HTMLInputElement | null;
      if (!input) return;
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

  const loginForm = document.getElementById('login-form') as HTMLFormElement | null;
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = loginForm.querySelector<HTMLButtonElement>('button[type="submit"]');
      const email = (document.getElementById('email') as HTMLInputElement).value.trim();
      const password = (document.getElementById('password') as HTMLInputElement).value;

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
      } catch (err: any) {
        showAuthMessage(err.message || 'Invalid email or password.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Login';
        }
      }
    });
  }

  const signupForm = document.getElementById('signup-form') as HTMLFormElement | null;
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = signupForm.querySelector<HTMLButtonElement>('button[type="submit"]');
      const name = (document.getElementById('name') as HTMLInputElement).value.trim();
      const email = (document.getElementById('email') as HTMLInputElement).value.trim();
      const password = (document.getElementById('password') as HTMLInputElement).value;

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
      } catch (err: any) {
        showAuthMessage(err.message || 'Could not create account.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign Up';
        }
      }
    });
  }
});
