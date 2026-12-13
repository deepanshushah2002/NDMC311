# NDMC 311 Analytics Studio

## Introduction

**NDMC 311 Analytics Studio** is a web tool that turns the raw complaint export from the NDMC 311 system into ready-to-use pendency reports. Instead of sorting and counting thousands of rows by hand in Excel, you upload the file, confirm a few columns, and the tool builds the reports for you.

### What it does
1. **Upload:** drop the raw complaint Excel file (`.xlsx` or `.xls`).
2. **Confirm columns:** the tool detects the sheet and columns, and you can correct them and set the report date.
3. **Executive summary:** it shows total pending complaints, how many are within SLA, how many are escalated, the SLA compliance rate, and data checks (for example, whether row totals match).
4. **Previews:** a Management Dashboard view with 5-stage aging by department, and an Officer-Wise view, both with zoom controls.
5. **Export:** download the Dashboard PDF, the Officer-Wise PDF, an Excel report (3 sheets) and an Officer Pending List (pivot Excel).

### Who it is for
NDMC 311 grievance and reporting staff who prepare pendency and SLA reports for management and officers.

### Pages and interfaces
- **Pages:** the main tool, Plans & Pricing (1 Month, 6 Months, 1 Year), and a Payment page with a UPI QR code and order summary.
- **Three interfaces:** Classic UI, Fun UI (cartoon theme) and Peacock UI (video hero with a peacock theme). You can switch between them from the navbar on every page. Classic and Fun also have light and dark themes.
- Works on desktop, tablet and mobile.

### Privacy
The Excel file is processed in your browser. The tool does not upload your complaint data to any server.

### Built with
React, Vite, React Router, SheetJS (Excel reading), ExcelJS (Excel export), jsPDF and html2canvas (PDF export) and Three.js (Classic and Fun hero animation).

Designed and built by Deepanshu Shah.

---

## Run
```bash
npm install
npm run dev        # development
npm run build      # production build -> dist/
npm run preview    # serve the build
```
Libraries (SheetJS, jsPDF, html2canvas, ExcelJS, Three.js) are bundled, so no CDN is needed. Fonts load from Google Fonts and the Peacock video from thinkingods.com.

## Pages (react-router)
| Route | Page |
| --- | --- |
| `/` | Upload, confirm columns, summary, previews, PDF/Excel export |
| `/pricing` | Plans & Pricing |
| `/payment?plan=monthly\|half\|yearly` | Payment (QR + order summary) |

## Interfaces
Classic UI, Fun UI and Peacock UI, switched from the navbar on every page. The choice is saved in `localStorage` (`ndmc_ui_style`), the light/dark theme in `ndmc_theme` (Classic and Fun only).

## Structure
```
src/
  App.jsx, main.jsx            routes, providers
  context/UiContext.jsx        interface + theme state
  data/plans.js                plans, features, price helpers
  engine/reportEngine.js       original report logic (parsing, aging, previews, PDF/Excel)
  hooks/                       useReportEngine, usePageEffects
  components/
    tool/Workflow.jsx          upload -> columns -> summary -> previews (shared by all UIs)
    common/                    footer, UI switch, plan cards, payment view, price animation
    classic/                   Classic + Fun layout, nav, pages, plans popup
    peacock/                   Peacock layout, hero video, pages
  pages/                       route components that pick the interface
  styles/                      original stylesheets, one set per interface
public/payment-assets/         put one-month-qr.png, six-month-qr.png, one-year-qr.png here
```

## Notes
- The report engine is the original `script.js`, moved into a module without changing its logic. React renders all markup and routing; the engine fills the result areas.
- Deploy on any static host with a fallback to `index.html` (a `vercel.json` rewrite is included).
- The "Unlock" plans popup exists but is off, as in the original. Set `SHOW_PLANS_POPUP_ON_LOAD = true` in `src/data/plans.js` to show it on every load of `/`.
