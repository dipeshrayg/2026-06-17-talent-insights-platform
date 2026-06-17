document.addEventListener('DOMContentLoaded', () => {
  // Synthetic data generation for the analytics table
  const syntheticData = [
    { name: 'Alice Johnson', department: 'Engineering', role: 'Software Developer', tenure: 3 },
    { name: 'Bob Smith', department: 'Marketing', role: 'Content Strategist', tenure: 2 },
    { name: 'Charlie Davis', department: 'HR', role: 'HR Manager', tenure: 5 },
    { name: 'Diana Green', department: 'Engineering', role: 'DevOps Engineer', tenure: 4 },
    { name: 'Eleanor Brown', department: 'Marketing', role: 'SEO Specialist', tenure: 3 },
    { name: 'Frank White', department: 'HR', role: 'Recruiter', tenure: 1 },
    { name: 'Grace Lee', department: 'Engineering', role: 'Frontend Developer', tenure: 2 }
  ];

  // State management
  const state = {
    staffingLevel: 100,
    filter: 'all',
    analyzedData: [],
    isAnalyzed: false
  };

  // DOM elements
  const departmentFilter = document.getElementById('department-filter');
  const analyticsTableBody = document.querySelector('#analytics-table tbody');
  const staffingSlider = document.getElementById('staffing-slider');
  const staffingValue = document.getElementById('staffing-value');
  const forecastChartCanvas = document.getElementById('forecast-chart');
  const analyzeButton = document.getElementById('analyze-button');
  const resetButton = document.getElementById('reset-button');
  const randomizeButton = document.getElementById('randomize-button');
  const initialChartCanvas = document.getElementById('initial-chart');

  // Chart.js setup for forecasting
  let forecastChart = new Chart(forecastChartCanvas, {
    type: 'line',
    data: {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'Staffing Level Forecast',
          data: generateForecastData(state.staffingLevel),
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 2,
          fill: true,
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // Chart.js setup for initial data visualization
  let initialChart = new Chart(initialChartCanvas, {
    type: 'bar',
    data: {
      labels: ['Engineering', 'Marketing', 'HR'],
      datasets: [
        {
          label: 'Department Distribution',
          data: [5, 3, 2],
          backgroundColor: 'rgba(54, 162, 235, 0.5)',
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // Populate the analytics table
  function populateTable(data) {
    analyticsTableBody.innerHTML = '';
    data.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.name}</td>
        <td>${row.department}</td>
        <td>${row.role}</td>
        <td>${row.tenure}</td>
      `;
      analyticsTableBody.appendChild(tr);
    });
  }

  // Filter data based on the selected department
  function getFilteredData() {
    return state.filter === 'all'
      ? syntheticData
      : syntheticData.filter(item => item.department.toLowerCase() === state.filter);
  }

  // Generate synthetic forecast data based on staffing level
  function generateForecastData(staffingLevel) {
    const baseData = [100, 110, 105, 120, 115, 130, 125];
    return baseData.map(value => Math.round(value * (staffingLevel / 100)));
  }

  // Update the staffing forecast chart
  function updateForecastChart() {
    forecastChart.data.datasets[0].data = generateForecastData(state.staffingLevel);
    forecastChart.update();
  }

  // Analyze data and update the table with results
  function analyzeData() {
    const departmentInsights = syntheticData.reduce((acc, curr) => {
      if (!acc[curr.department]) {
        acc[curr.department] = { department: curr.department, count: 0, totalTenure: 0, averageTenure: 0 };
      }
      acc[curr.department].count += 1;
      acc[curr.department].totalTenure += curr.tenure;
      acc[curr.department].averageTenure = (acc[curr.department].totalTenure / acc[curr.department].count).toFixed(2);
      return acc;
    }, {});

    state.analyzedData = Object.values(departmentInsights);
    state.isAnalyzed = true;
    displayAnalysisResults();
  }

  // Display analyzed results in the table
  function displayAnalysisResults() {
    analyticsTableBody.innerHTML = '';

    state.analyzedData.forEach(row => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>-</td>
        <td>${row.department}</td>
        <td>${row.count} Employees</td>
        <td>Avg Tenure: ${row.averageTenure} yrs</td>
      `;
      analyticsTableBody.appendChild(tr);
    });
  }

  // Event listeners
  departmentFilter.addEventListener('change', (e) => {
    state.filter = e.target.value;
    if (state.isAnalyzed) {
      // If data has been analyzed, reapply analysis on filtered data
      analyzeData();
    } else {
      populateTable(getFilteredData());
    }
  });

  staffingSlider.addEventListener('input', (e) => {
    state.staffingLevel = +e.target.value;
    staffingValue.textContent = state.staffingLevel;
    updateForecastChart();
  });

  analyzeButton.addEventListener('click', () => {
    analyzeData();
  });

  resetButton.addEventListener('click', () => {
    state.staffingLevel = 100;
    staffingSlider.value = state.staffingLevel;
    staffingValue.textContent = state.staffingLevel;
    updateForecastChart();
    state.isAnalyzed = false;
    populateTable(getFilteredData());
  });

  randomizeButton.addEventListener('click', () => {
    const randomLevel = Math.floor(Math.random() * (201 - 50) + 50);
    state.staffingLevel = randomLevel;
    staffingSlider.value = state.staffingLevel;
    staffingValue.textContent = state.staffingLevel;
    updateForecastChart();
  });

  // Initial render
  populateTable(getFilteredData());
  staffingValue.textContent = state.staffingLevel;
  updateForecastChart();
});