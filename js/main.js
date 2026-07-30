const initMenu = () => {
    const menuTrigger = document.querySelector('.header__menu-trigger');

    if (!menuTrigger) {
        return;
    }

    const toggleMenuState = () => {
        const isExpanded = menuTrigger.getAttribute('aria-expanded') === 'true';

        menuTrigger.setAttribute('aria-expanded', String(!isExpanded));
        menuTrigger.setAttribute('aria-label', isExpanded ? '전체 메뉴 열기' : '전체 메뉴 닫기');
    };

    menuTrigger.addEventListener('click', toggleMenuState);
};

const initCategory = () => {
    const categoryLinks = document.querySelectorAll('.category__link');

    const setActiveCategory = (selectedLink) => {
        categoryLinks.forEach((link) => {
            const isSelected = link === selectedLink;
            const icon = link.querySelector('.category__icon img');

            link.classList.toggle('category__link--active', isSelected);

            if (icon) {
                icon.src = isSelected ? icon.dataset.activeSrc : icon.dataset.defaultSrc;
            }

            if (isSelected) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    categoryLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            setActiveCategory(link);
        });
    });
};

const initHero = () => {
    const hero = document.querySelector('.hero');

    if (!hero || typeof Swiper === 'undefined') {
        return;
    }

    const updateHeroPagination = (swiper) => {
        const paginationItems = hero.querySelectorAll('.hero__indicator-item');

        paginationItems.forEach((item, index) => {
            const isSelected = index === swiper.realIndex;
            const button = item.querySelector('.hero__indicator');
            const image = item.querySelector('img');

            if (!button || !image) {
                return;
            }

            item.classList.toggle('hero__indicator-item--active', isSelected);
            button.classList.toggle('hero__indicator--active', isSelected);
            button.setAttribute('aria-label', `${index + 1}번 슬라이드`);

            image.src = isSelected ? image.dataset.activeSrc : image.dataset.defaultSrc;

            if (isSelected) {
                button.setAttribute('aria-current', 'true');
            } else {
                button.removeAttribute('aria-current');
            }
        });
    };

    new Swiper(hero, {
        slidesPerView: 1,
        speed: 800,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            prevEl: '.hero__arrow--prev',
            nextEl: '.hero__arrow--next',
        },
        pagination: {
            el: '.hero__indicators',
            clickable: true,
            bulletClass: 'hero__indicator-item',
            bulletActiveClass: 'hero__indicator-item--active',
            renderBullet: (index, className) => `
                <li class="${className}">
                    <button class="hero__indicator" type="button" aria-label="${index + 1}번 슬라이드">
                        <img
                            src="images/hero-indicator-default.svg"
                            data-default-src="images/hero-indicator-default.svg"
                            data-active-src="images/hero-indicator-active.svg"
                            alt=""
                        />
                    </button>
                </li>
            `,
        },
        on: {
            init: updateHeroPagination,
            slideChange: updateHeroPagination,
        },
    });
};

const initTopButton = () => {
    const topButton = document.querySelector('.hero__top-button');
    const hero = document.querySelector('.hero');
    const footer = document.querySelector('.footer');

    if (!topButton || !hero || !footer) {
        return;
    }

    const updateTopButton = () => {
        const isPastHero = hero.getBoundingClientRect().bottom <= 0;

        topButton.classList.toggle('is-visible', isPastHero);
        topButton.setAttribute('aria-hidden', String(!isPastHero));
        topButton.tabIndex = isPastHero ? 0 : -1;

        if (!isPastHero) {
            topButton.classList.remove('is-footer');
            return;
        }

        const buttonRect = topButton.getBoundingClientRect();
        const footerRect = footer.getBoundingClientRect();
        const isOverFooter = buttonRect.bottom >= footerRect.top && buttonRect.top <= footerRect.bottom;

        topButton.classList.toggle('is-footer', isOverFooter);
    };

    topButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    });

    updateTopButton();
    window.addEventListener('scroll', updateTopButton, { passive: true });
    window.addEventListener('resize', updateTopButton);
};

const initGraphicResize = () => {
    const graphicSection = document.querySelector('.graphic');

    if (!graphicSection) {
        return;
    }

    const resizeGraphic = () => {
        const scale = Math.min(window.innerWidth / 1920, 1);

        graphicSection.style.setProperty('--graphic-scale', scale);
        graphicSection.style.height = `${Math.max(592 * scale, 230)}px`;
    };

    resizeGraphic();
    window.addEventListener('resize', resizeGraphic);
};

const init = () => {
    initMenu();
    initCategory();
    initHero();
    initTopButton();
    initGraphicResize();
};

(() => {
    init();
})();
