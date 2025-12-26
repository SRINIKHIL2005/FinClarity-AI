import { Expense } from "@/hooks/useBudgetData";
import { CategoryTotal } from "@/hooks/useBudgetData";
import { BudgetGoal } from "@/hooks/useBudgetGoals";

export const exportToCSV = (expenses: Expense[], filename: string = "expenses") => {
  const headers = ["Date", "Description", "Amount", "Category", "AI Confidence"];
  const rows = expenses.map(exp => [
    exp.date,
    `"${exp.description.replace(/"/g, '""')}"`,
    exp.amount.toFixed(2),
    exp.category,
    exp.aiConfidence ? `${(exp.aiConfidence * 100).toFixed(0)}%` : "N/A",
  ]);

  const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
  downloadFile(csvContent, `${filename}-${formatDateForFilename()}.csv`, "text/csv");
};

export const exportCategorySummary = (categories: CategoryTotal[], filename: string = "category-summary") => {
  const headers = ["Category", "Total Spent", "Percentage"];
  const rows = categories.map(cat => [
    cat.name,
    `$${cat.value.toFixed(2)}`,
    `${cat.percentage.toFixed(1)}%`,
  ]);

  const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
  downloadFile(csvContent, `${filename}-${formatDateForFilename()}.csv`, "text/csv");
};

export const exportFullReport = (
  expenses: Expense[],
  categories: CategoryTotal[],
  goals: BudgetGoal[],
  monthlyData: { month: string; total: number }[]
) => {
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  let report = "BUDGET REPORT\n";
  report += `Generated: ${new Date().toLocaleDateString()}\n\n`;
  
  report += "=== SUMMARY ===\n";
  report += `Total Transactions: ${expenses.length}\n`;
  report += `Total Spent: $${totalSpent.toFixed(2)}\n`;
  report += `Average Transaction: $${expenses.length > 0 ? (totalSpent / expenses.length).toFixed(2) : "0.00"}\n\n`;
  
  report += "=== SPENDING BY CATEGORY ===\n";
  categories.forEach(cat => {
    report += `${cat.name}: $${cat.value.toFixed(2)} (${cat.percentage.toFixed(1)}%)\n`;
  });
  report += "\n";
  
  if (goals.length > 0) {
    report += "=== BUDGET GOALS ===\n";
    goals.forEach(goal => {
      const spent = categories.find(c => c.name === goal.category)?.value || 0;
      const percentage = (spent / goal.limit) * 100;
      const status = percentage >= 100 ? "EXCEEDED" : percentage >= goal.alertThreshold ? "WARNING" : "OK";
      report += `${goal.category}: $${spent.toFixed(2)} / $${goal.limit.toFixed(2)} (${percentage.toFixed(0)}%) - ${status}\n`;
    });
    report += "\n";
  }
  
  report += "=== MONTHLY BREAKDOWN ===\n";
  monthlyData.forEach(month => {
    report += `${month.month}: $${month.total.toFixed(2)}\n`;
  });
  report += "\n";
  
  report += "=== ALL TRANSACTIONS ===\n";
  report += "Date,Description,Amount,Category\n";
  expenses.forEach(exp => {
    report += `${exp.date},"${exp.description}",$${exp.amount.toFixed(2)},${exp.category}\n`;
  });

  downloadFile(report, `full-report-${formatDateForFilename()}.txt`, "text/plain");
};

export const exportToJSON = (data: object, filename: string) => {
  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, `${filename}-${formatDateForFilename()}.json`, "application/json");
};

const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const formatDateForFilename = () => {
  return new Date().toISOString().split("T")[0];
};
