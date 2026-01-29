# 3D Rotating Carousel

A lightweight, responsive, and touch-enabled 3D carousel implementation using Vanilla JavaScript and CSS3 3D transforms.

## Features

- **3D Effect**: A depth-based circular carousel.
- **Responsive Design**: Scales dynamically.
- **Touch & Drag Support**: Fully interactive on mobile devices and desktop (mouse drag).
- **Keyboard Navigation**: Support for arrow keys (Left/Right) to navigate slides.
- **Auto-Rotation**: Smooth auto-rotation that pauses on hover.
- **Interactive Pagination**: Clickable dots to jump to specific slides.
- **Infinite Loop**: Seamlessly loops through slides.

## Installation

1.  **Clone the repository** (or copy the files):
    -   `carousel3D.js`
    -   `carousel3D.css`

2.  **Include the files** in your HTML:

    ```html
    <link rel="stylesheet" href="carousel3D.css">
    <link rel="stylesheet" href="style.css"> <!-- structural styles -->
    
    <!-- ... body content ... -->
    
    <script src="carousel3D.js"></script>
    <script src="script.js"></script> <!-- Your initialization script -->
    ```

## Usage

### 1. HTML Structure

Create a container element where the carousel will be mounted.

```html
<div class="container"></div>
```

### 2. Initialization

Initialize the carousel in your JavaScript file (`script.js`).

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const carousel = new Carousel3D({
        container: '.container',
        autoRotate: true,
        autoRotateInterval: 2000,
        enableKeyboard: true,
        enableTouch: true,
        enableDrag: true,
        slides: [
            { id: 1, image: './images/1.jpg' },
            { id: 2, image: './images/2.jpg' },
            { id: 3, image: './images/3.jpg' },
            // Add as many slides as you need
        ]
    });

    carousel.init();
});
```

## Configuration

The `Carousel3D` constructor accepts a config object with the following properties:

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `container` | `String` | Required | Selector query for the container element (e.g., `.container`) |
| `slides` | `Array` | `[]` | Array of slide objects (must contain `image` property) |
| `autoRotate` | `Boolean` | `false` | Enable/disable automatic rotation |
| `autoRotateInterval`| `Number` | `2000` | Time in ms between auto-rotations |
| `enableKeyboard` | `Boolean` | `false` | Enable arrow key navigation |
| `enableTouch` | `Boolean` | `false` | Enable touch swipe navigation on mobile |
| `enableDrag` | `Boolean` | `false` | Enable mouse drag navigation on desktop |
| `numberOfSlides` | `Number` | `3` | Number of visible slides in the front row |

## CSS Customization

The size of the carousel is controlled by CSS variables in `carousel3D.css`. You can override these in your own CSS or media queries:

```css
:root {
    --carousel-width: 400px;
    --carousel-height: 400px;
}

@media (max-width: 768px) {
    :root {
        --carousel-width: 300px;
        --carousel-height: 300px;
    }
}
```

The 3D transforms will automatically calculate their positions relative to these variables.
