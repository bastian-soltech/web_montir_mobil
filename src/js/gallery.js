
    document.addEventListener('DOMContentLoaded', function() {
        const galleryScroll = document.querySelector('.gallery-scroll');
        const dots = document.querySelectorAll('.gallery-dot');
        const prevBtn = document.querySelector('.scroll-btn.prev');
        const nextBtn = document.querySelector('.scroll-btn.next');
        
        // Calculate how many items are visible based on screen size
        function getVisibleItems() {
            return window.innerWidth >= 768 ? 3 : 1;
        }
        
        // Calculate scroll amount based on visible items
        function getScrollAmount() {
            const galleryItem = document.querySelector('.gallery-item');
            const itemWidth = galleryItem.offsetWidth + parseInt(getComputedStyle(galleryItem).marginRight);
            return itemWidth * getVisibleItems();
        }
        
        // Update dot indicators
        function updateDots() {
            const scrollPos = galleryScroll.scrollLeft;
            const scrollWidth = galleryScroll.scrollWidth - galleryScroll.clientWidth;
            const dotCount = dots.length;
            
            // Calculate active dot index
            let activeIndex = 0;
            if (scrollPos > 0) {
                activeIndex = Math.min(
                    dotCount - 1, 
                    Math.floor((scrollPos / scrollWidth) * dotCount)
                );
            }
            
            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeIndex);
            });
        }
        
        // Navigation buttons
        prevBtn.addEventListener('click', () => {
            galleryScroll.scrollBy({
                left: -getScrollAmount(),
                behavior: 'smooth'
            });
        });
        
        nextBtn.addEventListener('click', () => {
            galleryScroll.scrollBy({
                left: getScrollAmount(),
                behavior: 'smooth'
            });
        });
        
        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const scrollWidth = galleryScroll.scrollWidth - galleryScroll.clientWidth;
                const scrollPos = (index / dots.length) * scrollWidth;
                galleryScroll.scrollTo({
                    left: scrollPos,
                    behavior: 'smooth'
                });
            });
        });
        
        // Update dots on scroll
        galleryScroll.addEventListener('scroll', updateDots);
        
        // Update on resize
        window.addEventListener('resize', updateDots);
        
        // Initialize dots
        updateDots();
    });
