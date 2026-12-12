# NDMC 311 Analytics Studio (React)

React + Vite version of the NDMC 311 Complaint Pendency tool with all three interfaces and all pages.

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
