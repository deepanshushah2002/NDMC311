import { memo } from 'react';

/*
 * The three-step workflow (upload -> confirm columns -> summary) and the two previews.
 * The element ids are the contract with the report engine, so they must stay exactly as they are.
 * Result areas (previews, mapping table, checklist...) are filled by the engine, never by React.
 */
function Workflow({ peacock = false }) {
  return (
    <div className="workflow-container">
      {/* Step 1 */}
      <section className="card tilt-card" id="uploadSection">
        {!peacock && <span className="card-cartoon-critter hanging-monkey" aria-hidden="true">🐒</span>}
        {!peacock && <span className="card-cartoon-critter perched-bird bird-one" aria-hidden="true">🐦</span>}
        {!peacock && <span className="card-cartoon-critter perched-bird bird-two" aria-hidden="true">🐤</span>}
        <div className="card-header">
          <div className="step-badge">01</div>
          <div className="card-titles">
            <h2>Upload Raw Complaint Excel</h2>
            <p className="card-desc">Select or drop your NDMC raw complaint export (.xlsx or .xls)</p>
          </div>
        </div>
        <label className="fileDrop" id="dropZone" htmlFor="fileInput">
          <input type="file" id="fileInput" accept=".xlsx,.xls" />
          <div className="fileDrop-inner">
            <div className="drop-icon-box">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="cloud-icon" aria-hidden="true">
                <path d="M14 36H34C38.4183 36 42 32.4183 42 28C42 23.8244 38.8021 20.3951 34.7214 20.0384C33.7229 13.1818 27.8447 8 20.7 8C12.8024 8 6.4 14.4024 6.4 22.3C6.4 23.3642 6.51694 24.4011 6.73887 25.3986C3.99264 26.6908 2 29.6106 2 33C2 37.4183 5.58172 41 10 41" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 22V36M24 22L19 27M24 22L29 27" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="drop-primary-text">Drag &amp; drop your complaint Excel file here</div>
            <div className="drop-secondary-text">or <span className="browse-highlight">browse from device</span> · Supports .xlsx / .xls</div>
            <div className="name" id="fileName" />
          </div>
        </label>
        <div className="msg" id="uploadMsg" role="status" />
      </section>
      {/* Step 2 */}
      <section className="card tilt-card hidden" id="mapCard">
        <div className="card-header">
          <div className="step-badge">02</div>
          <div className="card-titles">
            <h2>Confirm Columns &amp; Report Date</h2>
            <p className="card-desc">Review detected fields and set the reference date used to age complaints</p>
          </div>
        </div>
        <div className="map-table-wrap">
          <table className="map-table" id="mapTable" />
        </div>
        <div className="config-bar">
          <div className="field">
            <label htmlFor="reportDateInput">
              {!peacock && <span className="label-icon" aria-hidden="true">📅</span>}
              <span>Report As-Of Date (age baseline)</span>
            </label>
            <input type="date" id="reportDateInput" />
          </div>
          <div className="field">
            <label htmlFor="sheetSelect">
              {!peacock && <span className="label-icon" aria-hidden="true">📑</span>}
              <span>Target Sheet</span>
            </label>
            <select id="sheetSelect" />
          </div>
          <button className="btn btn-primary generate-action-btn" id="generateBtn" type="button">
            {!peacock && <span className="btn-sparkle" aria-hidden="true">⚡</span>}
            <span>Generate Report</span>
          </button>
        </div>
        <div className="msg" id="mapMsg" role="status" />
      </section>
      {/* Step 3 */}
      <section className="card tilt-card hidden" id="summaryCard">
        <div className="card-header">
          <div className="step-badge">03</div>
          <div className="card-titles">
            <h2>Executive Pendency Summary</h2>
            <p className="card-desc">Key metrics, SLA health, data checks and downloads</p>
          </div>
        </div>
        <div className="stat-strip">
          <div className="stat total">
            <div className="stat-glass-shine" />
            <div className="stat-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="stat-svg" aria-hidden="true">
                <path d="M19 11H5M19 11C20.1046 11 21 11.8954 21 13V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V13C3 11.8954 3.89543 11 5 11M19 11V7C19 5.89543 18.1046 5 17 5H7C5.89543 5 5 5.89543 5 7V11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="num" id="sTotal">0</div>
              <div className="lbl">Total pending complaints</div>
            </div>
          </div>
          <div className="stat sla">
            <div className="stat-glass-shine" />
            <div className="stat-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="stat-svg" aria-hidden="true">
                <path d="M9 12L11 14L15 10M12 3L4 7V12C4 17.5228 7.41804 22.5085 12 24C16.582 22.5085 20 17.5228 20 12V7L12 3Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="num" id="sSla">0</div>
              <div className="lbl">Within SLA (compliant)</div>
            </div>
          </div>
          <div className="stat esc">
            <div className="stat-glass-shine" />
            <div className="stat-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="stat-svg" aria-hidden="true">
                <path d="M12 9V13M12 17H12.01M5.07183 19H18.9282C20.4678 19 21.4301 17.3333 20.6603 16L13.7321 4C12.9623 2.66667 11.0377 2.66667 10.2679 4L3.33975 16C2.56995 17.3333 3.53223 19 5.07183 19Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="num" id="sEsc">0</div>
              <div className="lbl">Escalated complaints</div>
            </div>
          </div>
        </div>
        <div className="sla-gauge-card">
          <div className="sla-gauge-header">
            <div className="sla-gauge-title">
              {!peacock && <span className="sla-icon" aria-hidden="true">⚡</span>}
              <span>SLA Compliance</span>
            </div>
            <div className="sla-rate-badge" id="slaRateBadge">0.0% compliant</div>
          </div>
          <div className="sla-progress-track">
            <div className="sla-progress-fill" id="slaProgressBar" style={{width: '0%'}} />
          </div>
          <div className="sla-legend">
            <span className="legend-item"><span className="legend-dot dot-green" /> Within SLA: <b id="sSlaPct">0%</b></span>
            <span className="legend-item"><span className="legend-dot dot-red" /> Escalated / overdue: <b id="sEscPct">0%</b></span>
          </div>
        </div>
        <div className="checklist-box">
          <div className="checklist-header">
            {!peacock && <span className="chk-icon" aria-hidden="true">🛡️</span>}
            <strong>Data checks</strong>
          </div>
          <div className="checklist" id="checklist" />
        </div>
        <div className="export-hub">
          <div className="export-title">Export &amp; download</div>
          <div className="btnrow">
            <button className="btn btn-export btn-pdf" id="dashPdfBtn" type="button">
              {!peacock && <span className="btn-icon" aria-hidden="true">📄</span>}
              <span>Dashboard PDF</span>
            </button>
            <button className="btn btn-export btn-pdf" id="offPdfBtn" type="button">
              {!peacock && <span className="btn-icon" aria-hidden="true">📑</span>}
              <span>Officer-Wise PDF</span>
            </button>
            <button className="btn btn-export btn-excel" id="excelBtn" type="button">
              {!peacock && <span className="btn-icon" aria-hidden="true">📊</span>}
              <span>Excel (3 sheets)</span>
            </button>
            <button className="btn btn-export btn-excel" id="pivotExcelBtn" type="button">
              {!peacock && <span className="btn-icon" aria-hidden="true">📋</span>}
              <span>Officer Pending List (Pivot Excel)</span>
            </button>
              {!peacock && (
                <button className="btn btn-3d btn-reset" id="startOverBtn" type="button">
                  <span className="btn-3d-face">
                    <span className="btn-icon btn-3d-spin" aria-hidden="true">🔄</span>
                    <span>Start Over</span>
                  </span>
                </button>
              )}
          </div>
        </div>
        <div className="msg" id="genMsg" role="status" />
      </section>
      {/* Dashboard preview */}
      <section className="card preview-card hidden" id="dashPreviewCard">
        <div className="card-header preview-header">
          <div className="preview-title-group">
            <div className="preview-badge">Preview</div>
            <h2>Management Dashboard View</h2>
          </div>
          <div className="preview-tools">
            <label className="dashboard-sort-control" htmlFor="dashboardSortSelect">Department sort (escalated)
              <select id="dashboardSortSelect" title="Applies to the previews, PDFs and Excel exports">
                <option value="desc">High to low</option>
                <option value="asc">Low to high</option>
              </select>
            </label>
            <div className="zoom-controls">
              <button className="tool-btn" id="dashZoomOut" type="button" title="Zoom out" aria-label="Zoom out">−</button>
              <span className="zoom-level" id="dashZoomVal">100%</span>
              <button className="tool-btn" id="dashZoomIn" type="button" title="Zoom in" aria-label="Zoom in">+</button>
              <button className="tool-btn" id="dashZoomReset" type="button" title="Fit to width">Fit</button>
            </div>
          </div>
        </div>
        <p className="preview-note">Aging columns on the dashboard count <b>all pending</b> complaints, so they add up to Total Pending.</p>
        <div className="previewOuter" id="dashPreviewOuter">
          <div className="zoom-sizer" id="dashSizer">
            <div id="dashboardRender" className="zoomable-render-target" />
          </div>
        </div>
      </section>
      {/* Officer preview */}
      <section className="card preview-card hidden" id="offPreviewCard">
        <div className="card-header preview-header">
          <div className="preview-title-group">
            <div className="preview-badge">Preview</div>
            <h2>Officer-Wise Pendency View</h2>
          </div>
          <div className="preview-tools">
            <div className="zoom-controls">
              <button className="tool-btn" id="offZoomOut" type="button" title="Zoom out" aria-label="Zoom out">−</button>
              <span className="zoom-level" id="offZoomVal">100%</span>
              <button className="tool-btn" id="offZoomIn" type="button" title="Zoom in" aria-label="Zoom in">+</button>
              <button className="tool-btn" id="offZoomReset" type="button" title="Fit to width">Fit</button>
            </div>
          </div>
        </div>
        <p className="preview-note">Aging columns in this report count <b>all pending</b> complaints per officer, so they add up to Total Pending.</p>
        <div className="previewOuter" id="offPreviewOuter">
          <div className="zoom-sizer" id="offSizer">
            <div id="officerRender" className="zoomable-render-target" />
          </div>
        </div>
      </section>
    </div>

  );
}

export default memo(Workflow);
