# AUTOMATED-ORDER-TAKING-SYSTEM
A real-time, multi-user canteen ordering system built with Python Flask and Socket.IO, implementing four core Data Structures — Array, Linked List, Queue, and Stack — as the backbone of every operation. The credentials for admin username and password are PDCSK and NTR respectively.
📌Overview
Smart Canteen is a full-stack web application that digitises the entire food ordering process in a college canteen. Customers browse a live menu, place orders, and track their preparation status in real time. The kitchen administrator manages orders through a dedicated dashboard, controls item availability, and signals when orders are ready for pickup — all without a single page refresh.
This project was built as part of the Data Structures & Algorithms course at Amrita School of Artificial Intelligence, Coimbatore, to demonstrate practical, real-world implementation of DSA concepts inside a working production-grade system.

✨ Features
👤 Customer Side

Role-based login — Enter as Customer or Administrator from the home screen
Live menu — 20 vegetarian items across categories: South Indian, Breads, Rice, Curries, Starters, Beverages, and Desserts — each with a real food photo, price, and description
Smart ordering — Select item quantity (1–3), deselect by tapping minus below 1, see the running cart badge update live
Order review — Visual linked-list representation of your cart with per-item pricing and grand total before checkout
Token system — A unique token number (1–10) is assigned the moment you checkout
15-second cancel window — Changed your mind? Cancel within 15 seconds of placing the order
Real-time preparation timer — 30-second animated countdown while the kitchen cooks
Order ready notification — Instant alert the moment the kitchen hands your order over
Collection confirmation — "Did you collect your order?" with Yes / No response
Waiting room — If all 10 slots are full, you're placed in a waiting room that automatically claims a slot the instant one frees up — no manual refresh needed

👨‍🍳 Administrator Side

Secured login — Username and password protected kitchen dashboard
Live order feed — Every new order appears on the admin screen in real time via Socket.IO
Synced timers — 15-second cancel-wait phase followed by a 30-second cooking timer, perfectly in sync with the customer's screen
Give the Order button — Appears only after the cooking timer completes; clicking it triggers the customer's "ready" notification
Order completion tracking — Cards update to show: Cooking → Ready → ✅ Customer received / ⚠️ Customer didn't receive
Stock management — Toggle any of the 20 items between "In Stock" and "Out of Stock" with a single click; the change reflects on every customer's menu instantly without a page reload


🏗️ Data Structures Used
ModuleData StructureWhere & WhyModule 1Array (Python List)Stores all 20 menu items. get_menu_with_stock() traverses in O(n); get_item_by_id() does O(n) linear search. An additional Python Set tracks out-of-stock items with O(1) lookup.Module 2Singly Linked ListEvery order is a node (OrderNode) with a pointer to the next. Supports O(n) append, remove, update, and traversal. Each node carries a unique order_id (UUID) so reused token numbers never collide across different customers.Module 3FIFO Queuecollections.deque manages tokens 1–10. get_token() dequeues from the front; return_token() re-inserts at the front (appendleft) for immediate reuse. The 11th customer is held in a polling waiting room.Module 4LIFO StackTracks recent orders for the 15-second cancellation window. push() records the order with a timestamp; cancel_by_order_id() searches from the top and pops only if within the window.Module 5Queue (Order Completion Tracking)The _active set inside TokenQueue tracks every in-progress order. get_token() moves a token from _available → _active (order started). return_token() moves it from _active → _available (order completed), freeing the slot for the next customer.

🛠️ Tech Stack
LayerTechnologyBackendPython 3, FlaskReal-timeFlask-SocketIO, Socket.IO v4FrontendHTML5, CSS3, Vanilla JavaScriptFontsGoogle Fonts — PoppinsDataIn-memory (all 5 DSA modules)
📁 Project Structure
smart-canteen/
│
├── app.py                        # Main Flask app — all routes & Socket.IO events
├── download_images.py            # One-time script to fetch real food photos locally
├── requirements.txt
│
├── modules/
│   ├── menu_array.py             # MODULE 1: Array — menu storage & stock tracking
│   ├── linkedlist_module.py      # MODULE 2: Linked List — order node management
│   ├── queue_module.py           # MODULE 3 & 5: Queue — token assignment & completion
│   └── stack_module.py           # MODULE 4: Stack — 15-second cancellation window
│
├── templates/
│   ├── login.html                # Role selection (Customer / Admin)
│   ├── customer_name.html        # Name entry with disabled → enabled Continue button
│   ├── menu.html                 # 20-item menu with real-time OOS updates
│   ├── order_review.html         # Cart review with linked-list visual & total price
│   ├── order_status.html         # Live status page — timers, ready alert, collection
│   ├── waiting_room.html         # Auto-polling page for the 11th customer
│   ├── admin.html                # Kitchen dashboard with synced timers
│   ├── admin_login.html          # Secured admin login
│   └── stock_management.html     # Toggle item stock status
│
└── static/
    ├── style.css                 # Complete stylesheet for all pages
    ├── script.js
    └── images/                   # Food photos (populated by download_images.py)
