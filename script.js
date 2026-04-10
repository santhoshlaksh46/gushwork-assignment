// mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // close menu when a nav link is clicked
  mobileNav.querySelectorAll('.mobile-nav-link, .mobile-nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

// header script — sticky after first fold (desktop) / always visible (mobile)
let lastScroll = 0;
const header = document.querySelector('.header');
const heroSection = document.querySelector('.hero-section');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  const isMobile = window.innerWidth <= 480;

  if (isMobile) {
    // Mobile: header always visible at top
    // hide when scrolling DOWN (past 60px), show when scrolling UP
    if (currentScroll > lastScroll && currentScroll > 60) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }
    // keep scrolled class so it stays styled/visible
    header.classList.add('scrolled');
  } else {
    // Desktop: appears only after first fold
    const foldThreshold = heroSection
      ? heroSection.offsetTop + heroSection.offsetHeight * 0.3
      : 300;

    if (currentScroll > foldThreshold) {
      header.classList.add('scrolled');
      if (currentScroll > lastScroll) {
        header.classList.add('hide');
      } else {
        header.classList.remove('hide');
      }
    } else {
      header.classList.remove('scrolled');
      header.classList.remove('hide');
    }
  }

  lastScroll = currentScroll;
});




// hero-carousal-script

const mainImage = document.getElementById('mainImage');
const thumbs = document.querySelectorAll('.thumb');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

let currentIndex = 0;

function updateCarousel(index) {
  currentIndex = index;
  mainImage.src = thumbs[index].src;

  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[index].classList.add('active');
}

thumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    updateCarousel(index);
  });
});

next.addEventListener('click', () => {
  let index = (currentIndex + 1) % thumbs.length;
  updateCarousel(index);
});

prev.addEventListener('click', () => {
  let index = (currentIndex - 1 + thumbs.length) % thumbs.length;
  updateCarousel(index);
});

// faq-script

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  item.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    faqItems.forEach(i => i.classList.remove('active'));

    if (!isActive) {
      item.classList.add('active');
    }
  });
});


// industry-carousal
const icarousel = document.getElementById('i-carousel');
const inext = document.querySelector('.i-next');
const iprev = document.querySelector('.i-prev');

inext.addEventListener('click', () => {
  const cardWidth = document.querySelector('.i-card').offsetWidth + 24;
  icarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
});

iprev.addEventListener('click', () => {
  const cardWidth = document.querySelector('.i-card').offsetWidth + 24;
  icarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
});

// manufacturing-script

(function () {

  const mf_dataset = [
    {
      tab: "Raw Material",
      title: "High-Grade Raw Material Selection",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      list: ["PE100 grade material", "Optimal molecular weight distribution"],
      img: "assets/images/carousal/hero-carousal.jpg"
    },
    {
      tab: "Extrusion",
      title: "Precision Extrusion Process",
      desc: "Controlled extrusion ensures consistent material flow and high structural integrity.",
      list: ["Uniform thickness", "High durability"],
      img: "assets/images/carousal/hero-carousal-2.jpg"
    },
    {
      tab: "Cooling",
      title: "Efficient Cooling System",
      desc: "Rapid cooling enhances strength and maintains dimensional accuracy.",
      list: ["Temperature control", "Improved finish"],
      img: "assets/images/carousal/hero-carousal.jpg"
    },
    {
      tab: "Sizing",
      title: "High-Grade Raw Material Selection",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      list: ["PE100 grade material", "Optimal molecular weight distribution"],
      img: "assets/images/carousal/hero-carousal-2.jpg"
    },
    {
      tab: "Quality Control",
      title: "Precision Extrusion Process",
      desc: "Controlled extrusion ensures consistent material flow and high structural integrity.",
      list: ["Uniform thickness", "High durability"],
      img: "assets/images/carousal/hero-carousal.jpg"
    },
    {
      tab: "Marking",
      title: "Efficient Cooling System",
      desc: "Rapid cooling enhances strength and maintains dimensional accuracy.",
      list: ["Temperature control", "Improved finish"],
      img: "assets/images/carousal/hero-carousal-2.jpg"
    },
    {
      tab: "Cutting",
      title: "High-Grade Raw Material Selection",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      list: ["PE100 grade material", "Optimal molecular weight distribution"],
      img: "assets/images/carousal/hero-carousal.jpg"
    },
    {
      tab: "Packaging",
      title: "Efficient Cooling System",
      desc: "Rapid cooling enhances strength and maintains dimensional accuracy.",
      list: ["Temperature control", "Improved finish"],
      img: "assets/images/carousal/hero-carousal-2.jpg"
    }
  ];

  let mf_index = 0;

  const mf_tabsEl = document.getElementById('mf_tabs');
  const mf_heading = document.getElementById('mf_heading');
  const mf_text = document.getElementById('mf_text');
  const mf_points = document.getElementById('mf_points');
  const mf_image = document.getElementById('mf_image');
  const mf_step = document.getElementById('mf_step');

  function mf_renderTabs() {
    mf_tabsEl.innerHTML = '';
    mf_dataset.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'mf_tab' + (i === mf_index ? ' mf_active' : '');
      el.textContent = item.tab;
      el.onclick = () => mf_update(i);
      mf_tabsEl.appendChild(el);
    });
  }

  function mf_update(i) {
    mf_index = i;
    const d = mf_dataset[i];

    mf_heading.textContent = d.title;
    mf_text.textContent = d.desc;

    mf_image.style.opacity = 0;
    setTimeout(() => {
      mf_image.src = d.img;
      mf_image.style.opacity = 1;
    }, 150);

    mf_step.textContent = `Step ${i + 1}/${mf_dataset.length}: ${d.tab}`;

    mf_points.innerHTML = '';
    d.list.forEach(txt => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="mf_bullet"></span>${txt}`;
      mf_points.appendChild(li);
    });

    mf_renderTabs();
  }

  // arrows

  document.querySelector('.mf_btn_next').onclick = () => {
    mf_update((mf_index + 1) % mf_dataset.length);
  };

  document.querySelector('.mf_btn_prev').onclick = () => {
    mf_update((mf_index - 1 + mf_dataset.length) % mf_dataset.length);
  };

  mf_update(0);

})();

// dl_modal_script

const dlOpen = document.getElementById('dl_open');
const dlModal = document.getElementById('dl_modal');
const dlClose = document.getElementById('dl_close');

dlOpen.addEventListener('click', (e) => {
  e.preventDefault();
  dlModal.classList.add('active');
});

dlClose.addEventListener('click', () => {
  dlModal.classList.remove('active');
});

document.querySelector('.dl_overlay').addEventListener('click', () => {
  dlModal.classList.remove('active');
});

// request_modal_script
const rqOpen = document.getElementById('rq_open');
const rqModal = document.getElementById('rq_modal');
const rqClose = document.getElementById('rq_close');
const rqOverlay = document.querySelector('.rq_overlay');

rqOpen.addEventListener('click', (e) => {
  e.preventDefault();
  rqModal.classList.add('active');
});

rqClose.addEventListener('click', () => {
  rqModal.classList.remove('active');
});

rqOverlay.addEventListener('click', () => {
  rqModal.classList.remove('active');
});