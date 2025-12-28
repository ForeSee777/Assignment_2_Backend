# Travel Info Dashboard (Assignment 2)

This project is a backend-focused web application that aggregates travel data. It integrates three external APIs to provide users with weather conditions, country details, and upcoming public holidays for a specific location.

## 📋 Objectives
The goal of this assignment is to implement **Server-Side API Integration**. The browser never communicates directly with external APIs; instead, it requests data from our Node.js server, which acts as a secure gateway.

---

## ⚙️ Setup Instructions

Follow these steps to run the project locally:

1.  **Clone the repository** (or download the files).
2.  **Install dependencies**:
    Open a terminal in the project folder and run:
    ```bash
    npm install
    ```
    *This ensures `express`, `axios`, and `dotenv` are installed.*

3.  **Configure Environment Variables**:
    Create a file named `.env` in the root directory and add your OpenWeatherMap key:
    ```env
    WEATHER_API_KEY=your_actual_api_key_here
    PORT=3000
    ```
    *(Note: The Country and Holiday APIs do not require keys).*

4.  **Start the Server**:
    Run the following command:
    ```bash
    node server.js
    ```

5.  **Access the Application**:
    Open your browser and navigate to:
    `http://localhost:3000`

---

## 🚀 API Usage Details

The backend exposes three endpoints. All data is returned in JSON format.

### 1. Get Weather (Core Requirement)
Fetches real-time weather data from OpenWeatherMap.

* **Endpoint:** `GET /api/weather`
* **Query Param:** `city` (e.g., `London`)
* **Response Example:**
    ```json
    {
      "temperature": 15.5,
      "description": "broken clouds",
      "country_code": "GB",
      "wind_speed": 4.1,
      "rain_3h": 0
    }
    ```

### 2. Get Country Info (Additional API 1)
Fetches details about a country using the **Rest Countries API**.

* **Endpoint:** `GET /api/country`
* **Query Param:** `code` (ISO 3166-1 alpha-2 code, e.g., `GB`, `KZ`)
* **Response Example:**
    ```json
    {
      "name": "United Kingdom",
      "capital": "London",
      "population": 67215293,
      "flag": "[https://flagcdn.com/gb.svg](https://flagcdn.com/gb.svg)",
      "region": "Europe"
    }
    ```

### 3. Get Public Holidays (Additional API 2)
Fetches upcoming holidays using the **Nager.Date API**.

* **Endpoint:** `GET /api/holidays`
* **Query Param:** `code` (e.g., `KZ`)
* **Response Example:**
    ```json
    [
      { "date": "2025-01-01", "name": "New Year's Day" },
      { "date": "2025-03-21", "name": "Nauryz Meyramy" }
    ]
    ```

---

## PX Key Design Decisions

### 1. Server-Side Fetching (Security & Architecture)
Instead of calling APIs directly from the browser (client-side), all requests are routed through `server.js`.
* **Reason:** This protects the `WEATHER_API_KEY` from being exposed in the browser's "Network" tab. It also solves potential CORS issues by handling cross-origin requests on the server.

### 2. Error Handling
The backend implements `try...catch` blocks for every API call.
* **Reason:** External APIs can fail or return errors (e.g., city not found). The server catches these errors and sends a clean JSON response (or an empty array) instead of crashing the entire application.

### 3. Responsive UI
The frontend uses CSS Flexbox and percentage-based widths.
* **Reason:** To ensure the dashboard looks good on both desktop monitors and mobile screens, fulfilling the assignment's responsive design requirement.

---

## 📸 Screenshot

*(Insert a screenshot of your working website here. You can drag and drop an image into this file on GitHub or save it in your project folder)*

![Project Screenshot](image-1.png)