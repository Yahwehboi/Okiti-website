# 🛍️ Okiti Fragrance — Mini E-Commerce Store

> A stylish, fully functional e-commerce storefront built for a Nigerian perfume and fashion brand — allowing customers to browse collections, add to cart, and complete purchases via WhatsApp.

---

## 🔍 Problem Statement

Okiti Fragrance, a perfume and fashion brand, had no online store. Sales happened entirely through word of mouth and informal social media messaging. There was no professional way for customers to browse products, see prices, or place orders — meaning potential customers were lost every day.

This project delivered a clean, mobile-friendly store that showcases the brand's collections professionally and converts browsers into buyers through a seamless WhatsApp checkout flow.

---

## 🎯 Project Objectives

- Build a visually appealing product catalogue for perfumes and fashion items
- Display products with images, descriptions, and prices clearly
- Implement a shopping cart that lets customers select multiple items
- Calculate order totals automatically
- Route completed orders directly to the vendor's WhatsApp to finalise the transaction

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Cart Logic | Vanilla JavaScript |
| WhatsApp Integration | WhatsApp Click-to-Chat API |
| Responsive Design | CSS Flexbox & Grid |
| Version Control | Git / GitHub |

> *No backend required — this is a lightweight frontend store with WhatsApp as the checkout backend.*

---

## ✨ Features

### 🛒 Product Catalogue
- Clean product grid displaying perfume and fashion collections
- Each product card shows: product image, name, description, and price (₦)
- Organised by category (Perfumes / Fashion)
- Hover effects and smooth UI interactions

### 🛍️ Shopping Cart
- "Add to Cart" button on every product
- Cart updates in real time — item count shown in the navbar
- Cart sidebar/modal showing all selected items with quantities
- Increase, decrease, or remove items from cart
- Automatic total calculation as items are added or removed

### 💬 WhatsApp Checkout
- "Checkout" button generates a pre-filled WhatsApp message containing:
  - Customer's selected items
  - Quantities
  - Individual prices
  - Total order amount
- Customer is redirected to the vendor's WhatsApp with the order summary ready to send
- Vendor receives a clean, structured order to confirm and process

### 📱 Fully Responsive
- Optimised for mobile — most customers browse on their phones
- Works on all screen sizes from small Android phones to desktop

---

## 💬 WhatsApp Checkout Flow

```
Customer clicks "Checkout"
        ↓
JavaScript builds order summary message:
"Hello! I'd like to order:
- Okiti Oud Intense x1 — ₦8,500
- Noir Collection x2 — ₦15,000
Total: ₦23,500
Please confirm my order. Thank you!"
        ↓
WhatsApp opens with vendor's number pre-filled
        ↓
Customer sends the message
        ↓
Vendor confirms and arranges delivery/pickup
```

---

## 🔄 Development Process

### Phase 1 — Brand Understanding
- Reviewed the brand's product range, pricing, and target customers
- Chose a clean, luxury aesthetic to match the fragrance brand identity
- Planned product categories and card layout

### Phase 2 — Frontend Build
- Built responsive product grid with CSS Flexbox and Grid
- Designed product cards with image, name, price, and "Add to Cart" button
- Implemented cart functionality entirely in JavaScript — no page reloads

### Phase 3 — Cart Logic (JavaScript)
- Cart state managed in a JavaScript array of objects
- Add, remove, and quantity update functions
- Real-time total calculation on every cart change
- Cart persists during the browsing session

### Phase 4 — WhatsApp Integration
- On checkout, JavaScript loops through cart items to build the order string
- Encodes the message and appends to the WhatsApp API URL:
```javascript
const message = encodeURIComponent(orderSummary);
const whatsappURL = `https://wa.me/234XXXXXXXXXX?text=${message}`;
window.open(whatsappURL, '_blank');
```
- Tested across mobile and desktop browsers

### Phase 5 — Polish & Handover
- Added product images, final pricing, and brand copy
- Tested full user journey from landing to WhatsApp redirect
- Handed over to client with instructions for updating product listings

---

## 📈 Results & Impact

| Metric | Outcome |
|---|---|
| Online presence | Brand now has a professional storefront beyond social media |
| Customer experience | Customers can browse and order at any time, without waiting for a response |
| Order clarity | Vendor receives structured orders — no more confused WhatsApp messages |
| Mobile accessibility | Fully usable on the Android phones most customers use |

---

## 📸 Screenshots

![Okiti-Website](screenshots/Okiti.jpg)

---

## 🚀 How to View Locally

```bash
# Clone the repository
git clone https://github.com/Yahwehboi/okiti-fragrance.git

# Navigate to project folder
cd okiti-fragrance

# Open in browser
# Simply open index.html in any browser — no server required
```

Or open `index.html` directly by double-clicking the file.

**To update the WhatsApp number:**
Open `script.js` and find:
```javascript
const whatsappNumber = "234XXXXXXXXXX";
```
Replace with the vendor's number in international format (no + sign, no spaces).

---

## 🔮 Future Improvements

- Add product search and filter by price range or category
- Integrate a simple backend for inventory management
- Add customer order history (with email or phone login)
- Connect to Paystack or Flutterwave for direct online payment option
- Add Instagram feed integration to showcase new arrivals automatically

---

## 👤 Author

**Agboola Anuoluwapo David**
Data Analyst | Web Developer | CS Graduate

- 🌐 Portfolio: [yahwehboi.github.io](https://yahwehboi.github.io)
- 💼 LinkedIn: [linkedin.com/in/anuoluwapo-agboola-b11000195](https://linkedin.com/in/anuoluwapo-agboola-b11000195)
- 📧 agboolaanouluwapo@gmail.com

---

## 📄 License

MIT License — free to use and adapt for portfolio and educational purposes.
