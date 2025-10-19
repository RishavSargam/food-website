// Smooth scroll for nav links
document.querySelectorAll('a.nav-link').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });
});

// Navbar shadow on scroll
const navbar = document.getElementById('mainNavbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-sm', 'bg-white');
  } else {
    navbar.classList.remove('shadow-sm');
  }
});

// Postcode check demo
const postcodeForm = document.getElementById('postcodeForm');
postcodeForm.addEventListener('submit', e => {
  e.preventDefault();
  const val = document.getElementById('postcode').value.trim();
  if(!val) return alert('Please enter a postcode');
  if(/^\d{6}$/.test(val)) alert('Delivery available in your area via GreenFarm!');
  else alert('Sorry — delivery not available. Try another postcode.');
});

// Subscribe demo
const subscribeForm = document.getElementById('subscribeForm');
subscribeForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('subscribeEmail').value.trim();
  if(!email) return alert('Please enter an email');
  if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
    alert('Thanks! Check your email for the GreenFarm coupon code.');
    document.getElementById('subscribeEmail').value = '';
  } else alert('Please enter a valid email address');
});

// Simple Cart demo
let cartCount = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    document.querySelector('.btn-primary').textContent = `Cart (${cartCount})`;
    btn.textContent = 'Added';
    btn.disabled = true;
    setTimeout(()=>{ btn.textContent='Add'; btn.disabled=false }, 1200);
  });
});
