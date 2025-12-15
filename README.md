### Financial Recommendation System

An AI-powered Financial Recommendation Engine that analyzes user income, expenses, savings, and debt to provide budget optimization suggestions with clear explanations.
The system combines rule-based financial checks with LLM-powered (Gemini) reasoning to ensure accuracy, safety, and explainability.

## System Architecture

```
User Input (Form / Chat)
        ⬇️
Input Validation Layer
        ⬇️
Rule-Based Budget Analyzer
        ⬇️
AI Recommendation Engine (Gemini API)
        ⬇️
Structured JSON Response + Explanation
```

### Architecture Highlights

- **Structured data first**: All financial logic runs on validated JSON
- **Rule-based safety**: Core financial checks are deterministic
- **AI for explanation**: LLM generates human-friendly insights only

---

## ⚙️ Setup Instructions

### 1️⃣ Prerequisites

- Node.js (v18 or above recommended)
- npm or yarn
- Gemini API key

---

### 2️⃣ Installation

```bash
npm install
```

---

### 3️⃣ Environment Configuration

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

---

### 4️⃣ Start the Server

```bash
npm run dev
```

Server will start at:

```
http://localhost:<port>
```

---

## 🚀 API Usage

### 🔹 Endpoint: Generate Recommendations

**POST** `/generate-response`

#### Request Body (JSON)

```json
{
  "income": 60000,
  "expenses": {
    "rent": 18000,
    "food": 9000,
    "shopping": 8000,
    "subscriptions": 3000
  },
  "savings": 6000,
  "debt": 12000
}
```

---

### 🔹 Response (JSON)

```json
{
  "recommendations": [
    {
      "recommendation": "Increase monthly savings",
      "explanation": "Your savings rate is below the recommended 20%.",
      "impact": "Improves financial stability and emergency readiness.",
      "priority": "HIGH"
    }
  ],
  "disclaimer": "These recommendations are for educational purposes only and do not constitute professional financial advice."
}
```

---

## 🧠 Financial Rules Implemented

| Rule         | Description              | Priority |
| ------------ | ------------------------ | -------- |
| Savings Rate | Savings < 20% of income  | HIGH     |
| Rent Rule    | Rent > 30% of income     | HIGH     |
| Debt Rule    | EMI/Debt > 40% of income | HIGH     |
| Overspending | Any category > 25–30%    | MEDIUM   |

---
