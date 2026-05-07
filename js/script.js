// 1. Heavy-Duty Theme Switcher
const themeBtn = document.querySelector('#theme-toggle');
const root = document.documentElement;

themeBtn.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('puneet-theme', nextTheme);
});

// Load Preference
const savedTheme = localStorage.getItem('puneet-theme');
if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
    themeBtn.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

// 2. Infinite Testimonial Loop Logic
const marquee = document.getElementById('infinite-scroll');
marquee.innerHTML += marquee.innerHTML; // Duplicating for seamless loop

// 3. Lead Generation with Google Sheet API
const scriptURL = 'YOUR_APPS_SCRIPT_URL';
const form = document.forms['leadForm'];

form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn');
    btn.innerHTML = 'SYNCING LEAD... <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(response => {
            alert('Success! Puneet Tripathi ji will contact you soon.');
            form.reset();
            btn.innerHTML = 'SEND TO PUNEET <i class="fas fa-paper-plane"></i>';
            btn.disabled = false;
        })
        .catch(error => {
            console.error('Error!', error.message);
            alert('Error connecting to Server.');
            btn.disabled = false;
        });
});