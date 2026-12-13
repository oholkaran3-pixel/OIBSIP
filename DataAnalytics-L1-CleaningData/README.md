# Project 1: Data Cleaning (Titanic Dataset)

**Author:** Karan Ohol  
**Track:** Data Analytics  
**Internship:** Oasis Infobyte (OIBSIP)

## Project Overview
This project demonstrates a complete, beginner-friendly data cleaning pipeline in Python using the **Titanic** dataset. It takes raw, messy data with missing values, inconsistent text formatting, and unoptimised data types, and produces a clean, analysis-ready dataset along with visualisations and a before-and-after quality report.

## Folder Structure
```text
OIBSIP/DataAnalytics-L1-CleaningData/
├── data/
│   ├── raw/
│   │   └── titanic.csv
│   └── processed/
│       └── titanic_cleaned.csv
├── notebooks/
│   └── Data_Cleaning.ipynb
├── outputs/
│   ├── missing_values_before.png
│   ├── outliers_boxplot.png
│   └── data_quality_report.csv
├── screenshots/
├── README.md
└── requirements.txt
```

## Steps Implemented in `Data_Cleaning.ipynb`
1. **Load & Inspect:** Loaded `titanic.csv` (891 rows, 12 columns) and inspected `info()` and `describe()`.
2. **Missing Values:** Identified 866 missing values (`Age`: 177, `Cabin`: 687, `Embarked`: 2) and plotted `outputs/missing_values_before.png`.
3. **Duplicates:** Checked for exact duplicate rows (0 found).
4. **Data Types:** Inspected raw `dtypes` and identified categorical columns stored as `int64` or `str`.
5. **Handle Missing Values:**
   - `Age`: Filled with the median age grouped by `Pclass` and `Sex`.
   - `Embarked`: Filled with the mode (`S`).
   - `Cabin`: Created a `Has_Cabin` (0/1) indicator and dropped `Cabin` (77.10% missing).
6. **Standardise Text:** Stripped whitespace and standardised `Sex` (`Male`, `Female`) and `Embarked` (`S`, `C`, `Q`).
7. **Outlier Detection (IQR):** Detected 33 outliers in `Age` and 116 outliers in `Fare`, saved to `outputs/outliers_boxplot.png`.
8. **Correct Data Types:** Converted `Survived`, `Pclass`, `Sex`, and `Embarked` to `category`, reducing memory usage from `285.61 KB` to `160.27 KB`.
9. **Quality Report & Export:** Saved `outputs/data_quality_report.csv` and exported `data/processed/titanic_cleaned.csv`.

## How to Run
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Open `notebooks/Data_Cleaning.ipynb` in Jupyter Notebook or VS Code and run all cells.
