class Carousel3D {
    constructor(config = {}) {
        this.config = config;

        // DOM elements
        this.container = document.querySelector(config.container);
        this.carousel = null;
        this.pagination = null;

        // State
        this.headPos = 0;
        this.currentIndex = 0;
        this.totalSlides = this.config.slides.length;
        this.autoRotateTimer = null;

        // Drag state
        this.dragState = {
            isDragging: false,
            startX: 0,
            currentX: 0,
            threshold: 50
        };
    }

    /**
     * Initialize the carousel
     */
    init() {
        this.carousel = document.createElement('div');
        this.carousel.classList.add('carousel');
        this.container.appendChild(this.carousel);

        this.pagination = document.createElement('div');
        this.pagination.classList.add('pagination');
        this.container.appendChild(this.pagination);

        this.createCarousel(this.config.slides, this.config.numberOfSlides);
        this.createPagination();
        this.attachEventListeners();

        if (this.config.autoRotate) {
            this.startAutoRotate();
        }
    }

    /**
     * Create carousel
     * @param {Array} slides - Array of slide objects
     * @param {number} numberOfSlides - Number of slides to create
     */
    createCarousel(slides, numberOfSlides = 3) {
        /**
         * Front row of images (Main slider - fixed 3 items)
         */
        for (let i = 0; i < numberOfSlides; i++) {
            const item = document.createElement('div');
            const img = document.createElement('img');

            item.classList.add('item');
            item.setAttribute('data-pos', i);
            img.src = slides[this.headPos].image;

            item.appendChild(img);
            this.carousel.appendChild(item);

            if (this.headPos === this.totalSlides - 1) {
                this.headPos = 0;
            } else {
                this.headPos++;
            }
        }

        /**
         * Back row of placeholder images (fixed 3 items)
         * If total slides are exactly 3 than it will show the same in the back row as in the front
         * If total slides are more than 3 and less than 6 then it will show the remaining items and repeat the first for remaining items
         * If total slides are more than 6 then it will show 3 in back and keep the remaining somewhere and will display on rotation
         */
        for (let i = 0; i < numberOfSlides; i++) {
            const item = document.createElement('div');
            const img = document.createElement('img');

            item.classList.add('item');
            item.setAttribute('data-pos', i + 3);
            img.src = slides[this.headPos].image;

            item.appendChild(img);
            this.carousel.appendChild(item);

            if (this.headPos === this.totalSlides - 1) {
                this.headPos = 0;
            } else {
                this.headPos++;
            }
        }
    }

    /**
     * Create pagination dots
     */
    createPagination() {
        if (!this.pagination) return;

        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');

            if (i === this.currentIndex) {
                dot.classList.add('active');
            }

            dot.addEventListener('click', () => this.goToSlide(i));
            this.pagination.appendChild(dot);
        }
    }

    /**
     * Update pagination dots
     */
    updatePagination() {
        if (!this.pagination) return;

        const dots = this.pagination.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    /**
     * Navigate to next slide
     */
    nextSlide() {
        /**
         * Swap the data-pos value toward left by one
         */

        for (let i = 0; i < this.carousel.children.length; i++) {
            let item = this.carousel.children[i];
            let pos = parseInt(item.getAttribute('data-pos'));

            if (pos === 0) {
                if (this.totalSlides > 6) {
                    if (this.headPos < this.totalSlides) {
                        item.children[0].src = this.config.slides[this.headPos].image;

                        if (this.headPos === this.totalSlides - 1) {
                            this.headPos = 0;
                        } else {
                            this.headPos++;
                        }
                    }
                }
                pos = 5;
            } else {
                pos--;
            }

            item.setAttribute('data-pos', pos);
        }

        if (this.currentIndex === this.totalSlides - 1) {
            this.currentIndex = 0;
        } else {
            this.currentIndex++;
        }
        this.updatePagination();
    }

    /**
     * Navigate to previous slide
     */
    prevSlide() {
        for (let i = 0; i < this.carousel.children.length; i++) {
            let item = this.carousel.children[i];
            let pos = parseInt(item.getAttribute('data-pos'));

            if (pos === 5) {
                item.children[0].src = this.config.slides[this.headPos].image;

                if (this.headPos === 0) {
                    this.headPos = this.totalSlides - 1;
                } else {
                    this.headPos--;
                }

                pos = 0;
            } else {
                pos++;
            }

            item.setAttribute('data-pos', pos);
        }

        if (this.currentIndex === 0) {
            this.currentIndex = this.totalSlides - 1;
        } else {
            this.currentIndex--;
        }
        this.updatePagination();
    }

    /**
     * Go to specific slide
     * @param {number} index - Target slide index
     */
    goToSlide(index) {
        if (index === this.currentIndex) return;

        let targetIndex = index;

        let interval = setInterval(() => {
            if (targetIndex < this.currentIndex) {
                this.prevSlide();
            } else if (targetIndex > this.currentIndex) {
                this.nextSlide();
            }

            if (this.currentIndex === targetIndex) {
                clearInterval(interval);
            }
        }, 100);
    }

    /**
     * Start auto-rotation
     */
    startAutoRotate() {
        this.autoRotateTimer = setInterval(() => {
            this.nextSlide();
        }, this.config.autoRotateInterval);
    }

    /**
     * Stop auto-rotation
     */
    stopAutoRotate() {
        if (this.autoRotateTimer) {
            clearInterval(this.autoRotateTimer);
            this.autoRotateTimer = null;
        }
    }

    /**
     * Handle drag start
     * @param {number} clientX - X coordinate
     */
    handleDragStart(clientX) {
        if (!this.config.enableDrag) return;

        this.dragState.isDragging = true;
        this.dragState.startX = clientX;
        this.dragState.currentX = clientX;
        this.carousel.style.cursor = 'grabbing';
    }

    /**
     * Handle drag move
     * @param {number} clientX - X coordinate
     */
    handleDragMove(clientX) {
        if (!this.dragState.isDragging) return;

        this.dragState.currentX = clientX;
    }

    /**
     * Handle drag end
     */
    handleDragEnd() {
        if (!this.dragState.isDragging) return;

        const dragDistance = this.dragState.currentX - this.dragState.startX;
        let isDraggingLeft = dragDistance < 0;
        let isDraggingRight = dragDistance > 0;

        // Check if drag distance exceeds threshold
        if (Math.abs(dragDistance) > this.dragState.threshold) {
            if (isDraggingRight) {
                this.prevSlide();
            } else if (isDraggingLeft) {
                this.nextSlide();
            }
        }

        this.dragState.isDragging = false;
        this.carousel.style.cursor = 'grab';
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Keyboard navigation
        if (this.config.enableKeyboard) {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    this.prevSlide();
                } else if (e.key === 'ArrowRight') {
                    this.nextSlide();
                }
            });
        }

        // Mouse drag navigation
        if (this.config.enableDrag) {
            this.carousel.style.cursor = 'grab';

            this.carousel.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.handleDragStart(e.clientX);
            });

            document.addEventListener('mousemove', (e) => {
                this.handleDragMove(e.clientX);
            });

            document.addEventListener('mouseup', () => {
                this.handleDragEnd();
            });
        }

        // Touch/swipe navigation
        if (this.config.enableTouch) {
            this.carousel.addEventListener('touchstart', (e) => {
                this.handleDragStart(e.touches[0].clientX);
            }, { passive: true });

            this.carousel.addEventListener('touchmove', (e) => {
                this.handleDragMove(e.touches[0].clientX);
            }, { passive: true });

            this.carousel.addEventListener('touchend', () => {
                this.handleDragEnd();
            });
        }

        // Pause auto-rotate on hover
        if (this.config.autoRotate) {
            this.carousel.addEventListener('mouseenter', () => {
                this.stopAutoRotate();
            });

            this.carousel.addEventListener('mouseleave', () => {
                this.startAutoRotate();
            });
        }
    }
}