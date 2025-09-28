FullStack Intern Coding Challenge
This project is a MERN-based full-stack web application built with TypeScript and TailwindCSS. The platform enables users, store owners, and system administrators to interact in a store rating system.
Users can register, browse stores, and submit ratings. 
Store owners can monitor ratings on their stores. 
Administrators have full control over users, stores, and analytics.

Tech Stack
Frontend: React.js (TypeScript, TailwindCSS, React Hook Form for validations)
Backend: Node.js + Express.js (TypeScript)
Database: MongoDB (Mongoose ODM)
Authentication: JWT-based login system
Form Validations:
Email: Must be a valid format
Password: 8–16 characters, must include at least 1 uppercase letter & 1 special character
Address: Max 400 characters
Note: Name validation has been removed in this implementation

User Roles & Functionalities
System Administrator
Add new stores, normal users, and admin users
Dashboard showing:
Total users
Total stores
Total submitted ratings
Manage users (view, add, filter by name/email/address/role)
Manage stores (view with ratings)
View full user details (store owner ratings included)
Logout

Normal User
Register & log in
Update password
Browse/search stores (by name & address)
View store details:
Store name
Address
Overall rating
User’s submitted rating
Submit/modify ratings (1–5)
Logout
Store Owner
Log in
Update password
Dashboard showing:
List of users who rated their store
Average rating of their store
Logout

Additional Features
Sorting (asc/desc) on key fields (name, email, role, etc.)
Filtering on listings (users & stores)
Secure password storage with bcrypt
Proper database schema design (MongoDB + Mongoose)

Responsive UI with TailwindCSS
