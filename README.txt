PARANGABUHIAN WEAVING AND PROCESSING CENTER
Web-Based Ordering, Inventory, and Weaving Training Management System — Front-End Prototype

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
- Weaving Training Portal:
  * Trainee Registration (Name, Age, Address, Contact, Barangay, Experience level, Training Course, Batch/Schedule, Valid ID & Photo upload)
  * Trainee Application Status Lookup (Pending, Approved, Waitlisted, Rejected, Completed, Dropped)
  * Simulated SMS / Email Approval Notification ("Congratulations, you are approved for Batch 2 - Banig Weaving")
  * Auto-generated Printable Certificate of Completion with Trainee Name, Course, Trainer, Date, and Center Logo
  * Training Reports (Total trainees per course, Completed vs Drop-out, List of skilled weavers ready for center hiring)
- Demo admin dashboard (PIN: 2468)
- Order status updates and weaver assignment
- Raw material and finished product stock editing with low-stock alerts
- Basic sales and order reports
- CSV export of orders
- Browser localStorage saves demo data on the same browser/device

IMPORTANT LIMITATIONS
This is a working front-end prototype for capstone presentation and initial testing. It is NOT yet a production-ready online system.
- Orders and trainee registrations are stored only in the browser/device used to submit them.
- The real weaving center does not receive orders, trainee files, or SMS/Email notifications.
- No real GCash payment is processed.
- Admin PIN is a demo-only gate, not secure authentication.
- Inventory, trainee records, and reports are local demo data, not shared across users.
- Product names, prices, stock levels, batch schedules, and sample names are placeholders. Confirm actual details with Parangabuhian Weaving and Processing Center.

FILES
index.html  - Website structure (Ordering + Weaving Training)
style.css   - Responsive design, training layout, and printable certificate styling
app.js      - Catalog, cart, checkout, tracking, training registration, certificates, and demo admin logic
README.txt  - Setup and capstone notes
