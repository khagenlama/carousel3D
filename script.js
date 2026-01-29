document.addEventListener('DOMContentLoaded', () => {
    const carousel = new Carousel3D({
        container: '.container',
        autoRotate: true,
        autoRotateInterval: 2000,
        enableKeyboard: true,
        enableTouch: true,
        enableDrag: true,
        slides: [
            {
                id: 1,
                image: './images/1.jpg'
            },
            {
                id: 2,
                image: './images/2.jpg'
            },
            {
                id: 3,
                image: './images/3.jpg'
            },
            {
                id: 4,
                image: './images/4.jpg'
            },
            {
                id: 5,
                image: './images/5.jpg'
            },
            {
                id: 6,
                image: './images/6.jpg'
            },
            {
                id: 7,
                image: './images/7.jpg'
            }
        ]
    });

    carousel.init();
});
