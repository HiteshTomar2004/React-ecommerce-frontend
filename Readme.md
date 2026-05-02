# E-Commerce Fullstack (Legacy V1)

>  **ARCHITECTURE NOTICE:** The backend code in this repository is considered **Legacy/Deprecated**. It utilizes a reference architecture that suffers from N+1 query problems, global state cart bugs, and inefficient per-item shipping calculations. 
>
> **I have engineered a completely rewritten, highly optimized backend for this project using Prisma and advanced database transactions. You can view the superior V2 Backend Architecture here:**
> **[Link to my New E-Commerce Backend Repo](https://github.com/YourUsername/Your-New-Backend-Repo-Name)**

---

## About This Repository

This repository contains the original "Version 1" full-stack code for my e-commerce application. It includes both the React frontend and the initial Node/Express backend. 

While the frontend UI is fully functional, the backend in this specific repository was built using an older reference architecture. It served as a great learning prototype but was ultimately retired due to scalability limits.

### Why the Backend was Deprecated:
1. **The N+1 Query Problem:** The checkout routes executed inside loops, causing dozens of unnecessary database calls per transaction.
2. **Naive Shipping Logic:** It calculated shipping on a "per-item" basis rather than bundling orders into single boxes for flat-rate/free shipping thresholds.
3. **Lack of Historical Snapshotting:** Delivery dates and prices relied on live data rather than being permanently snapshotted to the receipt at the time of purchase.

**All of these issues have been solved in the [V2 Backend](https://github.com/YourUsername/Your-New-Backend-Repo-Name).**

## Tech Stack (Legacy)
* **Frontend:** React.js
* **Backend:** Node.js, Express
* **Database / ORM:** Sequelize (Replaced by Prisma in V2)

---

## Running This Legacy Code (Local Development)

If you wish to run this older version of the full-stack app for reference:

1. Clone this repository to your local machine.
2. Navigate into the frontend and backend directories and run npm install to grab the dependencies.
3. Start the application by running npm run dev in both directories.

---
*Note: I am currently in the process of wiring the frontend from this repository to the new V2 Prisma backend!*