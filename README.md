# Household Budget Management System

A web-based prototype for managing household expenses, calculating savings, and generating a budget summary.

## 🚀 Features
* **Real-time Calculations:** Automatically updates spending and remaining balance as you add items.
* **Category-based Inputs:** Organizes expenses into Housing, Food, Transportation, etc.
* **PHP Summary Generation:** Sends budget data to a separate PHP file for a clean, printable report.
* **Responsive Design:** Built with Bootstrap 5 for a modern, clean UI.

## 🛠️ Built With
* **HTML5 & CSS3**
* **Bootstrap 5** (CDN)
* **JavaScript** (Vanilla)
* **PHP** (Server-side processing)

## 💻 How to Run Locally (Using XAMPP)
Since this project uses PHP, it requires a local server environment.

1. **Install XAMPP:** Download and install XAMPP from [apachefriends.org](https://www.apachefriends.org/).
2. **Setup Folder:** - Navigate to `C:\xampp\htdocs`.
   - Create a folder named `budget`.
   - Place `index.html`, `script.js`, and `summary.php` inside that folder.
3. **Start Apache:** Open the XAMPP Control Panel and click **Start** next to Apache.
4. **Access the App:** Open your browser and go to: `http://localhost/budget/index.html`

## 📂 File Structure
* `index.html`: The main dashboard and input interface.
* `script.js`: Handles the cart logic and real-time calculations.
* `summary.php`: Receives POST data and displays the final budget report.
