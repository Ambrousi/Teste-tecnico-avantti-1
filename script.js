document.addEventListener('DOMContentLoaded', () => {
  function initProductCarousel(containerId, prevBtnId, nextBtnId, dotsId) {
    return new Swiper(containerId, {
      slidesPerView: 5,
      spaceBetween: 16,
      loop: false,
      navigation: {
        nextEl: nextBtnId,
        prevEl: prevBtnId,
      },
      pagination: {
        el: dotsId,
        clickable: true,
        bulletClass: 'carousel-dots__dot',
        bulletActiveClass: 'carousel-dots__dot--active',
        renderBullet: function (index, className) {
          return '<span class="' + className + '"></span>';
        }
      },
      breakpoints: {
        320: {
          slidesPerView: 2,
          spaceBetween: 12
        },
        480: {
          slidesPerView: 2,
          spaceBetween: 12
        },
        768: {
          slidesPerView: 2.8,
          spaceBetween: 16
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 16
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16
        }
      }
    });
  }

  const swiper1 = initProductCarousel('#lancamentos-container', '#lancamentos-prev', '#lancamentos-next', '#lancamentos-dots');
  const swiper2 = initProductCarousel('#lancamentos-2-container', '#lancamentos-2-prev', '#lancamentos-2-next', '#lancamentos-2-dots');


  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchResult = document.getElementById('search-result');

  if (searchBtn && searchInput && searchResult) {
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();
      if (query) {
        searchResult.textContent = `Você buscou por: '${query}'`;
        searchResult.style.display = 'block';
        console.log('Buscando por:', query);
      } else {
        searchResult.style.display = 'none';
      }
    });

    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });

    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim() === '') {
        searchResult.style.display = 'none';
      }
    });
  }

  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mainNav.classList.toggle('header__nav--open');
    });

    mainNav.addEventListener('click', (e) => {
      if (e.offsetX > 220 && e.offsetY < 50) {
        mainNav.classList.remove('header__nav--open');
      }
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        mainNav.classList.remove('header__nav--open');
      }
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterName = document.getElementById('newsletter-name');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterConsent = document.getElementById('newsletter-consent');

  if (newsletterForm && newsletterEmail) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = newsletterName ? newsletterName.value.trim() : '';
      const email = newsletterEmail.value.trim();
      const consentChecked = newsletterConsent ? newsletterConsent.checked : true;

      if (!consentChecked) {
        alert('Por favor, aceite a Política de Privacidade para continuar.');
        return;
      }

      if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(email)) {
          alert(`Obrigado ${name || ''}! E-mail cadastrado com sucesso!`);
          if (newsletterName) newsletterName.value = '';
          newsletterEmail.value = '';
          if (newsletterConsent) newsletterConsent.checked = false;
        } else {
          alert('Por favor, insira um e-mail válido.');
        }
      }
    });
  }

  const header = document.getElementById('header');
  const topBar = document.getElementById('top-bar');

  if (header && topBar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header.style.boxShadow = '0px 2px 12px rgba(0, 0, 0, 0.12)';
      } else {
        header.style.boxShadow = '0px 0px 8px 0px rgba(0, 0, 0, 0.16)';
      }
    });
  }

  document.querySelectorAll('.product-card__buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const productName = card.querySelector('.product-card__name').textContent.trim();

      const originalText = btn.textContent;
      btn.textContent = 'Adicionado ✓';
      btn.style.backgroundColor = '#5EC0BE';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '#005CFF';
      }, 1500);

      const cartBadge = document.querySelector('.header__cart-badge');
      if (cartBadge) {
        const currentCount = parseInt(cartBadge.textContent);
        cartBadge.textContent = currentCount + 1;

        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
          cartBadge.style.transform = 'scale(1)';
        }, 200);
      }

      console.log('Adicionado ao carrinho:', productName);
    });
  });

  const categoriesWrapper = document.getElementById('categories-wrapper');
  const categoriesLink = document.getElementById('nav-categories');
  const megaMenu = document.getElementById('mega-menu');

  if (categoriesLink && megaMenu && categoriesWrapper) {
    categoriesLink.addEventListener('click', (e) => {
      e.preventDefault();
      megaMenu.classList.toggle('mega-menu--active');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        megaMenu.classList.remove('mega-menu--active');
        mainNav.classList.remove('header__nav--open');
      }
    });

    document.addEventListener('click', (e) => {
      if (!categoriesWrapper.contains(e.target)) {
        megaMenu.classList.remove('mega-menu--active');
      }
    });
  }

  const footerTitles = document.querySelectorAll('.footer__column:not(.footer__column--brand) .footer__column-title');
  footerTitles.forEach(title => {
    title.addEventListener('click', () => {
      const parentCol = title.closest('.footer__column');
      if (parentCol) {
        const isOpen = parentCol.classList.contains('footer__column--open');

        document.querySelectorAll('.footer__column').forEach(col => {
          col.classList.remove('footer__column--open');
        });

        if (!isOpen) {
          parentCol.classList.add('footer__column--open');
        }
      }
    });
  });
});
