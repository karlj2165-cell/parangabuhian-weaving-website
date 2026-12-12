PARANGABUHIAN WEAVING AND PROCESSING CENTER
Web-Based Ordering and Inventory Management System — Front-End Prototype

HOW TO OPEN
1. Extract the ZIP file.
2. Open the extracted folder.
3. Double-click index.html. It should open in your browser.
4. Internet is only needed to load the optional Google Fonts. The core website works offline.

DEMO FEATURES
- Product catalog with category filters and search
- Product customization: size, material, color, pattern, quantity
- Automatic estimated price computation
- Shopping cart and demo checkout
- Pickup, delivery, bulk order, and payment selection (GCash is simulated)
- Tracking number and order status tracking
- Demo admin dashboard (PIN: 2468)
- Order status updates and weaver assignment
- Raw material and finished product stock editing with low-stock alerts
- Basic sales and order reports
- CSV export of orders
- Browser localStorage saves demo data on the same browser/device

IMPORTANT LIMITATIONS
This is a working front-end prototype for capstone presentation and initial testing. It is NOT yet a production-ready online system.
- Orders are stored only in the browser/device used to place them.
- The real weaving center does not receive orders or notifications.
- No real GCash payment is processed.
- Admin PIN is a demo-only gate, not secure authentication.
- Inventory and reports are local demo data, not shared across users.
- Product names, prices, stock levels, and sample weaver names are placeholders. Confirm actual details with Parangabuhian Weaving and Processing Center.
- The sample products use illustrative CSS artwork, not official product photographs.

BEFORE DEPLOYMENT
1. Confirm product list, photos, prices, customization rules, and stock.
2. Confirm actual contact number, business hours, pickup and delivery arrangements.
3. Replace demo admin PIN with secure server-side authentication.
4. Add a backend and shared database (for example, Flask + SQLite/PostgreSQL or Firebase).
5. Add role-based accounts for admin and weavers.
6. Add server-side validation, secure order storage, backups, privacy notice, and HTTPS.
7. Integrate a real payment provider only after the center has an approved merchant account.

FILES
index.html  - Website structure
style.css   - Responsive design and styling
app.js      - Catalog, cart, checkout, tracking, and demo admin logic
README.txt  - Setup and capstone notes
