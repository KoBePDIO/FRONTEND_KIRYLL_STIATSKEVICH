// Задание 1. Примеры 1–8 собраны отдельно в блоке внизу index.html.

// Пример 2 — эту функцию вызывает onclick из index.html.
function countRabbits() {
    document.getElementById('task1Example2Output').textContent =
        'Кролик номер 1. Кролик номер 2. Кролик номер 3.';
}

document.addEventListener('DOMContentLoaded', function () {
    const lab = document.getElementById('event-lab');
    const getLabElement = function (id) {
        return lab.querySelector('#' + id);
    };

    // Задание 1. Пример 3 — назначаю обработчик свойству onclick.
    getLabElement('task1Example3').onclick = function () {
        getLabElement('task1Example3Output').textContent = 'Спасибо!';
    };

    // Задание 1. Пример 4 — this указывает на кнопку, по которой нажали.
    getLabElement('task1Example4').onclick = function () {
        getLabElement('task1Example4Output').textContent = this.innerHTML;
    };

    // Задание 1. Пример 5 — добавляю два обработчика на одно событие click.
    const example5Button = getLabElement('task1Example5');
    const example5Output = getLabElement('task1Example5Output');
    example5Button.addEventListener('click', function () {
        example5Output.textContent = 'Сработал первый обработчик.';
    });
    example5Button.addEventListener('click', function () {
        example5Output.textContent += ' Сработал второй обработчик.';
    });

    // Задание 1. Пример 6 — удаляю тот же обработчик, который добавил.
    const example6Button = getLabElement('task1Example6');
    const example6Output = getLabElement('task1Example6Output');
    const example6Handler = function () {
        example6Output.textContent = 'Сработал обработчик кнопки.';
    };
    example6Button.addEventListener('click', example6Handler);
    getLabElement('task1Example6Remove').addEventListener('click', function () {
        example6Button.removeEventListener('click', example6Handler);
        example6Output.textContent = 'Обработчик удален.';
    });

    // Задание 1. Примеры 7–8 — всплытие события и его остановка.
    const bubblingParent = getLabElement('eventBubblingParent');
    const bubblingChild = getLabElement('eventBubblingChild');
    const stopPropagationCheckbox = getLabElement('eventStopPropagation');
    const bubblingOutput = getLabElement('eventBubblingOutput');
    bubblingChild.addEventListener('click', function (event) {
        if (stopPropagationCheckbox.checked) {
            event.stopPropagation();
            bubblingOutput.textContent = 'Сработала кнопка; всплытие остановлено.';
            return;
        }
        bubblingOutput.textContent = 'Сначала сработала кнопка';
    });
    bubblingParent.addEventListener('click', function (event) {
        if (event.target === bubblingParent) {
            bubblingOutput.textContent = 'Сработал обработчик родительского блока.';
        } else if (!stopPropagationCheckbox.checked) {
            bubblingOutput.textContent += ' → затем родительский блок.';
        }
    });

    // Задание 2. События мыши — наведение на товар и добавление товара в корзину.
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    productCards.forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            card.classList.add('is-mouse-over');
        });
        card.addEventListener('mouseleave', function () {
            card.classList.remove('is-mouse-over');
        });
    });

    const cart = document.getElementById('shoppingCart');
    const cartCount = document.getElementById('cartCount');
    const cartNotice = document.getElementById('cartNotice');
    let itemsInCart = 0;
    let noticeTimer;

    function addToCart(productName) {
        itemsInCart += 1;
        cartCount.textContent = itemsInCart;
        cartNotice.textContent = 'Добавлено в корзину: ' + productName;
        cartNotice.classList.add('is-visible');
        window.clearTimeout(noticeTimer);
        noticeTimer = window.setTimeout(function () {
            cartNotice.classList.remove('is-visible');
        }, 2500);
    }

    document.querySelectorAll('.btn-icon-cart').forEach(function (button) {
        button.addEventListener('click', function () {
            const card = button.closest('.product-card');
            addToCart(card.querySelector('.card-title').textContent.trim());
        });
    });

    // Задание 2. События клавиатуры — поиск и фильтрация каталога.
    const searchInput = document.getElementById('catalogSearch');
    const searchButton = document.getElementById('catalogSearchButton');

    function filterProducts() {
        const query = searchInput.value.trim().toLocaleLowerCase('ru');
        productCards.forEach(function (card) {
            card.hidden = !card.textContent.toLocaleLowerCase('ru').includes(query);
        });
    }

    searchInput.addEventListener('input', filterProducts);
    searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            filterProducts();
            searchInput.blur();
        }
        if (event.key === 'Escape') {
            searchInput.value = '';
            filterProducts();
        }
    });
    searchButton.addEventListener('click', filterProducts);

    // Задание 2. Drag&Drop — перетаскиваю карточку товара на корзину.
    productCards.forEach(function (card) {
        card.draggable = true;
        card.addEventListener('dragstart', function (event) {
            event.dataTransfer.setData('text/plain', card.querySelector('.card-title').textContent.trim());
            event.dataTransfer.effectAllowed = 'copy';
        });
    });
    cart.addEventListener('dragover', function (event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
        cart.classList.add('is-drag-over');
    });
    cart.addEventListener('dragleave', function () {
        cart.classList.remove('is-drag-over');
    });
    cart.addEventListener('drop', function (event) {
        event.preventDefault();
        cart.classList.remove('is-drag-over');
        const productName = event.dataTransfer.getData('text/plain');
        if (productName) addToCart(productName);
    });

    // Задание 2. События указателя — кнопка сравнения мышью, пером или касанием.
    document.querySelectorAll('.btn-compare').forEach(function (button) {
        function toggleCompare() {
            const isCompared = button.classList.toggle('is-compared');
            button.setAttribute('aria-pressed', String(isCompared));
            button.title = isCompared ? 'Убрать из сравнения' : 'Сравнить';
        }
        button.addEventListener('pointerup', toggleCompare);
        button.addEventListener('click', function (event) {
            if (event.detail === 0) toggleCompare();
        });
    });

    // Задание 2. Сенсорные события — свайп по баннеру переключает слайд.
    const heroBanner = document.querySelector('.hero-banner');
    const heroTitle = document.getElementById('heroTitle');
    const heroSubtitle = document.getElementById('heroSubtitle');
    const heroSlideNumber = document.getElementById('heroSlideNumber');
    const heroSlides = [
        {
            title: 'ЭЛЕКТРОСАМОКАТЫ KUGOO KIRIN<br>ОТ ОФИЦИАЛЬНОГО ДИЛЕРА',
            subtitle: 'с бесплатной доставкой по РФ от 1 дня'
        },
        {
            title: 'ПОДБЕРИТЕ САМОКАТ<br>ДЛЯ СВОИХ ПОЕЗДОК',
            subtitle: 'поможем выбрать подходящую модель Kugoo'
        },
        {
            title: 'СЕРВИС И ПОДДЕРЖКА<br>ПОСЛЕ ПОКУПКИ',
            subtitle: 'гарантийное обслуживание в сервисных центрах'
        }
    ];
    let currentSlide = 0;

    function showSlide(index) {
        currentSlide = (index + heroSlides.length) % heroSlides.length;
        heroTitle.innerHTML = heroSlides[currentSlide].title;
        heroSubtitle.textContent = heroSlides[currentSlide].subtitle;
        heroSlideNumber.textContent = (currentSlide + 1) + ' — ' + heroSlides.length;
    }

    document.getElementById('heroPrevious').addEventListener('click', function () {
        showSlide(currentSlide - 1);
    });
    document.getElementById('heroNext').addEventListener('click', function () {
        showSlide(currentSlide + 1);
    });

    let touchStartX = 0;
    heroBanner.addEventListener('touchstart', function (event) {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    heroBanner.addEventListener('touchend', function (event) {
        const swipeDistance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(swipeDistance) > 50) {
            showSlide(currentSlide + (swipeDistance < 0 ? 1 : -1));
        }
    }, { passive: true });

    // Задание 2. События таймера — автоматически меняю рекламный баннер.
    let slideTimer = window.setInterval(function () {
        showSlide(currentSlide + 1);
    }, 7000);
    heroBanner.addEventListener('mouseenter', function () {
        window.clearInterval(slideTimer);
    });
    heroBanner.addEventListener('mouseleave', function () {
        window.clearInterval(slideTimer);
        slideTimer = window.setInterval(function () {
            showSlide(currentSlide + 1);
        }, 7000);
    });

    // Задание 2. Событие прокрутки — показываю кнопку возврата наверх.
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function () {
        backToTop.classList.toggle('is-visible', window.scrollY > 400);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
