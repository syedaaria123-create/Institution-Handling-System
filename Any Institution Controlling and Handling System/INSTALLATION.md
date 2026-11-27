
# Institute Management System

## Installation Guide

### Requirements

* Firebase Account
* Web Browser
* Static Hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any web server)

---

## Step 1: Create a Firebase Project

1. Go to Firebase Console.
2. Click Create Project.
3. Enter a project name.
4. Complete the setup wizard.

---

## Step 2: Enable Authentication

1. Open Firebase Console.
2. Go to Authentication.
3. Click Get Started.
4. Open the Sign-in Method tab.
5. Enable Email/Password authentication.
6. Save changes.

---

## Step 3: Enable Firestore Database

1. Open Firestore Database.
2. Click Create Database.
3. Start in Production Mode or Test Mode.
4. Select a region.
5. Finish setup.

---

## Step 4: Create a Web App

1. Open Project Settings.
2. Click Add App.
3. Select Web App.
4. Register the application.
5. Copy the Firebase configuration.

Example:

const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT_ID",
storageBucket: "YOUR_PROJECT.appspot.com",
messagingSenderId: "YOUR_SENDER_ID",
appId: "YOUR_APP_ID"
};

---

## Step 5: Update Firebase Configuration

Open:

js/firebase-config.js

Replace the existing Firebase configuration with the configuration from your Firebase project.

Save the file.

---

## Step 6: Upload Project Files

Upload the project files to any hosting provider.

Supported Hosting:

* Netlify
* Vercel
* Cloudflare Pages
* GitHub Pages
* Traditional Web Hosting

---

## Step 7: Create Admin Account

Open:

signup.html

Create an Admin account using:

* Full Name
* Email Address
* Password

Only one Admin account is allowed.

---

## Step 8: Create Employee Accounts

Use the Signup page to create employee accounts.

Employee information is stored in:

Firestore → users

---

## Step 9: Test Features

Login as Admin and verify:

* Employee Management
* Task Assignment
* Attendance Management
* Notifications
* Payments

Login as Employee and verify:

* View Assigned Tasks
* View Attendance
* View Notifications
* View Payments

---

## Included Features

* Firebase Authentication
* Firestore Database
* Admin Dashboard
* Employee Dashboard
* Task Management
* Attendance Management
* Notification System
* Payment Management

---

## Support

Refer to the project documentation for customization and deployment instructions.

Software is provided as-is unless additional support is agreed separately.
## Important Note

Each purchaser must create and use their own Firebase project.

The included Firebase configuration is for demonstration purposes only and should be replaced before production use.

The seller is not responsible for Firebase billing, hosting costs, or third-party service charges incurred by the purchaser.

---

## License

This purchase grants a non-exclusive license to use, modify, and deploy the software.

The seller retains ownership of the original source code and may license or sell the software to additional customers.

