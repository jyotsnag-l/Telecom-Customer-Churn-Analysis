# Telecom Customer Churn Analysis Dashboard

A web-based dashboard for analyzing customer churn patterns in telecom data using survival analysis, customer segmentation, and retention strategies.

## Features

- **Survival Analysis**: Kaplan-Meier survival curves showing customer retention over time
- **Customer Segments**: Clustering analysis to identify high-risk customer groups
- **Feature Impact**: Analysis of factors influencing churn probability
- **Revenue Analysis**: Financial impact assessment of churn
- **Risk Heatmap**: Visual representation of churn risk patterns
- **Retention Strategies**: Recommended interventions based on data insights

## Project Structure

```
p:\tcm\
├── index.html              # Main HTML file with dashboard layout and static charts
├── app.js                  # JavaScript for interactive functionality (tabs, filters, scenarios)
├── style.css               # CSS styles for the dashboard
├── telecom_customer_data.csv    # Main customer dataset
├── churn_heatmap_data.csv       # Heatmap data for risk visualization
└── retention_strategies.csv     # Retention strategy recommendations
```

## How to Run

1. **Direct Browser Opening**: Double-click `index.html` to open in your default browser.
2. **Local Server (Recommended)**: For better compatibility, run a local HTTP server:
   - Using Python: `python -m http.server 8000` (then visit `http://localhost:8000`)
   - Using Node.js: `npx http-server` (install globally if needed)
   - Using any static file server

## Dependencies

- **Chart.js**: Loaded via CDN for chart rendering (included in `index.html`)
- No additional dependencies required - pure HTML/CSS/JavaScript

## Data Files

- `telecom_customer_data.csv`: Contains customer demographics, service usage, billing info, and churn status **(Dataset contains ~1000 records for telecom customer churn analysis)**
- `churn_heatmap_data.csv`: Processed data for generating risk heatmaps
- `retention_strategies.csv`: Pre-computed retention strategy recommendations

## Usage

- Navigate between tabs using the top navigation
- Use filters and controls to explore different data segments
- Interactive elements allow scenario planning for retention strategies

## Troubleshooting

- **Images not loading**: The dashboard uses external image URLs that may be inaccessible. Consider implementing dynamic chart generation using Chart.js and the provided CSV data.
- **Browser compatibility**: Tested in modern browsers (Chrome, Firefox, Edge)
- **Data loading**: Ensure CSV files are in the same directory as the HTML file

## Notes

This dashboard provides static visualizations. For dynamic chart generation, modify `app.js` to load CSV data and render charts using Chart.js instead of static images.</content>
<parameter name="filePath">p:\tcm\README.md