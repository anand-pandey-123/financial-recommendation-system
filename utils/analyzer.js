import { validateinput } from "./helper.js";

export function ruleValidation(userData) {
  try {
    validateinput(userData);

    const insight = [];

    //saving rule
    const savingRate = (userData.savings / userData.income) * 100;
    if (savingRate < 20) {
      insight.push({
        issue: "low savings",
        detail: `Savings rate is ${savingRate.toFixed(
          1
        )}%, below recommended 20%`,
      });
    }
    //debt rule
    if (userData.debt > userData.income * 0.4) {
      insight.push({
        issue: "High Debt",
        detail: "Debt exceeds 40% of income",
      });
    }
    //rent rule
    if (userData.rent > userData.income * 0.3) {
      insight.push({
        issue: "High Rent",
        detail: "Rent exceeds 30% of income",
      });
    }
    //overspending rule
    Object.keys(userData.expenses).forEach((key) => {
      if (userData.expenses[key] > userData.income * 0.3) {
        insight.push({
          issue: "High Expenses",
          detail: `Expenses for ${key} exceeds 30% of income`,
        });
      }
    });

    //fallback rule
    if (insight.length === 0) {
      insight.push({
        issue: "No issues",
        detail: "No issues found in the provided data.",
      });
    }

    return insight;
  } catch (error) {
    console.log(error);
    throw new Error(error.message);
  }
}
