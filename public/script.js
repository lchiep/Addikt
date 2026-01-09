// Navbar transparency effect
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  function updateNavbarOpacity() {
    if (window.scrollY === 0) {
      navbar.style.backgroundColor = 'rgba(0,0,0,0)';
      navbar.style.transition = 'background-color 0.3s';
    } else {
      navbar.style.backgroundColor = 'rgba(0,0,0,0.9)';
      navbar.style.transition = 'background-color 0.3s';
    }
  }

  updateNavbarOpacity();
  window.addEventListener('scroll', updateNavbarOpacity);
});
/* Simple demo product list (used by the search demo). Keep small and optional. */
const products = [
  { id: 1, name: "Vest Addikt", price: 990000 },
  { id: 2, name: "Sơ mi trắng", price: 450000 },
  { id: 3, name: "Quần loe đen", price: 590000 }
];

/* Search toggle (guarded in case elements are not present) */
const searchBtn = document.querySelector('.search-btn');
const searchSection = document.querySelector('.search-section');
if (searchBtn && searchSection) {
  searchBtn.addEventListener('click', () => {
    searchSection.classList.toggle('active');
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!searchBtn.contains(e.target) && !searchSection.contains(e.target)) {
      searchSection.classList.remove('active');
    }
  });
}

const cart = [];

function displayResults(results) {
  const container = document.getElementById("searchResults");
  if (!container) return;
  container.innerHTML = "";
  if (results.length === 0) {
    container.innerHTML = "<p>Không tìm thấy sản phẩm nào</p>";
    return;
  }
  results.forEach(p => {
    const item = document.createElement("div");
    item.innerHTML = `${p.name} - ${p.price.toLocaleString()}đ <button onclick="addToCart(${p.id})">Thêm</button>`;
    container.appendChild(item);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (product) {
    cart.push(product);
    updateCartDisplay();
  }
}

function updateCartDisplay() {
  const cartList = document.getElementById("cartItems");
  if (!cartList) return;
  cartList.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price.toLocaleString()}đ`;
    cartList.appendChild(li);
  });
}

// Search input (guarded)
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();
    const results = products.filter(p => p.name.toLowerCase().includes(keyword));
    displayResults(results);
  });
}

// Registration/login forms (guarded)
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("regUsername").value;
    const password = document.getElementById("regPassword").value;
    localStorage.setItem(`user_${username}`, password);
    alert("Đăng ký thành công!");
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;
    const storedPassword = localStorage.getItem(`user_${username}`);
    if (storedPassword === password) {
      alert("Đăng nhập thành công!");
    } else {
      alert("Sai thông tin đăng nhập!");
    }
  });
}

/* Slider initialization: wire all prev/next buttons to their corresponding tracks.
   Works for containers that include either `.slider-track` or `.pic-track`.
   Also exposes a global `changeSlide(direction, sliderId)` function so existing
   inline `onclick` attributes in the HTML keep working. */
function initSliders() {
  const containers = document.querySelectorAll('.slider-area, .design-gallery');

  containers.forEach(container => {
    const track = container.querySelector('.slider-track, .pic-track');
    if (!track) return;
    const slides = Array.from(track.children);
    const prevBtn = container.querySelector('.prev');
    const nextBtn = container.querySelector('.next');
    let index = 0;

    // Helper: set each slide width to container width and translate by pixels
    const resizeAndUpdate = () => {
      const slideWidth = container.clientWidth;
      slides.forEach(s => {
        s.style.minWidth = `${slideWidth}px`;
      });
      track.style.transition = 'transform 0.5s ease-in-out';
      track.style.transform = `translateX(-${index * slideWidth}px)`;
      container.dataset.index = String(index);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => {
      index = (index - 1 + slides.length) % slides.length;
      resizeAndUpdate();
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
      index = (index + 1) % slides.length;
      resizeAndUpdate();
    });

    // initialize dataset index and sizes
    container.dataset.index = '0';
    // recalc on load and when window resizes
    window.addEventListener('resize', resizeAndUpdate);
    resizeAndUpdate();
  });

  // Global helper for inline onclick handlers already present in HTML
  window.changeSlide = function(direction, sliderId) {
    const container = document.getElementById(sliderId);
    if (!container) return;
    const track = container.querySelector('.slider-track, .pic-track');
    if (!track) return;
    const slides = Array.from(track.children);
    let current = parseInt(container.dataset.index || '0', 10);
    current = (current + direction + slides.length) % slides.length;
    container.dataset.index = String(current);
    const slideWidth = container.clientWidth;
    track.style.transition = 'transform 0.5s ease-in-out';
    track.style.transform = `translateX(-${current * slideWidth}px)`;
  };
}

document.addEventListener('DOMContentLoaded', initSliders);

// Nút chuyển ảnh

// Footer collapsible on small screens
function initFooterCollapse() {
  const cols = document.querySelectorAll('.footer-col');
  if (!cols || cols.length === 0) return;

  cols.forEach(col => {
    const hdr = col.querySelector('h4');
    const list = col.querySelector('.footer-list');
    if (!hdr || !list) return;

    hdr.setAttribute('role', 'button');
    hdr.setAttribute('tabindex', '0');
    hdr.setAttribute('aria-expanded', String(col.classList.contains('open')));
    list.setAttribute('aria-hidden', String(!col.classList.contains('open')));

    hdr.addEventListener('click', () => {
      if (window.innerWidth > 1100) return; // only collapse on smaller screens (match CSS breakpoint)
      const isOpen = col.classList.toggle('open');
      hdr.setAttribute('aria-expanded', String(isOpen));
      list.setAttribute('aria-hidden', String(!isOpen));
    });

    hdr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hdr.click();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initFooterCollapse);

/* Star rating hover & click & double-click handlers */
function initStarRatings() {
  const starGroups = document.querySelectorAll('.star-gap');
  
  starGroups.forEach(group => {
    const stars = Array.from(group.querySelectorAll('i'));

    // 1. Helper: Highlight tạm thời khi di chuột (Hover)
    const setHover = (idx) => {
      stars.forEach((s, i) => {
        if (i <= idx) s.classList.add('hover'); else s.classList.remove('hover');
      });
    };

    // 2. Helper: Set trạng thái đã chọn (Active)
    const setActive = (idx) => {
      stars.forEach((s, i) => {
        if (i <= idx) s.classList.add('active'); else s.classList.remove('active');
      });
    };

    // 3. (MỚI) Helper: Reset về trạng thái ban đầu (Xóa hết Active)
    const resetActive = () => {
      stars.forEach(s => {
        s.classList.remove('active');
      });
    };

    // Sự kiện rời chuột khỏi nhóm sao -> xóa Hover
    group.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });

    // Gán sự kiện cho từng ngôi sao
    stars.forEach((star, idx) => {
      star.style.cursor = 'pointer';

      // Di chuột vào -> Hiển thị hover
      star.addEventListener('mouseenter', () => setHover(idx));

      // Bấm 1 lần -> Chọn đánh giá
      star.addEventListener('click', () => setActive(idx));

      // (MỚI) Bấm 2 lần (Double click) -> Huỷ đánh giá
      star.addEventListener('dblclick', () => {
        resetActive();
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initStarRatings);
// Auto-scroll gallery when cursor is held near edge
function initAutoScrollGalleries() {
  const zoneWidthPercent = 0.10; // 10% each side area
  const holdDelay = 1000; // hold 1s before starting
  // const baseSpeed = 1.2; // px per frame (approx ~72px/s on 60fps)

  containers.forEach(container => {
    // make sure it can overflow horizontally
    container.style.overflowX = 'hidden';
    container.style.scrollBehavior = 'smooth';
    const leftZone = document.createElement('div');
    const rightZone = document.createElement('div');
    leftZone.className = 'run-hover-zone left';
    rightZone.className = 'run-hover-zone right';
    container.appendChild(leftZone);
    container.appendChild(rightZone);

    let timer = null;
    let rafId = null;
    let direction = 0; // -1 left, +1 right
    let isDragging = false;

    const startScroll = (dir) => {
      direction = dir;
      const step = () => {
        if (!direction) return;
        // stop at edges
        if (direction === 1 && container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) { stopScroll(); return; }
        if (direction === -1 && container.scrollLeft <= 0) { stopScroll(); return; }
        // scroll by speed; direction +1 means move to right (show left items), we need to scroll left negative
        container.scrollLeft += baseSpeed * direction;
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    const stopScroll = () => {
      direction = 0;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      if (timer) clearTimeout(timer);
      timer = null;
    };

    const onZoneEnter = (dir) => {
      // wait holdDelay ms before starting scroll
      if (timer) clearTimeout(timer);
      if (container.dataset.dragging === '1') return; // don't auto-start while dragging
      timer = setTimeout(() => startScroll(dir), holdDelay);
    };

    [leftZone, rightZone].forEach((zone, idx) => {
      const dir = idx === 0 ? -1 : +1;
      zone.addEventListener('mouseenter', (e) => onZoneEnter(dir));
      zone.addEventListener('mouseleave', stopScroll);
      zone.addEventListener('mousemove', (e) => {
        // if pointer moves inside zone, don't reset timer
      });
    });

    // When mouse leaves container, stop scrolling
    container.addEventListener('mouseleave', stopScroll);

    // If container is not overflowing, hide zones
    const updateZonesVisibility = () => {
      if (container.scrollWidth > container.clientWidth + 1) {
        leftZone.classList.add('visible');
        rightZone.classList.add('visible');
      } else {
        leftZone.classList.remove('visible');
        rightZone.classList.remove('visible');
      }
    };

    // Recomputes on init and when window resizes
    updateZonesVisibility();
    window.addEventListener('resize', updateZonesVisibility);
  });
}

document.addEventListener('DOMContentLoaded', initAutoScrollGalleries);

// Drag to scroll for .Run_right_to_left containers
function initDragScrollGalleries() {
  const containers = document.querySelectorAll('.Run_right_to_left');
  containers.forEach(container => {
    let isDown = false;
    let startX;
    let scrollLeft;
    container.addEventListener('mousedown', (e) => {
      if (container.scrollWidth <= container.clientWidth) return;
      isDown = true;
      container.dataset.dragging = '1';
      container.classList.add('dragging');
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
      // prevent default image drag
      e.preventDefault();
    });
    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        container.dataset.dragging = '0';
        container.classList.remove('dragging');
      }
    });
    container.addEventListener('mouseleave', () => {
      if (isDown) {
        isDown = false;
        container.dataset.dragging = '0';
        container.classList.remove('dragging');
      }
    });
    container.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 1; // scroll-fastness factor
      container.scrollLeft = scrollLeft - walk;
    });

    // touch events
    container.addEventListener('touchstart', (e) => {
      if (container.scrollWidth <= container.clientWidth) return;
      container.dataset.dragging = '1';
      container.classList.add('dragging');
      startX = e.touches[0].pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    });
    container.addEventListener('touchend', () => {
      container.dataset.dragging = '0';
      container.classList.remove('dragging');
    });
    container.addEventListener('touchmove', (e) => {
      if (container.dataset.dragging !== '1') return;
      const x = e.touches[0].pageX - container.offsetLeft;
      const walk = (x - startX) * 1;
      container.scrollLeft = scrollLeft - walk;
    });
  });
}
document.addEventListener('DOMContentLoaded', initDragScrollGalleries);

// Side-nav toggle (click for touch, hover for desktop handled by CSS)
document.addEventListener('DOMContentLoaded', function() {
  const sideNav = document.getElementById('sideNav');
  const toggle = document.querySelector('.side-nav-toggle');
  if (!sideNav || !toggle) return;

  // Click toggles open/close for touch devices
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = sideNav.classList.toggle('open');
    sideNav.setAttribute('aria-hidden', String(!isOpen));
  });

  // Also allow the header menu button to open/close the side-nav
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = sideNav.classList.toggle('open');
      sideNav.setAttribute('aria-hidden', String(!isOpen));
    });

    menuBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuBtn.click();
      }
    });
  }

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!sideNav.contains(e.target) && sideNav.classList.contains('open')) {
      sideNav.classList.remove('open');
      sideNav.setAttribute('aria-hidden', 'true');
    }
  });

  // Allow keyboard toggle on the button
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });
});


