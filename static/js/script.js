document.addEventListener('DOMContentLoaded', () => {
    const thumbnails = [...document.querySelectorAll('.thumbnail')];
    const mainImage = document.getElementById('mainProductImage');
    let activeIndex = 0;

    function selectImage(index) {
        activeIndex = (index + thumbnails.length) % thumbnails.length;
        const selected = thumbnails[activeIndex];
        thumbnails.forEach((thumbnail) => thumbnail.classList.remove('is-active'));
        selected.classList.add('is-active');
        mainImage.src = selected.dataset.image;
    }

    thumbnails.forEach((thumbnail, index) => thumbnail.addEventListener('click', () => selectImage(index)));
    document.getElementById('previousThumbnail').addEventListener('click', () => selectImage(activeIndex - 1));
    document.getElementById('nextThumbnail').addEventListener('click', () => selectImage(activeIndex + 1));

    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const accordion = trigger.closest('.product-accordion');
            const isOpen = accordion.classList.toggle('is-open');
            trigger.setAttribute('aria-expanded', String(isOpen));
        });
    });

    const similarTrack = document.querySelector('.similar-track');
    const previousProducts = document.querySelector('.similar-arrow.previous');
    const nextProducts = document.querySelector('.similar-arrow.next');

    if (similarTrack && previousProducts && nextProducts) {
        const cards = [...similarTrack.children];
        let currentSlide = 0;

        function visibleCards() {
            if (window.innerWidth <= 480) return 1;
            if (window.innerWidth <= 850) return 2;
            return 3;
        }

        function updateCarousel() {
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = Number.parseFloat(getComputedStyle(similarTrack).gap) || 0;
            const maxSlide = Math.max(0, cards.length - visibleCards());
            currentSlide = Math.min(currentSlide, maxSlide);
            similarTrack.style.transform = `translateX(-${currentSlide * (cardWidth + gap)}px)`;
        }

        previousProducts.addEventListener('click', () => { currentSlide = Math.max(0, currentSlide - 1); updateCarousel(); });
        nextProducts.addEventListener('click', () => { currentSlide = Math.min(cards.length - visibleCards(), currentSlide + 1); updateCarousel(); });
        window.addEventListener('resize', updateCarousel);
        updateCarousel();
    }

    document.querySelectorAll('.wishlist-button').forEach((button) => {
        button.addEventListener('click', () => button.classList.toggle('is-active'));
    });
});
