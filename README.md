# React Nested State Profile App

This project demonstrates how to manage and update **nested state** in React using the `useState` hook.  
The app allows the user to update a nested `address` object inside a `userProfile` state object.

## How to Run
1. Install dependencies:
npm install
2. Start the development server:
npm run dev
3. Open the app in your browser:
http://localhost:5173/


## Features
- Displays a user profile with nested address data
- Allows updating nested state using an update function
- Shows updated values immediately in the UI

## Normal Test Cases
1. Address: 5000 — Street: Main St — City: Seattle — Country: USA  
2. Address: 22 — Street: Market Rd — City: London — Country: UK  
3. Address: 101 — Street: Pine Ave — City: Portland — Country: USA  

## Edge Test Cases
1. All fields empty  
2. Very long text (50+ characters)  
3. Special characters: `!@#$%^&*()`  

## Technologies Used
- React
- Vite
- JavaScript
