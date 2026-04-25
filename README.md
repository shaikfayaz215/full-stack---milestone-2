# EventHub - Internal Department Event Booking Portal

## Live Demo
Check out the live version of the project here: 
**[Live Project Link](https://shaikfayaz215.github.io/full-stack---milestone-2/)**

## Description
EventHub is a modern, responsive web application built with React and Vite for booking internal department event tickets. The application features user authentication and a fast, interactive user interface powered by glassmorphism design principles.

## Features
- **User Authentication:** Login and Registration system. Credentials and sessions are stored securely in browser `localStorage`.
- **Event Ticket Booking:** Users can browse event details and securely reserve tickets.
- **Dynamic State Management:** Real-time updates to available ticket counts.
- **Booking Summary:** Generate a dynamic booking receipt upon successful reservation.
- **Responsive Design:** A fully mobile-responsive application with vibrant interactions and modern animations.

## Technologies Used
- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Vanilla CSS (Modern layouts, CSS Grid/Flexbox, Glassmorphism UI)
- **Deployment:** GitHub Pages

## Working of the Project

1. **Authentication Flow:** 
   When a user first launches the application, they are greeted by an authentication portal. They can either register for a new account (providing username, email, and password) or login with an existing account. The authentication data is securely maintained in the browser's `localStorage`.
   
2. **Dashboard & Event Discovery:**
   Upon a successful login, the user is navigated directly to the main portal viewing the complete Event Details. The number of dynamically available tickets updates in real-time.

3. **Reserving Tickets:**
   The user fills out their information and confirms the number of tickets they'd like to book through the Ticket Booking Form on the right panel.

4. **Confirmation Summary:**
   After checkout, immediately confirming the amount paid and reserved spaces, the user is shown a detailed success card summarizing the transaction. The tickets are automatically deducted from the total available pool. 

## How to Run Locally

If you'd like to run this application on your local machine:

1. Clone the repository:
   ```bash
   git clone https://github.com/shaikfayaz215/full-stack---milestone-2.git
   ```

2. Navigate into the directory:
   ```bash
   cd full-stack---milestone-2
   ```
   *(Note: The actual project folder in the repo is named as you checked it in)*

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the Vite development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173/` (or the port specified by Vite).
