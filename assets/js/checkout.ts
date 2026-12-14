declare const Razorpay: any;
declare const dhwaniReady: Promise<void>;
declare const Auth: {
  user: { id: string; name: string; email: string } | null;
  isLoggedIn(): boolean;
};
declare const Cart: {
  getItems(): any[];
  getTotal(): number;
  syncFromServer(): Promise<any[]>;
};
declare function apiFetch(path: string, options?: RequestInit): Promise<any>;
declare function formatPrice(price: number): string;
declare function escapeHtml(text: unknown): string;
declare function showToast(message: string, type?: 'success' | 'error' | 'info'): void;

const CHECKOUT_FREE_SHIPPING_MIN = 1999;
const CHECKOUT_SHIPPING_FEE = 99;

function showCheckoutError(message: string): void {
  const box = document.getElementById('checkout-error');
  if (!box) return;
  box.textContent = message;
  box.style.display = message ? 'block' : 'none';
}

function renderCheckoutSummary(): void {
  const summaryEl = document.getElementById('checkout-summary-items');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const shippingEl = document.getElementById('checkout-shipping');
  const totalEl = document.getElementById('checkout-total');
  const payBtn = document.getElementById('pay-now-btn') as HTMLButtonElement | null;

  const items = Cart.getItems();
  if (items.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const subtotal = Cart.getTotal();
  const shipping = subtotal >= CHECKOUT_FREE_SHIPPING_MIN ? 0 : CHECKOUT_SHIPPING_FEE;
  const total = subtotal + shipping;

  if (summaryEl) {
    summaryEl.innerHTML = items
      .map(
        (item) => `
      <div class="checkout-item-row">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="checkout-item-thumb">
        <div class="checkout-item-meta">
          <p class="checkout-item-name">${escapeHtml(item.name)}</p>
          <p class="checkout-item-sub">Size: ${escapeHtml(item.size)} &middot; Qty: ${item.quantity}</p>
        </div>
        <span class="checkout-item-price">${formatPrice(item.price * item.quantity)}</span>
      </div>
    `
      )
      .join('');
  }

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (payBtn) payBtn.textContent = `Pay ${formatPrice(total)} Securely`;
}

function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('.copy-demo-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || '';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}"`, 'success');
      } catch {
        showToast(value, 'info');
      }
    });
  });
}

async function completeOrderVerification(
  orderId: string,
  payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }
): Promise<void> {
  const verified = await apiFetch('/api/orders/verify-payment', {
    method: 'POST',
    body: JSON.stringify({ orderId, ...payload })
  });
  await Cart.syncFromServer();
  window.location.href = `orders.html?placed=${encodeURIComponent(verified.orderNumber)}`;
}

function openBuiltInPaymentModal(
  orderPayload: any,
  onResetButton: () => void
): void {
  const existing = document.getElementById('dhwani-pay-modal');
  if (existing) existing.remove();

  let activeMethod: 'upi' | 'card' | 'netbanking' = 'upi';
  const formattedTotal = formatPrice(orderPayload.totalAmount);

  const backdrop = document.createElement('div');
  backdrop.id = 'dhwani-pay-modal';
  backdrop.className = 'pay-modal-backdrop';
  backdrop.innerHTML = `
    <div class="pay-modal" role="dialog" aria-modal="true" aria-labelledby="pay-modal-title">
      <div class="pay-modal-header">
        <div>
          <span class="pay-test-pill">Sandbox Test Mode</span>
          <h2 id="pay-modal-title">Dhwani Secure Pay</h2>
          <p class="pay-order-ref">${escapeHtml(orderPayload.orderNumber)} &middot; ${escapeHtml(orderPayload.prefill?.email || '')}</p>
        </div>
        <div class="pay-header-right">
          <span class="pay-amount-display">${formattedTotal}</span>
          <button type="button" class="modal-close-btn pay-close-btn" aria-label="Close payment modal">&times;</button>
        </div>
      </div>

      <div class="pay-tabs" role="tablist">
        <button type="button" class="pay-tab active" data-method="upi">UPI</button>
        <button type="button" class="pay-tab" data-method="card">Card</button>
        <button type="button" class="pay-tab" data-method="netbanking">Netbanking</button>
      </div>

      <div id="pay-modal-error" class="auth-message error" style="display:none; margin: 1rem 1.5rem 0;"></div>

      <form id="pay-modal-form" class="pay-modal-body">
        <div class="pay-method-panel" data-panel="upi">
          <div class="form-group">
            <label for="sim-upi">UPI ID / VPA</label>
            <input type="text" id="sim-upi" value="success@dhwani" placeholder="success@dhwani">
            <small class="form-hint">Use <code>success@dhwani</code> to approve or <code>fail@dhwani</code> to test declined payment.</small>
          </div>
        </div>

        <div class="pay-method-panel" data-panel="card" style="display:none">
          <div class="form-group">
            <label for="sim-card-number">Card Number</label>
            <input type="text" id="sim-card-number" value="4111 1111 1111 1111" maxlength="23" placeholder="4111 1111 1111 1111">
          </div>
          <div class="checkout-form-row">
            <div class="form-group">
              <label for="sim-card-expiry">Expiry (MM/YY)</label>
              <input type="text" id="sim-card-expiry" value="12/29" maxlength="5">
            </div>
            <div class="form-group">
              <label for="sim-card-cvv">CVV</label>
              <input type="password" id="sim-card-cvv" value="123" maxlength="4">
            </div>
          </div>
          <small class="form-hint">Cards ending in <code>0000</code> simulate a bank decline.</small>
        </div>

        <div class="pay-method-panel" data-panel="netbanking" style="display:none">
          <div class="form-group">
            <label for="sim-bank">Select Bank</label>
            <select id="sim-bank" class="shop-sort-select" style="width:100%">
              <option value="HDFC Bank">HDFC Bank (Test)</option>
              <option value="ICICI Bank">ICICI Bank (Test)</option>
              <option value="State Bank of India">State Bank of India (Test)</option>
              <option value="Axis Bank">Axis Bank (Test)</option>
            </select>
          </div>
        </div>

        <button type="submit" class="btn btn-primary checkout-pay-btn" id="sim-confirm-btn">
          Confirm &amp; Pay ${formattedTotal}
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const errorEl = document.getElementById('pay-modal-error');
  const setModalError = (msg: string) => {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.style.display = msg ? 'block' : 'none';
  };

  const closeAndReset = () => {
    backdrop.remove();
    onResetButton();
  };

  backdrop.querySelector('.pay-close-btn')?.addEventListener('click', closeAndReset);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAndReset();
  });

  backdrop.querySelectorAll<HTMLButtonElement>('.pay-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeMethod = (tab.dataset.method as 'upi' | 'card' | 'netbanking') || 'upi';
      setModalError('');
      backdrop.querySelectorAll('.pay-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      backdrop.querySelectorAll<HTMLElement>('.pay-method-panel').forEach((panel) => {
        panel.style.display = panel.dataset.panel === activeMethod ? 'block' : 'none';
      });
    });
  });

  const modalForm = document.getElementById('pay-modal-form') as HTMLFormElement | null;
  const confirmBtn = document.getElementById('sim-confirm-btn') as HTMLButtonElement | null;

  modalForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    setModalError('');
    if (confirmBtn) {
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Authorizing with test bank...';
    }

    try {
      await new Promise((r) => setTimeout(r, 900));

      const upiId = (document.getElementById('sim-upi') as HTMLInputElement | null)?.value.trim();
      const cardNumber = (document.getElementById('sim-card-number') as HTMLInputElement | null)?.value.trim();
      const bankName = (document.getElementById('sim-bank') as HTMLSelectElement | null)?.value;

      const authResp = await apiFetch('/api/orders/sandbox-authorize', {
        method: 'POST',
        body: JSON.stringify({
          orderId: orderPayload.orderId,
          method: activeMethod,
          upiId,
          cardNumber,
          bankName
        })
      });

      if (confirmBtn) confirmBtn.textContent = 'Verifying payment signature...';
      await completeOrderVerification(orderPayload.orderId, authResp);
    } catch (err: any) {
      setModalError(err.message || 'Payment failed. Please try again.');
      if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = `Confirm & Pay ${formattedTotal}`;
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  initCopyButtons();
  await dhwaniReady;

  if (!Auth.isLoggedIn()) {
    window.location.href = 'login.html?redirect=checkout.html';
    return;
  }

  await Cart.syncFromServer();
  renderCheckoutSummary();

  const nameInput = document.getElementById('fullName') as HTMLInputElement | null;
  if (nameInput && !nameInput.value && Auth.user?.name) {
    nameInput.value = Auth.user.name;
  }

  const form = document.getElementById('checkout-form') as HTMLFormElement | null;
  const payBtn = document.getElementById('pay-now-btn') as HTMLButtonElement | null;

  const resetPayButton = () => {
    if (payBtn) {
      payBtn.disabled = false;
      renderCheckoutSummary();
    }
  };

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showCheckoutError('');

    const shippingAddress = {
      fullName: (document.getElementById('fullName') as HTMLInputElement).value.trim(),
      phone: (document.getElementById('phone') as HTMLInputElement).value.trim(),
      line1: (document.getElementById('line1') as HTMLInputElement).value.trim(),
      line2: (document.getElementById('line2') as HTMLInputElement).value.trim(),
      city: (document.getElementById('city') as HTMLInputElement).value.trim(),
      state: (document.getElementById('state') as HTMLInputElement).value.trim(),
      postalCode: (document.getElementById('postalCode') as HTMLInputElement).value.trim(),
      country: 'India'
    };

    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = 'Preparing secure checkout...';
    }

    try {
      const orderPayload = await apiFetch('/api/orders/create-payment', {
        method: 'POST',
        body: JSON.stringify({ shippingAddress })
      });

      if (orderPayload.mode === 'razorpay' && typeof Razorpay !== 'undefined') {
        const rzp = new Razorpay({
          key: orderPayload.keyId,
          amount: orderPayload.amount,
          currency: orderPayload.currency,
          name: 'DHWANI',
          description: `Order ${orderPayload.orderNumber} (Test Mode)`,
          order_id: orderPayload.razorpayOrderId,
          prefill: orderPayload.prefill,
          theme: { color: '#242424' },
          handler: async (response: any) => {
            try {
              if (payBtn) payBtn.textContent = 'Verifying payment...';
              await completeOrderVerification(orderPayload.orderId, {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              });
            } catch (verifyErr: any) {
              showCheckoutError(verifyErr.message || 'Payment verification failed.');
              resetPayButton();
            }
          },
          modal: { ondismiss: resetPayButton }
        });

        rzp.on('payment.failed', (resp: any) => {
          showCheckoutError(resp?.error?.description || 'Payment failed. Please try again.');
          resetPayButton();
        });

        rzp.open();
        return;
      }

      openBuiltInPaymentModal(orderPayload, resetPayButton);
    } catch (err: any) {
      showCheckoutError(err.message || 'Unable to start payment.');
      resetPayButton();
    }
  });
});
