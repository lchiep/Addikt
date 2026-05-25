// ==== ĐỢI DOM TẢI XONG ====
document.addEventListener('DOMContentLoaded', function() {

  // ========== 1. NAVBAR THU GỌN KHI SCROLL ==========
  const navbar = document.getElementById('mainNavbar');
  const navbarFull = document.getElementById('navbarFull');
  const navbarCompact = document.getElementById('navbarCompact');
  const compactLogo = document.querySelector('.compact-logo');

  let isCompact = false;
  let scrollThreshold = 80;

  function setNavbarCompact(compact) {
    if (compact === isCompact) return;
    isCompact = compact;
    if (compact) {
      navbarFull.style.display = 'none';
      navbarCompact.style.display = 'flex';
      navbar.classList.add('compact-mode');
    } else {
      navbarFull.style.display = 'flex';
      navbarCompact.style.display = 'none';
      navbar.classList.remove('compact-mode');
    }
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      if (!isCompact) setNavbarCompact(true);
    }
  });

  if (compactLogo) {
    compactLogo.addEventListener('click', () => {
      if (isCompact) setNavbarCompact(false);
    });
  }

  // ========== 2. HIỆU ỨNG TRONG SUỐT NAVBAR ==========
  function updateNavbarOpacity() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  updateNavbarOpacity();
  window.addEventListener('scroll', updateNavbarOpacity);

  // ========== 3. TÌM KIẾM ==========
  const searchBtn = document.querySelector('.search-btn');
  const searchSection = document.querySelector('.search-section');
  if (searchBtn && searchSection) {
    searchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      searchSection.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
      if (!searchSection.contains(e.target) && !searchBtn.contains(e.target)) {
        searchSection.classList.remove('active');
      }
    });
  }

  // ========== 4. SIDE NAV ==========
  const sideNav = document.getElementById('sideNav');
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && sideNav) {
    menuBtn.addEventListener('click', () => {
      sideNav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (sideNav.classList.contains('open') && !sideNav.contains(e.target) && !menuBtn.contains(e.target)) {
        sideNav.classList.remove('open');
      }
    });
  }

  // ========== 5. SLIDER GLOBAL ==========
  window.changeSlide = function(direction, sliderId) {
    const container = document.getElementById(sliderId);
    if (!container) return;
    const track = container.querySelector('.slider-track, .pic-track');
    if (!track) return;
    const slides = Array.from(track.children);
    let index = parseInt(container.dataset.index || '0', 10);
    index = (index + direction + slides.length) % slides.length;
    container.dataset.index = index;
    const slideWidth = container.clientWidth;
    track.style.transform = `translateX(-${index * slideWidth}px)`;
  };

  function initSliders() {
    const containers = document.querySelectorAll('.slider-area, .design-gallery');
    containers.forEach(container => {
      const track = container.querySelector('.slider-track, .pic-track');
      if (!track) return;
      const slides = Array.from(track.children);
      let index = 0;
      const update = () => {
        const w = container.clientWidth;
        slides.forEach(s => s.style.minWidth = `${w}px`);
        track.style.transform = `translateX(-${index * w}px)`;
        container.dataset.index = index;
      };
      const prev = container.querySelector('.prev');
      const next = container.querySelector('.next');
      if (prev) prev.addEventListener('click', () => {
        index = (index - 1 + slides.length) % slides.length;
        update();
      });
      if (next) next.addEventListener('click', () => {
        index = (index + 1) % slides.length;
        update();
      });
      window.addEventListener('resize', update);
      update();
    });
  }

  // ========== 6. DRAG SCROLL ==========
  const gallery = document.querySelector('.Run_right_to_left');
  if (gallery) {
    let isDown = false, startX, scrollLeft;
    gallery.addEventListener('mousedown', (e) => {
      isDown = true;
      gallery.classList.add('dragging');
      startX = e.pageX - gallery.offsetLeft;
      scrollLeft = gallery.scrollLeft;
      e.preventDefault();
    });
    window.addEventListener('mouseup', () => {
      isDown = false;
      gallery.classList.remove('dragging');
    });
    gallery.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - gallery.offsetLeft;
      const walk = (x - startX) * 1.5;
      gallery.scrollLeft = scrollLeft - walk;
    });
    gallery.addEventListener('touchstart', (e) => {
      isDown = true;
      gallery.classList.add('dragging');
      startX = e.touches[0].pageX - gallery.offsetLeft;
      scrollLeft = gallery.scrollLeft;
    });
    gallery.addEventListener('touchend', () => {
      isDown = false;
      gallery.classList.remove('dragging');
    });
    gallery.addEventListener('touchmove', (e) => {
      if (!isDown) return;
      const x = e.touches[0].pageX - gallery.offsetLeft;
      const walk = (x - startX) * 1.5;
      gallery.scrollLeft = scrollLeft - walk;
    });
  }

  // ========== 7. STAR RATING ==========
  function initStars() {
    document.querySelectorAll('.star-gap').forEach(group => {
      const stars = Array.from(group.querySelectorAll('i'));
      const setActive = (idx) => {
        stars.forEach((s, i) => {
          if (i <= idx) s.classList.add('active');
          else s.classList.remove('active');
        });
      };
      const resetActive = () => stars.forEach(s => s.classList.remove('active'));
      stars.forEach((star, idx) => {
        star.style.cursor = 'pointer';
        star.addEventListener('click', () => setActive(idx));
        star.addEventListener('dblclick', resetActive);
      });
    });
  }

  // ========== 8. FOOTER COLLAPSE ==========
  function initFooterCollapse() {
    const cols = document.querySelectorAll('.footer-col');
    if (window.innerWidth <= 800) {
      cols.forEach(col => {
        const h4 = col.querySelector('h4');
        const list = col.querySelector('.footer-list');
        if (h4 && list) {
          h4.style.cursor = 'pointer';
          h4.addEventListener('click', () => {
            col.classList.toggle('open');
            if (col.classList.contains('open')) {
              list.style.maxHeight = list.scrollHeight + 'px';
            } else {
              list.style.maxHeight = '0';
            }
          });
          list.style.transition = 'max-height 0.3s ease';
          list.style.overflow = 'hidden';
          list.style.maxHeight = '0';
        }
      });
    }
  }

  // ========== 9. DỮ LIỆU SẢN PHẨM (CÓ ẢNH BẢNG SIZE) ==========
  const productsData = [
    {
      id: 1,
      name: "White Double Breasted - Cocktail",
      price: 1900000,
      oldPrice: 1200000,
      images: [
        "img/Blazer Trắng Nam White Double Breasted Cocktail Collection1.jpg",
        "img/Blazer Trắng Nam White Double Breasted Cocktail Collection2.jpg",
        "img/Blazer Trắng Nam White Double Breasted Cocktail Collection3.jpg",
        "img/suit_size.jpg"
      ]
    },
    {
      id: 2,
      name: "Addikt Gallant Flared High Rise Trouser",
      price: 400000,
      oldPrice: 500000,
      images: [
        "img/Addikt Gallant Flared Hight Rise Trousers (1).jpg",
        "img/Addikt Gallant Flared Hight Rise Trousers (2).jpg",
        "img/Addikt Gallant Flared Hight Rise Trousers (3).jpg",
        "img/Addikt Gallant Flared Hight Rise Trousers (4).jpg",
        "img/Addikt Gallant Flared Hight Rise Trousers (5).jpg"
      ]
    },
    {
      id: 3,
      name: "Addikt Gallant Blazer Peak Lapel",
      price: 1200000,
      oldPrice: 2100000,
      images: [
        "img/Addikt Gallant Blazer Peak Lapel Classic Vibe.jpg",
        "img/Addikt Gallant Blazer Peak Lapel Classic Vibe2.jpg",
        "img/Addikt Gallant Blazer Peak Lapel Classic Vibe3.jpg",
        "img/Addikt Gallant Blazer Peak Lapel Classic Vibe4.jpg",
        "img/suit_size.jpg"
      ]
    },
    {
      id: 4,
      name: "Addikt White Gallant Shirt",
      price: 450000,
      oldPrice: 500000,
      images: [
        "img/Addikt Gallant Shirt1.jpg",
        "img/Addikt Gallant Shirt2.jpg",
        "img/Addikt Gallant Shirt3.jpg",
        "img/Addikt Gallant Shirt4.png"
      ]
    },
    {
      id: 5,
      name: "Pinstripe Trousers Sidetab",
      price: 550000,
      oldPrice: 650000,
      images: [
        "img/Pinstripe Trousers Sidetab1.jpg",
        "img/Pinstripe Trousers Sidetab2.jpg",
        "img/Pinstripe Trousers Sidetab3.jpg",
        "img/Pinstripe Trousers Sidetab4.jpg",
        "img/Pinstripe Trousers Sidetab - size.jpg"
      ]
    },
    {
      id: 6,
      name: "Rivet Flared Jeans Addikt",
      price: 900000,
      oldPrice: 1000000,
      images: [
        "img/Rivet Flared Jeans Addikt1.jpg",
        "img/Rivet Flared Jeans Addikt2.jpg",
        "img/Rivet Flared Jeans Addikt3.jpg",
        "img/Rivet Flared Jeans Addikt4.jpg",
        "img/Addikt Gallant Flared Hight Rise Trousers (5).jpg"
      ]
    },
    {
      id: 7,
      name: "Addikt Gallant Coat Peak Lapel Classic Vibe",
      price: 1300000,
      oldPrice: 1600000,
      images: [
        "img/Addikt Gallant Coat Peak Lapel Classic Vibe.jpg",
        "img/Addikt Gallant Coat Peak Lapel Classic Vibe 1.jpg",
        "img/Addikt Gallant Coat Peak Lapel Classic Vibe 2.jpg",
        "img/Addikt Gallant Coat Peak Lapel Classic Vibe 3.jpg",
        "img/Addikt Gallant Coat Peak Lapel Classic Vibe 4.jpg",
        "img/Addikt Gallant Coat  - Size.jpg"
      ]
    }
  ];

  function renderProducts() {
    const container = document.getElementById('productGallery');
    if (!container) return;
    container.innerHTML = '';
    productsData.forEach((prod, idx) => {
      const sliderId = `slider_prod_${idx}`;
      let productImages = [...prod.images];
      let sizeImage = null;
      const lastImage = productImages[productImages.length - 1];
      if (lastImage && lastImage.toLowerCase().includes('size')) {
        sizeImage = productImages.pop();
      }
      const html = `
        <div class="pic_info">
          <div class="product-hover-layout">
            <div class="product-left">
              <div class="design-gallery" id="${sliderId}">
                <div class="pic-track">
                  ${productImages.map(img => `<div class="pic"><img src="${img}" alt="${prod.name}"></div>`).join('')}
                </div>
                <button class="prev" onclick="changeSlide(-1, '${sliderId}')">&#10094;</button>
                <button class="next" onclick="changeSlide(1, '${sliderId}')">&#10095;</button>
              </div>
              <div class="product-info">
                <div class="product-name">${prod.name}</div>
                <div class="price-row">
                  <p class="current-price">${prod.price.toLocaleString()}đ</p>
                  <p class="old-price">${prod.oldPrice.toLocaleString()}đ</p>
                </div>
                <div class="rating">
                  <div class="cart-icon"><i class="fa-solid fa-cart-arrow-down" data-id="${prod.id}"></i></div>
                  <div class="star-gap">
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            ${sizeImage ? `<div class="size-image-container"><img src="${sizeImage}" alt="Bảng size" class="size-table-img"></div>` : ''}
          </div>
        </div>
      `;
      container.insertAdjacentHTML('beforeend', html);
    });
    initSliders();
    document.querySelectorAll('.cart-icon i').forEach(icon => {
      icon.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        alert(`Đã thêm sản phẩm ID ${id} vào giỏ hàng (tạm thời)`);
      });
    });
    initStars();
  }
  renderProducts();

  // ========== 10. MODAL THANH TOÁN ==========
  const paymentNavBtn = document.querySelector('#paymentNavBtn');
  if (paymentNavBtn) {
    paymentNavBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showPaymentModal();
    });
  }
  function showPaymentModal() {
    let modal = document.getElementById('payment-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'payment-modal';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="payment-content">
        <h2><i class="fa-brands fa-cash-app"></i> Thanh toán</h2>
        <p>Chức năng thanh toán đang phát triển. Vui lòng liên hệ hotline để được hỗ trợ.</p>
        <button onclick="document.getElementById('payment-modal').style.display='none'">Đóng</button>
      </div>
    `;
    modal.style.display = 'flex';
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }

  // ========== 11. SEARCH ==========
  const searchInput = document.getElementById('searchInput');
  const searchResultsDiv = document.getElementById('searchResults');
  if (searchInput && searchResultsDiv) {
    searchInput.addEventListener('input', function() {
      const keyword = this.value.toLowerCase();
      const filtered = productsData.filter(p => p.name.toLowerCase().includes(keyword));
      if (filtered.length === 0) {
        searchResultsDiv.innerHTML = '<p>Không tìm thấy sản phẩm</p>';
      } else {
        searchResultsDiv.innerHTML = filtered.map(p => `<div>${p.name} - ${p.price.toLocaleString()}đ</div>`).join('');
      }
    });
  }

  // ========== 12. XỬ LÝ ĐĂNG NHẬP ==========
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('regUsername')?.value;
      const password = document.getElementById('regPassword')?.value;
      if (username && password) {
        localStorage.setItem(`user_${username}`, password);
        alert('Đăng ký thành công!');
      }
    });
  }
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('loginUsername')?.value;
      const password = document.getElementById('loginPassword')?.value;
      const stored = localStorage.getItem(`user_${username}`);
      if (stored === password) {
        alert('Đăng nhập thành công!');
      } else {
        alert('Sai tài khoản hoặc mật khẩu');
      }
    });
  }

});