function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function goTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function mobileMenu() {
    const links = document.querySelector('.nav-links');
    if (links.style.display === 'flex') {
      links.style.display = 'none';
    } else {
      links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:74px;left:0;right:0;background:#fff;padding:24px 6%;gap:20px;border-top:1px solid #E8EAF0;z-index:199;box-shadow:0 8px 24px rgba(24,71,194,0.10);';
    }
  }
  function openModal() {
    document.getElementById('applyModal').classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modalForm').style.display = 'block';
    document.getElementById('modalSuccess').style.display = 'none';
  }
  function openModalFromCalc() {
    const amt = document.getElementById('loan-amt').value;
    const per = parseInt(document.getElementById('loan-per').value);
    openModal();
    document.getElementById('f-amount').value = amt;
    const pMap = ['','1 Month','2 Months','3 Months','4 Months','5 Months','6 Months','7 Months','8 Months'];
    document.getElementById('f-period').value = pMap[per] || '';
  }
  function closeModal() {
    document.getElementById('applyModal').classList.remove('open');
    document.body.style.overflow = '';
  }
  function closeModalOutside(e) {
    if (e.target === document.getElementById('applyModal')) closeModal();
  }
  function submitForm() {
    const first  = document.getElementById('f-firstname').value.trim();
    const last   = document.getElementById('f-lastname').value.trim();
    const phone  = document.getElementById('f-phone').value.trim();
    const email  = document.getElementById('f-email').value.trim();
    const amount = document.getElementById('f-amount').value.trim();
    const period = document.getElementById('f-period').value;
    const idnum  = document.getElementById('f-idnum').value.trim();
    if (!first || !last || !phone || !amount) {
      alert('Please fill in your name, phone number, and loan amount to continue.');
      return;
    }
    const subject = encodeURIComponent(`MattMoney Loan Application – ${first} ${last}`);
    const body = encodeURIComponent(
      `New Loan Application\n\nName: ${first} ${last}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nSA ID: ${idnum || 'Not provided'}\nLoan Amount: R${amount}\nRepayment Period: ${period || 'Not specified'}\n\nSubmitted via mattmoney.co.za`
    );
    window.location.href = `mailto:mattmoney218@gmail.com?subject=${subject}&body=${body}`;
    document.getElementById('modalForm').style.display = 'none';
    document.getElementById('modalSuccess').style.display = 'block';
  }
  function fmt(n) { return n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function updateCalc() {
    const amount = parseInt(document.getElementById('loan-amt').value);
    const period = parseInt(document.getElementById('loan-per').value);
    document.getElementById('amt-display').textContent = amount.toLocaleString('en-ZA');
    document.getElementById('per-display').textContent = period;
    const fee = amount * 0.15, interest = amount * 0.03 * period;
    const total = amount + fee + interest, monthly = total / period;
    document.getElementById('r-principal').textContent = 'R' + fmt(amount);
    document.getElementById('r-fee').textContent       = 'R' + fmt(fee);
    document.getElementById('r-interest').textContent  = 'R' + fmt(interest);
    document.getElementById('r-monthly').textContent   = 'R' + fmt(monthly);
    document.getElementById('r-total').textContent     = 'R' + fmt(total);
    document.getElementById('r-period').textContent    = period === 1 ? '1 Month' : period + ' Months';
  }