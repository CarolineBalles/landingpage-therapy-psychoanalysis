AOS.init({
      duration: 800,
      once: true,
      offset: 100
});

if (!localStorage.getItem('cookiesAccepted')) {
      document.getElementById('cookieConsent').style.display = 'block';
}

function acceptCookies() {
      localStorage.setItem('cookiesAccepted', 'true');
      document.getElementById('cookieConsent').style.display = 'none';
}