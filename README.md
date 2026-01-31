# IT3040 – ITPM Assignment 1 (Singlish ➜ Sinhala) | Playwright Automation

This repository contains automated test cases for:
- **24 positive functional scenarios** (correct conversions)
- **10 negative functional scenarios** (fail / incorrect behavior)
- **1 UI scenario** (real-time output / clear input etc.)

Target system: https://www.swifttranslator.com/

> Note: This assignment focuses on functional accuracy + UI stability/usability. Backend APIs / performance / security are not in scope.  

---

## ✅ Prerequisites

- **Node.js (LTS recommended)**
- **npm** (comes with Node)

Check versions:
```bash
node -v
npm -v
npx playwright install
git clone <YOUR_GITHUB_REPO_URL>
cd <YOUR_PROJECT_FOLDER>
npx playwright test
npx playwright show-report
npx playwright show-report
git clone <YOUR_GITHUB_REPO_URL>
cd <YOUR_PROJECT_FOLDER>
Fill the provided Excel template using your execution results:

TC ID, Test case name, Input length type (S/M/L), Input, Expected output, Actual output, Status, Accuracy justification, What is covered.

Keep IDs like: Pos_Fun_0001, Neg_Fun_0001, Pos_UI_0001, etc.

Input length rules:

S ≤ 30 chars

M 31–299 chars

L ≥ 300 chars
