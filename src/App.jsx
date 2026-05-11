// App.jsx

import './App.css';

const projects = [
  {
    day: 1,
    title: 'Digital Clock',
    description:
      'Create a real-time digital clock using JavaScript. The time should update every second without refreshing the page.',
    link: './assets/pages/digital-clock.html',
  },
  {
    day: 2,
    title: 'Theme Toggle',
    description:
      'Build a dark/light mode toggle. Save user preference in localStorage so it persists after reload.',
    link: './assets/pages/theme-toggle.html',
  },
  {
    day: 3,
    title: 'Responsive Navbar',
    description:
      'Create a responsive navbar with a hamburger menu for mobile devices.',
    link: './assets/pages/responsive-navbar.html',
  },
  {
    day: 4,
    title: 'Image Slider',
    description:
      'Build an image slider with next/previous buttons and optional auto-slide feature.',
    link: './assets/pages/image-slider.html',
  },
  {
    day: 5,
    title: 'Form Validation',
    description:
      'Design a login/signup form with real-time validation and proper error messages.',
    link: './assets/pages/form-validation.html',
  },
  {
    day: 6,
    title: 'To-Do App (Basic)',
    description:
      'Create a basic to-do app where users can add and delete tasks dynamically.',
    link: './assets/pages/todo-app-basic.html',
  },
  {
    day: 7,
    title: 'To-Do App (Advanced)',
    description:
      'Enhance the to-do app with edit, mark complete, and localStorage functionality.',
    link: './assets/pages/todo-app-advanced.html',
  },
  {
    day: 8,
    title: 'Notes App',
    description:
      'Build a notes app where users can create and save notes using localStorage.',
    link: './assets/pages/note-app.html',
  },
  {
    day: 9,
    title: 'Weather App',
    description:
      'Create a weather app using an API to fetch and display real-time weather data.',
    link: './assets/pages/weather-app.html',
  },
  {
    day: 10,
    title: 'Product Filter UI',
    description:
      'Display a list of products and implement filtering based on category or search input.',
    link: './assets/pages/product-filter-app.html',
  },
  {
    day: 11,
    title: 'Quiz App',
    description:
      'Build a quiz app with multiple questions, score tracking, and timer functionality.',
    link: './assets/pages/quiz-app.html',
  },
  {
    day: 12,
    title: 'Password Generator',
    description:
      'Create a password generator with options like length, symbols, numbers, etc.',
    link: './assets/pages/password-generator.html',
  },
  {
    day: 13,
    title: 'Search with Debounce',
    description:
      'Implement a search input that delays API/function calls using debouncing.',
    link: './assets/pages/search-debounce.html',
  },
  {
    day: 14,
    title: 'Modal / Popup System',
    description:
      'Build a reusable modal component that can open and close with buttons.',
    link: './assets/pages/popup.html',
  },
  {
    day: 15,
    title: 'E-commerce Product Page',
    description:
      'Create a product listing page with UI and add-to-cart functionality.',
    link: './assets/pages/ecommerce-product.html',
  },
  {
    day: 16,
    title: 'Cart System',
    description:
      'Implement a cart system with quantity management and total price calculation.',
    link: './assets/pages/cart-system.html',
  },
  {
    day: 17,
    title: 'Login/Signup UI',
    description:
      'Build authentication UI with validation and store user data in localStorage.',
    link: './assets/pages/login-signup.html',
  },
  {
    day: 18,
    title: 'Dashboard UI',
    description:
      'Design a dashboard layout with sidebar, cards, and basic data display.',
    link: './assets/pages/dashboard.html',
  },
  {
    day: 19,
    title: 'Blog UI',
    description:
      'Create a blog page where posts are rendered dynamically from data.',
    link: './assets/pages/blog.html',
  },
  {
    day: 20,
    title: 'Final Project',
    description:
      'Choose and build a complete project like Netflix clone, portfolio, or dashboard.',
    link: './assets/pages/final-project.html',
  },
  {
    day: 21,
    title: 'Deployment',
    description:
      'Deploy your project using Netlify or Vercel and share on LinkedIn and GitHub.',
    link: './assets/pages/deployement.html',
  },
];

function App() {
  return (
    <div className="container">
      <h1 className="title">21 Days Frontend Challenge</h1>

      <div className="grid">
        {projects.map((project) => (
          <div className="card" key={project.day}>
            <div className="badge">Day {project.day}</div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <a href={project.link}>
              Go to link <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;