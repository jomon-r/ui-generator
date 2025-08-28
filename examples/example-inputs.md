# UI Generator Example Inputs

This file contains example text inputs for the UI generator and the resulting HTML output with animations and styling.

## Example 1: Login Page

### Input Text
```
Create a login page with a header that says Welcome Back, a form with email field labeled Email and password field labeled Password, and a submit button that says Sign In
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <header class="header animate-slideDown timing-medium delay-200">
      <h1>Welcome Back</h1>
    </header>
    <form class="form animate-fadeIn timing-medium delay-300">
      <div class="form-group">
        <label for="email" class="form-label">Email</label>
        <input type="email" id="email" name="email" class="form-control">
      </div>
      <div class="form-group">
        <label for="password" class="form-label">Password</label>
        <input type="password" id="password" name="password" class="form-control">
      </div>
      <button type="submit" class="btn btn-primary animate-zoomIn timing-fast delay-400">Sign In</button>
    </form>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 2: Product Card

### Input Text
```
Create a product card with image of smartphone, title iPhone 15 Pro, text that says Experience the latest technology with the new iPhone 15 Pro, and a button that says Buy Now
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <div class="card animate-slideUp timing-medium delay-300">
      <img src="https://source.unsplash.com/random/800x600/?smartphone" alt="smartphone" class="card-img animate-zoomIn timing-medium delay-200">
      <div class="card-body">
        <h3 class="card-title">iPhone 15 Pro</h3>
        <p class="card-text animate-fadeIn timing-medium delay-400">Experience the latest technology with the new iPhone 15 Pro</p>
        <button class="btn btn-primary animate-zoomIn timing-fast delay-400">Buy Now</button>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 3: Contact Form

### Input Text
```
Create a contact form with name field labeled Full Name, email field labeled Email Address, textarea field labeled Message, and a submit button that says Send Message
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <form class="form animate-fadeIn timing-medium delay-300">
      <div class="form-group">
        <label for="full-name" class="form-label">Full Name</label>
        <input type="text" id="full-name" name="full-name" class="form-control">
      </div>
      <div class="form-group">
        <label for="email-address" class="form-label">Email Address</label>
        <input type="email" id="email-address" name="email-address" class="form-control">
      </div>
      <div class="form-group">
        <label for="message" class="form-label">Message</label>
        <textarea id="message" name="message" class="form-control" rows="4"></textarea>
      </div>
      <button type="submit" class="btn btn-primary animate-zoomIn timing-fast delay-400">Send Message</button>
    </form>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 4: Navigation Bar with Hero Section

### Input Text
```
Create a navigation bar with links to Home, About, Services, and Contact, and a header that says Welcome to Our Website with text that says We provide the best services for your needs
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <nav class="navigation animate-slideLeft timing-medium delay-100">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
    <header class="header animate-slideDown timing-medium delay-200">
      <h1>Welcome to Our Website</h1>
    </header>
    <p class="text animate-fadeIn timing-medium delay-400">We provide the best services for your needs</p>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 5: Pricing Table

### Input Text
```
Create a pricing table with three cards: Basic plan at $9.99/month with 3 features, Pro plan at $19.99/month with 5 features, and Premium plan at $29.99/month with all features
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <div class="pricing-table">
      <div class="card animate-slideUp timing-medium delay-200">
        <div class="card-body">
          <h3 class="card-title">Basic Plan</h3>
          <p class="price">$9.99/month</p>
          <ul class="features">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
          </ul>
          <button class="btn btn-primary animate-zoomIn timing-fast delay-400">Choose Plan</button>
        </div>
      </div>
      
      <div class="card animate-slideUp timing-medium delay-300">
        <div class="card-body">
          <h3 class="card-title">Pro Plan</h3>
          <p class="price">$19.99/month</p>
          <ul class="features">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
            <li>Feature 4</li>
            <li>Feature 5</li>
          </ul>
          <button class="btn btn-primary animate-zoomIn timing-fast delay-500">Choose Plan</button>
        </div>
      </div>
      
      <div class="card animate-slideUp timing-medium delay-400">
        <div class="card-body">
          <h3 class="card-title">Premium Plan</h3>
          <p class="price">$29.99/month</p>
          <ul class="features">
            <li>All Features</li>
          </ul>
          <button class="btn btn-primary animate-zoomIn timing-fast delay-600">Choose Plan</button>
        </div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 6: FAQ Accordion

### Input Text
```
Create an accordion with question "What services do you offer?" and answer "We offer web development, mobile app development, and UI/UX design services."
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <div class="accordion animate-fadeIn timing-medium delay-300" id="accordion">
      <div class="accordion-item">
        <h2 class="accordion-header" id="heading0">
          <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse0" aria-expanded="true" aria-controls="collapse0">
            What services do you offer?
          </button>
        </h2>
        <div id="collapse0" class="accordion-collapse collapse show" aria-labelledby="heading0" data-bs-parent="#accordion">
          <div class="accordion-body">
            We offer web development, mobile app development, and UI/UX design services.
          </div>
        </div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 7: Full Landing Page

### Input Text
```
Create a landing page with navigation, hero section with heading "Transform Your Ideas Into Reality", three feature cards, a testimonial section, and a footer with copyright
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="container animate-fadeIn timing-medium delay-0">
    <nav class="navigation animate-slideLeft timing-medium delay-100">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Testimonials</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
    
    <header class="header hero-section animate-slideDown timing-medium delay-200">
      <h1>Transform Your Ideas Into Reality</h1>
      <p class="subtitle animate-fadeIn timing-medium delay-300">We help businesses grow with innovative solutions</p>
      <button class="btn btn-primary cta-button animate-zoomIn timing-fast delay-400">Get Started</button>
    </header>
    
    <section class="features-section">
      <h2 class="section-title animate-fadeIn timing-medium delay-300">Our Features</h2>
      
      <div class="card animate-slideUp timing-medium delay-400">
        <div class="card-body">
          <h3 class="card-title">Innovative Design</h3>
          <p class="card-text">Modern and user-friendly designs that engage your audience</p>
        </div>
      </div>
      
      <div class="card animate-slideUp timing-medium delay-500">
        <div class="card-body">
          <h3 class="card-title">Powerful Technology</h3>
          <p class="card-text">Built with the latest technologies for optimal performance</p>
        </div>
      </div>
      
      <div class="card animate-slideUp timing-medium delay-600">
        <div class="card-body">
          <h3 class="card-title">Expert Support</h3>
          <p class="card-text">Dedicated team to help you every step of the way</p>
        </div>
      </div>
    </section>
    
    <section class="testimonials-section animate-fadeIn timing-medium delay-700">
      <h2 class="section-title">What Our Clients Say</h2>
      
      <div class="testimonial animate-fadeIn timing-medium delay-800">
        <p class="quote">"Working with this team was an amazing experience. They delivered beyond our expectations."</p>
        <p class="author">- John Doe, CEO</p>
      </div>
    </section>
    
    <footer class="footer animate-slideUp timing-medium delay-900">
      <p>&copy; 2025 Your Company. All rights reserved.</p>
    </footer>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

## Example 8: Dashboard Layout

### Input Text
```
Create a dashboard with sidebar navigation, header with user profile, main content area with 3 cards showing statistics, and a data table
```

### Generated HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body>
  <div class="dashboard-container">
    <aside class="sidebar animate-slideRight timing-medium delay-100">
      <div class="logo">
        <h2>Dashboard</h2>
      </div>
      <nav class="sidebar-nav">
        <ul>
          <li><a href="#" class="active">Dashboard</a></li>
          <li><a href="#">Analytics</a></li>
          <li><a href="#">Reports</a></li>
          <li><a href="#">Users</a></li>
          <li><a href="#">Settings</a></li>
        </ul>
      </nav>
    </aside>
    
    <div class="main-content">
      <header class="dashboard-header animate-slideDown timing-medium delay-200">
        <h1>Dashboard Overview</h1>
        <div class="user-profile">
          <img src="https://source.unsplash.com/random/100x100/?portrait" alt="User" class="profile-image">
          <span class="username">John Doe</span>
        </div>
      </header>
      
      <div class="stats-container">
        <div class="card stat-card animate-zoomIn timing-medium delay-300">
          <div class="card-body">
            <h3 class="stat-title">Total Users</h3>
            <p class="stat-value">1,254</p>
            <p class="stat-change positive">+12% from last month</p>
          </div>
        </div>
        
        <div class="card stat-card animate-zoomIn timing-medium delay-400">
          <div class="card-body">
            <h3 class="stat-title">Revenue</h3>
            <p class="stat-value">$34,567</p>
            <p class="stat-change positive">+8% from last month</p>
          </div>
        </div>
        
        <div class="card stat-card animate-zoomIn timing-medium delay-500">
          <div class="card-body">
            <h3 class="stat-title">Active Projects</h3>
            <p class="stat-value">42</p>
            <p class="stat-change negative">-3% from last month</p>
          </div>
        </div>
      </div>
      
      <div class="table-container animate-fadeIn timing-medium delay-600">
        <h2>Recent Activities</h2>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Activity</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Alice Smith</td>
                <td>Created new project</td>
                <td>2025-08-27</td>
                <td>Completed</td>
              </tr>
              <tr>
                <td>Bob Johnson</td>
                <td>Updated profile</td>
                <td>2025-08-26</td>
                <td>Completed</td>
              </tr>
              <tr>
                <td>Carol Williams</td>
                <td>Submitted report</td>
                <td>2025-08-25</td>
                <td>Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

Each of these examples demonstrates how the UI generator creates HTML with animations and styling based on simple text descriptions. The animations are applied based on component type, with staggered delays for a more polished appearance.