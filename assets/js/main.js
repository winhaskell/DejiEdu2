/**
* Template Name: Mentor
* Template URL: https://bootstrapmade.com/mentor-free-education-bootstrap-theme/
* Updated: Aug 07 2026 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

})();






/* === 全站通用：手机端直接展示导航栏（与电脑端一致，不折叠） === */

/* === 全站通用：手机端直接平铺展示导航栏（带充足间距） === */

(function () {
  var style = document.createElement('style');
  style.textContent =
    '.mobile-nav-toggle, #customMobileBtn, #customMobileDrawer, .footer-newsletter { display: none !important; }' +
    '#hero { background: linear-gradient(135deg, #10273E 0%, #1E4469 100%) !important; }' +
    '@media (max-width: 1199px) {' +
      '.header .container-fluid { flex-wrap: wrap !important; gap: 8px; }' +
      '.navmenu { display: block !important; width: 100% !important; order: 3 !important; padding: 4px 0 !important; }' +
      '.navmenu ul { ' +
        'display: flex !important; flex-wrap: wrap !important; justify-content: flex-start !important; ' +
        'column-gap: 20px !important; row-gap: 8px !important; position: static !important; inset: auto !important; ' +
        'padding: 10px 0 2px 0 !important; margin: 0 !important; background: transparent !important; ' +
        'box-shadow: none !important; border-top: 1px solid #e2e8f0 !important; list-style: none !important;' +
      '}' +
      '.navmenu ul li { margin: 0 !important; padding: 0 !important; }' +
      '.navmenu a, .navmenu a:focus { display: inline-block !important; padding: 4px 2px !important; font-size: 14px !important; color: #1e293b !important; }' +
      '.navmenu a.active { color: #5fcf80 !important; font-weight: 700 !important; }' +
      '.navmenu .dropdown ul { display: none !important; }' +
    '}';
  document.head.appendChild(style);
})();


  /* 全站统一替换为得骥文化集团版权与设计者署名 */

  var copyrightEl = document.querySelector('#footer .copyright');
  if (copyrightEl) {
    copyrightEl.style.color = '#10B981';
    copyrightEl.innerHTML =
    '<p style="margin-bottom:4px;">© <strong>得骥文化集团</strong> 版权所有</p>' +
    '<div class="credits" style="font-size:14px;">' +
      '设计与开发：<a href="javascript:void(0)" ' +
      'onclick="var u=[\'h\',\'t\',\'t\',\'p\',\'s\',\':\',\'/\',\'/\',\'c\',\'h\',\'e\',\'n\',\'m\',\'u\',\'j\',\'u\',\'n\',\'.\',\'c\',\'n\'].join(\'\');window.open(u,\'_blank\')" ' +
      'onmouseover="this.style.textDecoration=\'underline\'" ' +
      'onmouseout="this.style.textDecoration=\'none\'" ' +
      'style="color:#F59E0B;font-weight:700;cursor:pointer;">Alan Chen</a> 最后更新 2026.12.02' +
    '</div>';

    
  }





