# Project 2: EDA on Retail Sales Data

**Author:** Karan Ohol  
**Track:** Data Analytics  
**Internship:** Oasis Infobyte (OIBSIP)

## Project Overview
Exploratory Data Analysis (EDA) on a public retail sales dataset (`retail_sales_dataset.csv`, 1,000 transactions × 9 columns) using Python, Pandas, Matplotlib, and Seaborn.

## Dataset Limitation Note
- **No Individual Product Names:** The dataset contains `Product Category` (`Electronics`, `Clothing`, `Beauty`) and `Price per Unit`, but does **not** include individual product SKU names. Therefore, `top_10_products.png` analyses the top 10 **Product Category + Price-Tier** combinations by total revenue.
- **Unspecified Currency:** The dataset does not specify a currency unit (e.g. USD vs INR), so monetary values are reported in generic currency units.

## Folder Structure
```text
OIBSIP/DataAnalytics-L1-RetailSalesEDA/
├── data/
│   ├── raw/
│   │   └── retail_sales_dataset.csv
│   └── processed/
│       └── retail_sales_processed.csv
├── notebooks/
│   └── Retail_Sales_EDA.ipynb
├── outputs/
│   ├── monthly_sales_trend.png
│   ├── quarterly_sales_trend.png
│   ├── age_group_distribution.png
│   ├── gender_distribution.png
│   ├── top_10_products.png
│   ├── revenue_by_category.png
│   ├── correlation_heatmap.png
│   └── aov_by_gender_category.png
├── screenshots/
├── README.md
└── requirements.txt
```

## Key Analysis Results
- **Shape & Missing Values:** `1000` rows, `9` columns, `0` missing values.
- **Descriptive Statistics:**
  - `Age`: Mean `41.39`, Median `42.0`, Mode `43`, Std Dev `13.68`
  - `Quantity`: Mean `2.51`, Median `3.0`, Mode `4`, Std Dev `1.13`
  - `Price per Unit`: Mean `179.89`, Median `50.0`, Mode `50`, Std Dev `189.68`
  - `Total Amount`: Mean `456.00`, Median `135.0`, Mode `50`, Std Dev `560.00`
- **Revenue by Category:** Electronics (`$156,905`), Clothing (`$155,580`), Beauty (`$143,515`).
- **Peak Months:** May 2023 (`$53,150`) and October 2023 (`$46,580`); lowest full month: September 2023 (`$23,620`).
- **Demographics:** Female (`510`), Male (`490`); top age groups: `46-55` (`229`) and `26-35` (`205`).

## How to Run
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Open `notebooks/Retail_Sales_EDA.ipynb` in Jupyter Notebook or VS Code and run all cells.
