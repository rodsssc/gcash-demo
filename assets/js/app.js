// GCash Cash Management System — Static UI JS

// ── SIDEBAR ACTIVE STATE ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes(currentPath) && currentPath !== '') {
            link.classList.add('active');
        }
    });

    // Mobile sidebar toggle
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    }

    // Auto-format amount inputs
    document.querySelectorAll('.amount-input').forEach(input => {
        input.addEventListener('input', function() {
            let val = this.value.replace(/[^0-9.]/g, '');
            this.value = val;
            const display = document.getElementById('amountDisplay');
            if (display) {
                display.textContent = val ? '₱ ' + parseFloat(val).toLocaleString('en-PH', { minimumFractionDigits: 2 }) : '₱ 0.00';
            }
        });
    });

    // Transaction form submit (demo)
    document.querySelectorAll('.txn-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = form.querySelector('[type=submit]');
            const originalText = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = originalText;
                showToast('Transaction recorded successfully!', 'success');
            }, 1600);
        });
    });

    // Confirm modal triggers
    document.querySelectorAll('[data-confirm]').forEach(btn => {
        btn.addEventListener('click', function() {
            const msg = this.getAttribute('data-confirm');
            if (confirm(msg)) {
                showToast('Action completed.', 'success');
            }
        });
    });
});

// ── TOAST NOTIFICATION ────────────────────────────────────────
function showToast(message, type = 'success') {
    const id = 'toast-' + Date.now();
    const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
    const color = type === 'success' ? '#00c853' : type === 'error' ? '#ff3b30' : '#007aff';
    const toast = document.createElement('div');
    toast.id = id;
    toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:white; border-left:4px solid ${color};
    border-radius:10px; padding:14px 18px;
    box-shadow:0 8px 24px rgba(0,0,0,0.14);
    display:flex; align-items:center; gap:12px;
    font-family:'Plus Jakarta Sans',sans-serif;
    font-size:13.5px; font-weight:600;
    animation: slideIn 0.25s ease;
    max-width: 320px;
  `;
    toast.innerHTML = `
    <span style="color:${color};font-size:16px;">${icon}</span>
    <span style="color:#1a2332;">${message}</span>
  `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        toast.style.transition = 'all 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ── DEMO DATA (static) ────────────────────────────────────────
const branches = [
    { id: 'BR001', name: 'Main Branch – Makati', balance: 125430.00, status: 'Active' },
    { id: 'BR002', name: 'Ortigas Branch', balance: 87200.50, status: 'Active' },
    { id: 'BR003', name: 'Quezon City Branch', balance: 64800.00, status: 'Active' },
    { id: 'BR004', name: 'Pasig Branch', balance: 42000.00, status: 'Inactive' },
];

const transactions = [
    { ref: 'TXN-20240501-001', type: 'Cash In', amount: 5000, number: '0917-123-4567', branch: 'Makati', status: 'Completed', date: '2024-05-01 09:12' },
    { ref: 'TXN-20240501-002', type: 'Cash Out', amount: 2500, number: '0918-234-5678', branch: 'Ortigas', status: 'Completed', date: '2024-05-01 09:45' },
    { ref: 'TXN-20240501-003', type: 'Cash In', amount: 10000, number: '0919-345-6789', branch: 'QC', status: 'Completed', date: '2024-05-01 10:02' },
    { ref: 'TXN-20240501-004', type: 'Cash Out', amount: 1500, number: '0920-456-7890', branch: 'Makati', status: 'Pending', date: '2024-05-01 10:18' },
    { ref: 'TXN-20240501-005', type: 'Cash In', amount: 3000, number: '0921-567-8901', branch: 'Pasig', status: 'Failed', date: '2024-05-01 10:35' },
];