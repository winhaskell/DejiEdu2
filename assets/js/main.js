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






/* === 全站通用：隐藏旧版重复图标 + 注入手机端统一导航菜单 === */

(function () {
  // 1. 注入全局样式：隐藏原版 .mobile-nav-toggle，电脑端隐藏新版手机菜单
  var style = document.createElement('style');
  style.textContent =
    '.mobile-nav-toggle { display: none !important; }' +
    '@media (min-width: 1200px) { #globalMobileBtn, #globalMobileDrawer { display: none !important; } }';
  document.head.appendChild(style);

  // 2. 创建手机端右上角“☰ 菜单”按钮
  var btn = document.createElement('button');
  btn.id = 'globalMobileBtn';
  btn.type = 'button';
  btn.textContent = '☰ 菜单';
  btn.style.cssText =
    'position:fixed;top:15px;right:16px;z-index:99999;background:#183654;color:#fff;' +
    'border:1px solid rgba(255,255,255,0.3);padding:6px 12px;border-radius:6px;' +
    'font-size:14px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.2);cursor:pointer;';

  // 3. 创建下拉菜单面板（全站统一中文导航）
  var drawer = document.createElement('div');
  drawer.id = 'globalMobileDrawer';
  drawer.style.cssText =
    'display:none;position:fixed;top:58px;right:16px;width:200px;background:#ffffff;' +
    'border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,0.18);' +
    'padding:6px 0;z-index:99999;';

  var links = [
    ['首页', 'index.html'],
    ['关于得骥', 'about.html'],
    ['核心课程', 'courses.html'],
    ['名师团队', 'trainers.html'],
    ['校园活动', 'events.html'],
    ['班型学费', 'pricing.html'],
    ['联系我们', 'contact.html']
  ];

  drawer.innerHTML = links.map(function (item, idx) {
    var border = idx < links.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '';
    return '<a href="' + item[1] + '" style="display:block;padding:10px 18px;color:#1e293b;font-weight:600;text-decoration:none;' + border + '">' + item[0] + '</a>';
  }).join('');

  btn.onclick = function () {
    drawer.style.display = (drawer.style.display === 'block') ? 'none' : 'block';
  };

  document.body.appendChild(btn);
  document.body.appendChild(drawer);
})();
