# Saurabh Patankar - Portfolio Website

A modern, responsive portfolio website showcasing my projects, skills, and experience as a Computer Science student and developer.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on all devices
- **Dark/Light Mode**: Toggle between dark and light themes with persistent preferences
- **Smooth Animations**: AOS (Animate On Scroll) library for elegant page transitions
- **Interactive Elements**: Dynamic typing effect, smooth scrolling, and form validation
- **Modern UI/UX**: Clean, professional design with gradient accents and hover effects

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript functionality
├── assets/
│   ├── avatar.png      # Profile avatar image
│   └── resume.pdf      # Downloadable resume
└── README.md           # Project documentation (this file)
```

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup for accessibility and SEO
- **CSS3**: Modern styling with CSS variables, flexbox, and grid layouts
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation

### Libraries & Frameworks
- **AOS (Animate On Scroll)**: Scroll-triggered animations
- **Typed.js**: Dynamic typing effect for hero section
- **Font Awesome**: Icon support (via Unicode emojis)

## 📋 Code Documentation

### HTML Structure (`index.html`)

The website follows semantic HTML5 structure with clear sections:

1. **Header** (`<header>`): Sticky navigation bar with logo and menu links
2. **Hero Section** (`<section class="hero">`): Introduction with avatar and CTA buttons
3. **About Section** (`<section id="about">`): Personal bio and background
4. **Skills Section** (`<section id="skills">`): Technical skills with descriptions
5. **Projects Section** (`<section id="projects">`): Showcase of personal projects
6. **Education Section** (`<section id="education">`): Academic background
7. **Awards Section** (`<section id="awards">`): Achievements and recognition
8. **Contact Section** (`<section id="contact">`): Contact form and information
9. **Footer** (`<footer>`): Social links and copyright information

### CSS Architecture (`style.css`)

The stylesheet uses CSS custom properties (variables) for theme management:

```css
:root {
  /* Light Mode Colors */
  --bg-primary-light: #f8fafc;
  --accent-light: #3b82f6;
  /* Dark Mode Colors */
  --bg-primary-dark: #0f172a;
  --accent-dark: #60a5fa;
}
```

**Key Features:**
- **CSS Variables**: Dynamic theme switching without JavaScript manipulation
- **Flexbox & Grid**: Modern layout systems for responsive design
- **Media Queries**: Mobile-first responsive breakpoints
- **Gradient Effects**: Modern visual appeal with CSS gradients
- **Transitions**: Smooth animations for interactive elements

### JavaScript Functionality (`script.js`)

#### 1. Typed.js Animation
```javascript
const typed = new Typed("#typed-text", {
    strings: ["Web Developer", "AI Enthusiast", "Tech Innovator"],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true,
});
```
Creates the typing effect in the hero section.

#### 2. Smooth Scrolling Navigation
```javascript
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
```
Implements smooth scrolling for anchor links.

#### 3. AOS Initialization
```javascript
AOS.init({
    duration: 800,
    once: true,
});
```
Initializes scroll animations for page elements.

#### 4. Contact Form Validation
- Real-time field validation on blur and input
- Email format validation using regex
- Error message display
- Form submission handling with loading states

#### 5. Dark/Light Mode Toggle
- Theme preference saved in localStorage
- Smooth transitions between themes
- Icon updates dynamically (🌙/☀️)

#### 6. Scroll to Top Button
- Appears after scrolling 300px
- Smooth scroll animation to top
- Fixed positioning with hover effects

## 🎨 Design Principles

1. **Visual Hierarchy**: Clear typography scale and spacing
2. **Color Scheme**: 
   - Light Mode: Clean whites and slate grays with blue accents
   - Dark Mode: Deep slates with vibrant blue-purple gradients
3. **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation support
4. **Performance**: Optimized CSS, minimal JavaScript, fast load times

## 📱 Responsive Breakpoints

- **Desktop**: 1400px+ (Full layout with side-by-side projects)
- **Tablet**: 900px - 1399px (Adjusted spacing and layout)
- **Mobile**: < 900px (Single column, stacked layout)

## 🚀 Performance Optimizations

1. **CSS**: Single stylesheet with organized sections
2. **JavaScript**: Single script file with efficient event handlers
3. **Images**: Optimized avatar image, lazy loading ready
4. **External Libraries**: CDN links for AOS and Typed.js
5. **No jQuery**: Vanilla JavaScript for better performance

## 📝 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Setup Instructions

1. Clone or download the repository
2. Ensure all files are in the same directory:
   - `index.html`
   - `style.css`
   - `script.js`
   - `assets/` folder with `avatar.png` and `resume.pdf`
3. Open `index.html` in a web browser
4. For GitHub Pages deployment:
   - Push to GitHub repository
   - Enable GitHub Pages in repository settings
   - Select main branch as source

## 📄 License

This project is created for portfolio purposes. All rights reserved.

## 👤 Author

**Saurabh Patankar**
- Email: saurabhpatankar5@gmail.com
- GitHub: [@Saurabh-patankar](https://github.com/Saurabh-patankar)
- LinkedIn: [Saurabh Patankar](https://www.linkedin.com/in/saurabh-patankar-a36193209/)

---

**Note**: This portfolio website is built with vanilla HTML, CSS, and JavaScript for optimal performance and demonstrates modern web development practices.

