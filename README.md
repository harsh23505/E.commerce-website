# CourseHub - E-Commerce Course Platform

A modern, responsive e-commerce website for selling online courses built with vanilla HTML, CSS, and JavaScript.

## Features

- **Landing Page**: Attractive hero section, platform benefits, and featured courses
- **Course Catalog**: Browse and filter courses by category, price, and level
- **Course Details**: Detailed course information, curriculum, and reviews
- **User Authentication**: Login and signup functionality with localStorage
- **Shopping Cart**: Add/remove courses, view cart summary
- **Checkout Process**: Secure checkout form with payment information
- **User Dashboard**: View purchased courses, track progress, and manage certificates
- **About & Contact Pages**: Company information and contact form
- **Responsive Design**: Mobile-friendly layout that works on all devices

## Pages

1. **index.html** - Home/Landing page
2. **courses.html** - Course catalog with filtering
3. **course-detail.html** - Individual course details
4. **login.html** - User login
5. **signup.html** - User registration
6. **cart.html** - Shopping cart
7. **checkout.html** - Checkout process
8. **dashboard.html** - User dashboard
9. **about.html** - About us page
10. **contact.html** - Contact page with form

## Project Structure

```
e.commerce/
├── index.html
├── courses.html
├── course-detail.html
├── login.html
├── signup.html
├── cart.html
├── checkout.html
├── dashboard.html
├── about.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── courses.js
│   ├── course-detail.js
│   ├── auth.js
│   ├── cart.js
│   ├── checkout.js
│   ├── dashboard.js
│   └── contact.js
├── data/
│   └── courses.json
└── README.md
```

## How to Run

1. Simply open `index.html` in your web browser
2. No build process or server required
3. All functionality works client-side using localStorage

## User Flow

1. **Browse Courses**: Users can browse the course catalog on the home page or courses page
2. **View Details**: Click on any course to see detailed information, curriculum, and reviews
3. **Add to Cart**: Add courses to the shopping cart
4. **Create Account**: Sign up for a new account (required for checkout)
5. **Checkout**: Complete the purchase process
6. **Access Courses**: Purchased courses appear in the user dashboard
7. **Track Progress**: View learning progress and certificates in the dashboard

## Features Implementation

### Authentication
- User registration and login
- Session management using localStorage
- Protected routes (dashboard, checkout)

### Shopping Cart
- Add/remove courses
- Cart persistence using localStorage
- Coupon code system

### Payment Processing
- Simulated payment processing
- Form validation
- Order summary

### User Dashboard
- View purchased courses
- Track learning progress
- Access certificates
- Update account settings

### Course Management
- 8 sample courses across different categories
- Course filtering and search
- Sorting options (popular, newest, price, rating)

## Technical Details

- **No Frameworks**: Pure HTML, CSS, and JavaScript
- **LocalStorage**: Used for user data, cart, and session management
- **Responsive**: Mobile-first design with CSS Grid and Flexbox
- **Icons**: Font Awesome for icons
- **Data**: Course data stored in JSON format

## Customization

### Adding New Courses
Edit the `courses` array in `js/main.js` or `data/courses.json`:

```javascript
{
    id: 9,
    title: "Your Course Title",
    instructor: "Instructor Name",
    category: "web-development",
    price: 99.99,
    originalPrice: 199.99,
    rating: 4.8,
    students: 1000,
    duration: "40 hours",
    level: "beginner",
    description: "Course description...",
    curriculum: [...],
    reviews: [...]
}
```

### Styling
All styles are in `css/styles.css`. The CSS uses CSS variables for easy theming:

```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #10b981;
    --text-color: #1f2937;
    /* ... more variables */
}
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Future Enhancements

- Backend integration for real authentication and payments
- Database integration for course and user data
- Real payment gateway integration (Stripe, PayPal)
- Course video player
- Progress tracking with database
- Certificate generation (PDF)
- User reviews and ratings
- Instructor dashboard
- Admin panel
- Email notifications

## License

This project is for educational purposes.

## Support

For issues or questions, please use the contact form on the website.