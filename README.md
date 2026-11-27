# Automation Exercise — Playwright Test Automation Framework

End-to-end UI test automation framework built with **Playwright** and **JavaScript**, implementing the **Page Object Model (POM)** design pattern for [Automation Exercise](https://automationexercise.com/).

## Tech Stack
- **Framework:** Playwright Test
- **Language:** JavaScript (ES Modules)
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions

## Project Structure
```text
automationexercise-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── ProductsPage.js
│   ├── ProductDetailPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── PaymentPage.js
│   └── ContactUsPage.js
├── test-data/
│   ├── users.js
│   ├── products.js
│   └── payment.js
├── tests/
│   ├── auth/
│   │   ├── register-user.spec.js
│   │   ├── valid-login.spec.js
│   │   ├── invalid-login.spec.js
│   │   ├── logout.spec.js
│   │   └── register-existing-email.spec.js
│   ├── navigation/
│   │   ├── header-navigation.spec.js
│   │   ├── contact-us-form.spec.js
│   │   ├── home-subscription.spec.js
│   │   ├── cart-subscription.spec.js
│   │   └── scroll-up-down.spec.js
│   ├── products/
│   │   ├── view-all-products.spec.js
│   │   ├── search-product.spec.js
│   │   ├── view-category-products.spec.js
│   │   ├── view-brand-products.spec.js
│   │   └── add-product-review.spec.js
│   ├── cart/
│   │   ├── add-products-to-cart.spec.js
│   │   ├── verify-product-quantity.spec.js
│   │   ├── remove-from-cart.spec.js
│   │   ├── search-and-verify-cart.spec.js
│   │   └── add-recommended-item.spec.js
│   └── checkout/
│       ├── register-while-checkout.spec.js
│       ├── register-before-checkout.spec.js
│       ├── login-before-checkout.spec.js
│       ├── verify-address-details.spec.js
│       └── download-invoice.spec.js
├── playwright.config.js
└── package.json
```

## Getting Started

1. **Clone the repository**
   - `git clone <your-repo-url>`
   - `cd automationexercise-playwright`

2. **Install dependencies and browsers**
   - `npm install`
   - `npx playwright install`

3. **Run all tests**
   - `npx playwright test`

4. **View the HTML test report**
   - `npx playwright show-report`

## Test Coverage Progress

### Auth (`tests/auth/`)
- [ ] **TC 01:** Register User *(in progress)*
- [ ] **TC 02:** Login User with correct email and password
- [ ] **TC 03:** Login User with incorrect email and password
- [ ] **TC 04:** Logout User
- [ ] **TC 05:** Register User with existing email

### Navigation & General (`tests/navigation/`)
- [ ] **TC 06:** Contact Us Form
- [ ] **TC 07:** Verify Test Cases Page
- [ ] **TC 10:** Verify Subscription in home page
- [ ] **TC 11:** Verify Subscription in Cart page
- [ ] **TC 25:** Verify Scroll Up using 'Arrow' button and Scroll Down functionality
- [ ] **TC 26:** Verify Scroll Up without 'Arrow' button and Scroll Down functionality

### Products (`tests/products/`)
- [ ] **TC 08:** Verify All Products and product detail page
- [ ] **TC 09:** Search Product
- [ ] **TC 18:** View Category Products
- [ ] **TC 19:** View & Cart Brand Products
- [ ] **TC 21:** Add review on product

### Cart (`tests/cart/`)
- [ ] **TC 12:** Add Products in Cart
- [ ] **TC 13:** Verify Product quantity in Cart
- [ ] **TC 17:** Remove Products From Cart
- [ ] **TC 20:** Search Products and Verify Cart After Login
- [ ] **TC 22:** Add to cart from Recommended items

### Checkout (`tests/checkout/`)
- [ ] **TC 14:** Place Order: Register while Checkout
- [ ] **TC 15:** Place Order: Register before Checkout
- [ ] **TC 16:** Place Order: Login before Checkout
- [ ] **TC 23:** Verify address details in checkout page
- [ ] **TC 24:** Download Invoice after purchase order