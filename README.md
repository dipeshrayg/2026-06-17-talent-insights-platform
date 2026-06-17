# Talent Insights Platform

The Talent Insights Platform is a B2B workforce analytics and forecasting application. It enables organizations to explore workforce data, perform analytics, and forecast staffing needs with interactive visualizations.

## Project Overview

This application is a single-page dashboard that provides various functionalities for workforce management, including:

- **Overview**: A general description of the platform.
- **Analytics**: Explore detailed workforce metrics through a filterable and dynamic data table.
- **Forecasting**: Use interactive controls to adjust staffing levels and visualize the impact on forecasts.
- **Settings**: Configure the platform to suit organizational requirements.

### Key Features

1. **Staffing Level Slider**
   - Located in the "Forecasting" view.
   - Adjust the slider to change the workforce staffing level (50% to 200%).
   - The forecasting chart updates dynamically to reflect the selected staffing level.

2. **Filter Dropdown**
   - Located in the "Analytics" view.
   - Use the dropdown to filter table data by department (e.g., Engineering, Marketing, HR).
   - The table updates instantly to display filtered records.

3. **Interactive Charts**
   - Forecasting view includes a dynamic chart powered by Chart.js to visualize workforce changes.

4. **Client-side Routing**
   - Navigation between views is handled through client-side routing based on the URL hash (e.g., `#overview`, `#analytics`).

## How to Run the Application

1. Clone the repository to your local machine:
   ```
   git clone <repository_url>
   ```

2. Open the `index.html` file in your web browser.

   No additional server setup is required; the application runs as a static web page.

## Application Files

### 1. `index.html`
   - The main application structure and layout.
   - Contains the navigation, views, and interactive elements.

### 2. `styles.css`
   - Provides styling for the entire application, including the sidebar, topbar, and content sections.

### 3. `app.js`
   - Implements application logic, including:
     - Dynamic data population for the Analytics table.
     - Interaction handling for the staffing slider and department filter.
     - Updating the forecasting chart in real-time.

### 4. `README.md`
   - Documentation for the project, explaining its purpose, features, and usage.

## Controls and Interactions

### Staffing Level Slider
- **Location**: Forecasting view.
- **How to Use**:
  - Adjust the slider to set a staffing level (range: 50%–200%).
  - The **Staffing Level** value updates in real-time.
  - The Forecasting Chart immediately reflects the new staffing level.

### Filter Dropdown
- **Location**: Analytics view.
- **How to Use**:
  - Select a department (e.g., Engineering, Marketing, HR, or All) from the dropdown menu.
  - The Analytics Table updates to show only the data for the selected department.

## What It Demonstrates

1. **Interactive User Interface**
   - A dynamic and fully functional UI built in HTML, CSS, and JavaScript, showcasing client-side routing and responsive design.

2. **Data Visualization with Chart.js**
   - Real-time updating of workforce forecasts using a slider control, demonstrating how to integrate and dynamically update Chart.js charts.

3. **Dynamic Data Management**
   - Filtering and updating table data based on user input.

4. **Self-contained SPA (Single-Page Application)**
   - All views and logic are implemented in a single HTML file with inline routing, ensuring seamless navigation.

## Technical Stack
- **HTML, CSS, and JavaScript**: For creating the user interface and application logic.
- **Chart.js**: For rendering interactive charts in the Forecasting view.

## Future Improvements
- Include additional charts for deeper insights into workforce trends.
- Add authentication features for secure multi-user access.
- Introduce export options for analytics data.

We hope you enjoy exploring and using the Talent Insights Platform!