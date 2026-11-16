// FeeVault – Interactive Core Scripts
document.addEventListener('DOMContentLoaded', function () {
  // Preloader removal
  var hideLoader = function () {
    var loader = document.getElementById('loader');
    if (loader && !loader.classList.contains('done')) {
      loader.classList.add('done');
    }
  };
  window.addEventListener('load', function () {
    setTimeout(hideLoader, 200);
  });
  // Fallback in case load event was already triggered
  setTimeout(hideLoader, 1000);

  // Sticky Navbar blur and elevation on scroll
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    var checkScroll = function () {
      if (window.scrollY > 15) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }

  // Auto-close mobile navbar menu when a link is clicked
  var navCollapse = document.getElementById('nav');
  if (navCollapse) {
    var navLinks = navCollapse.querySelectorAll('.nav-link, .btn');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse.classList.contains('show') && window.bootstrap) {
          var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) {
            bsCollapse.hide();
          }
        }
      });
    });
  }

  // Contact Form Submission
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(contactForm);
      var name = f.get('name') || '';
      var phone = f.get('phone') || '';
      var role = f.get('role') || 'Parent';
      var message = f.get('message') || '';

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';
      }

      setTimeout(function () {
        // Construct mailto link
        var body = 'Hello FeeVault Team,\n\n' +
          'Name: ' + name + '\n' +
          'Phone: ' + phone + '\n' +
          'I am a: ' + role + '\n\n' +
          'Message:\n' + message;

        var mailtoUrl = 'mailto:hello@feevault.com?subject=' +
          encodeURIComponent('FeeVault Enquiry from ' + name + ' (' + role + ')') +
          '&body=' + encodeURIComponent(body);

        window.location.href = mailtoUrl;

        if (submitBtn) {
          submitBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Thank you! Message opened';
          setTimeout(function () {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            contactForm.reset();
          }, 3500);
        }
      }, 600);
    });
  }

  // Track store button clicks for analytics readiness
  var storeButtons = document.querySelectorAll('.btn-store');
  storeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isPlay = btn.classList.contains('store-google-play');
      console.log('App store link clicked:', isPlay ? 'Google Play' : 'Apple App Store');
    });
  });
});
