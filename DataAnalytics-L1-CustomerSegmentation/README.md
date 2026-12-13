# Project 3: Customer Segmentation Analysis (RFM + K-Means)

**Author:** Karan Ohol  
**Track:** Data Analytics  
**Internship:** Oasis Infobyte (OIBSIP)

## Project Overview & Objective
This project segments e-commerce customers into meaningful behavioural groups using **RFM (Recency, Frequency, Monetary)** analysis and **K-Means Clustering** on the **UCI Online Retail Dataset**.

## Dataset Source & Licence
- **Dataset:** UCI Online Retail Dataset (`Online_Retail.xlsx`)
- **Source:** UCI Machine Learning Repository (Dataset ID 352)
- **Licence:** CC BY 4.0 (Creative Commons Attribution 4.0 International)

## Technologies
- Python 3.14, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Jupyter Notebook

## Folder Structure
```text
OIBSIP/DataAnalytics-L1-CustomerSegmentation/
├── data/
│   ├── raw/
│   │   └── Online_Retail.xlsx
│   └── processed/
│       └── customer_segments.csv
├── notebooks/
│   └── Customer_Segmentation.ipynb
├── outputs/
│   ├── rfm_distributions.png
│   ├── elbow_method.png
│   ├── cluster_counts.png
│   ├── recency_vs_monetary.png
│   ├── frequency_vs_monetary.png
│   └── cluster_rfm_profile.png
├── screenshots/
├── README.md
├── requirements.txt
└── TASK_COMPLETION_CHECKLIST.md
```

## Methodology
- **RFM Analysis:** Computed `Recency` (days since last purchase), `Frequency` (unique invoices), and `Monetary` (total spend) for `4,338` unique customers after removing `135,080` rows with missing `CustomerID`, cancelled invoices (`C`), and non-positive quantities/prices.
- **Preprocessing & K-Means:** Applied `np.log1p()` to reduce right-skewness, standardised with `StandardScaler` (mean `0`, std `1`), used the **Elbow Method** (`k = 1..10`) to select **`k = 4`**, and exported `data/processed/customer_segments.csv`.

## Actual Cluster Results
| Cluster | Segment Name | Customers | Avg Recency (Days) | Avg Frequency | Avg Monetary |
|---|---|---:|---:|---:|---:|
| 1 | Champions / VIPs | 716 | 12.13 | 13.71 | 8074.27 |
| 2 | Loyal Customers | 1,173 | 71.08 | 4.08 | 1802.83 |
| 0 | Recent / Promising | 837 | 18.12 | 2.15 | 551.82 |
| 3 | At-Risk / Hibernating | 1,612 | 182.50 | 1.32 | 343.45 |

- **Overall Average Order Value:** `480.87`
- **Overall Average Purchase Frequency:** `4.27` orders/customer

## Business Recommendations
1. **VIP Loyalty Perks (Cluster 1):** Reward Champions with early access, exclusive bundles, and dedicated support to retain top spenders.
2. **Upsell & Cross-Sell (Cluster 0 & 2):** Target Recent and Loyal customers with personalised recommendations to increase order frequency.
3. **Win-Back Campaigns (Cluster 3):** Send time-limited reactivation offers to At-Risk customers who have not purchased in ~6 months.

## Limitations & Conclusion
- **CLV Limitation:** A full predictive Customer Lifetime Value (CLV) was not computed because profit margins, acquisition costs, and churn horizons are not present in the dataset.
- **Conclusion:** Combining RFM with log-scaled K-Means clustering cleanly separates `4,338` customers into 4 actionable segments.

## Installation & Execution
```bash
pip install -r requirements.txt
```
Open `notebooks/Customer_Segmentation.ipynb` in Jupyter Notebook or VS Code and run all cells.
