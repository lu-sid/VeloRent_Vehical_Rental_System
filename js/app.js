// VeloRent frontend - talks to the Express + MySQL backend (backend/server.js)
// Open the site through the backend:  http://localhost:5000
const API_BASE = (location.port === "5000") ? "/api" : "http://localhost:5000/api";

/* ------------------------------------------------------------------ helpers */
async function api(method, path, body) {
    let response;
    try {
        response = await fetch(API_BASE + path, {
            method,
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined
        });
    } catch (error) {
        throw new Error("Cannot reach the backend. Start it with 'npm start' (backend folder) and open http://localhost:5000");
    }
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success === false) throw new Error(payload.message || "Request failed.");
    return payload;
}

const money = v => "₹" + Number(v || 0).toLocaleString("en-IN");
const escapeHTML = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]);
const statusHTML = v => `<span class="status ${String(v || "").toLowerCase().replace(/\s+/g, "-")}">${escapeHTML(v)}</span>`;
const $ = id => document.getElementById(id);

function notify(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
}

function showError(container, error) {
    container.innerHTML = `<div class="empty-state error-state">${escapeHTML(error.message)}</div>`;
}

/* ------------------------------------------------------------ module setup */
// type "ref" = drop-down filled from another table
const REFS = {
    customers: { path: "/customers", value: "customer_id", label: r => `${r.full_name} (${r.phone})` },
    vehicles:  { path: "/vehicles",  value: "vehicle_id",  label: r => `${r.registration_no} - ${r.brand} ${r.model} | ${money(r.daily_rate)}/day | ${r.status}` },
    employees: { path: "/employees", value: "employee_id", label: r => `${r.full_name} (${r.role})` },
    rentals:   { path: "/rentals",   value: "rental_id",   label: r => `#${r.rental_id} - ${r.customer_name} - ${r.registration_no} (${r.status})` }
};
const STATUS_RENTAL = ["Active", "Completed", "Cancelled"];
const CATEGORIES = ["Sedan", "SUV", "Hatchback", "Luxury", "Sports", "Electric"];

const definitions = {
    customers: {
        title: "Customers", singular: "Customer", path: "/customers", id: "customer_id",
        fields: [
            { name: "full_name", label: "Full name", type: "text", required: true },
            { name: "email", label: "Email address", type: "email", required: true },
            { name: "phone", label: "Phone number (10-15 digits)", type: "tel", required: true, pattern: "[0-9]{10,15}" },
            { name: "license_no", label: "Driving licence number", type: "text", required: true },
            { name: "address", label: "Address", type: "text" },
            { name: "city", label: "City", type: "text" }
        ],
        columns: [["full_name", "Customer"], ["email", "Email"], ["phone", "Phone"], ["license_no", "Licence"], ["city", "City"], ["created_at", "Joined"]],
        filters: [{ name: "city", label: "City", type: "text" }]
    },
    vehicles: {
        title: "Vehicles", singular: "Vehicle", path: "/vehicles", id: "vehicle_id",
        fields: [
            { name: "registration_no", label: "Registration number", type: "text", required: true },
            { name: "brand", label: "Brand", type: "text", required: true },
            { name: "model", label: "Model", type: "text", required: true },
            { name: "category", label: "Category", type: "select", required: true, options: CATEGORIES },
            { name: "manufacture_year", label: "Manufacturing year", type: "number", required: true, min: 2000, max: 2030, step: 1 },
            { name: "daily_rate", label: "Daily rental rate (₹)", type: "number", required: true, min: 1 },
            { name: "status", label: "Availability status", type: "select", required: true, options: ["Available", "Rented", "Maintenance", "Inactive"] }
        ],
        columns: [["registration_no", "Registration"], ["brand", "Brand"], ["model", "Model"], ["category", "Category"], ["manufacture_year", "Year"], ["daily_rate", "Daily rate", "money"], ["status", "Status", "status"]],
        filters: [
            { name: "status", label: "Status", type: "select", options: ["Available", "Rented", "Maintenance", "Inactive"] },
            { name: "category", label: "Category", type: "select", options: CATEGORIES },
            { name: "minRate", label: "Min rate", type: "number" },
            { name: "maxRate", label: "Max rate", type: "number" }
        ]
    },
    employees: {
        title: "Employees", singular: "Employee", path: "/employees", id: "employee_id",
        fields: [
            { name: "full_name", label: "Full name", type: "text", required: true },
            { name: "role", label: "Role", type: "select", required: true, options: ["Manager", "Rental Agent", "Mechanic", "Accountant"] },
            { name: "phone", label: "Phone number (10-15 digits)", type: "tel", required: true, pattern: "[0-9]{10,15}" },
            { name: "email", label: "Email address", type: "email", required: true },
            { name: "hire_date", label: "Hire date", type: "date" }
        ],
        columns: [["full_name", "Employee"], ["role", "Role"], ["phone", "Phone"], ["email", "Email"], ["hire_date", "Hired on"]],
        filters: [{ name: "role", label: "Role", type: "select", options: ["Manager", "Rental Agent", "Mechanic", "Accountant"] }]
    },
    rentals: {
        title: "Rentals", singular: "Rental", path: "/rentals", id: "rental_id",
        fields: [
            { name: "customer_id", label: "Customer", type: "ref", ref: "customers", required: true },
            { name: "vehicle_id", label: "Vehicle", type: "ref", ref: "vehicles", required: true },
            { name: "employee_id", label: "Handled by", type: "ref", ref: "employees", required: true },
            { name: "rental_date", label: "Rental date", type: "date", required: true },
            { name: "expected_return_date", label: "Expected return date", type: "date", required: true },
            { name: "total_amount", label: "Total amount (₹) - leave blank to calculate", type: "number", min: 0 },
            { name: "status", label: "Rental status", type: "select", required: true, options: STATUS_RENTAL }
        ],
        columns: [["rental_id", "ID"], ["customer_name", "Customer"], ["vehicle_name", "Vehicle"], ["rental_date", "Rented on"], ["expected_return_date", "Return by"], ["total_amount", "Amount", "money"], ["status", "Status", "status"]],
        filters: [
            { name: "status", label: "Status", type: "select", options: STATUS_RENTAL },
            { name: "from", label: "Rented from", type: "date" },
            { name: "to", label: "Rented until", type: "date" }
        ]
    },
    returns: {
        title: "Returns", singular: "Return", path: "/returns", id: "return_id",
        fields: [
            { name: "rental_id", label: "Rental", type: "ref", ref: "rentals", required: true },
            { name: "return_date", label: "Actual return date", type: "date", required: true },
            { name: "late_fee", label: "Late fee (₹) - leave blank to calculate", type: "number", min: 0 },
            { name: "damage_fee", label: "Damage fee (₹)", type: "number", min: 0 },
            { name: "remarks", label: "Remarks", type: "text" }
        ],
        columns: [["rental_id", "Rental"], ["customer_name", "Customer"], ["registration_no", "Vehicle"], ["expected_return_date", "Due"], ["return_date", "Returned"], ["late_fee", "Late fee", "money"], ["damage_fee", "Damage fee", "money"], ["remarks", "Remarks"]],
        filters: [{ name: "from", label: "Returned from", type: "date" }, { name: "to", label: "Returned until", type: "date" }]
    },
    payments: {
        title: "Payments", singular: "Payment", path: "/payments", id: "payment_id",
        fields: [
            { name: "rental_id", label: "Rental", type: "ref", ref: "rentals", required: true },
            { name: "amount", label: "Amount (₹)", type: "number", required: true, min: 1 },
            { name: "payment_date", label: "Payment date", type: "date", required: true },
            { name: "method", label: "Payment method", type: "select", required: true, options: ["UPI", "Cash", "Card", "Bank Transfer"] },
            { name: "status", label: "Payment status", type: "select", required: true, options: ["Completed", "Pending", "Failed"] }
        ],
        columns: [["rental_id", "Rental"], ["customer_name", "Customer"], ["amount", "Amount", "money"], ["payment_date", "Date"], ["method", "Method"], ["status", "Status", "status"]],
        filters: [
            { name: "status", label: "Status", type: "select", options: ["Completed", "Pending", "Failed"] },
            { name: "method", label: "Method", type: "select", options: ["UPI", "Cash", "Card", "Bank Transfer"] },
            { name: "from", label: "Paid from", type: "date" },
            { name: "to", label: "Paid until", type: "date" }
        ]
    },
    maintenance: {
        title: "Maintenance", singular: "Maintenance record", path: "/maintenance", id: "maintenance_id",
        fields: [
            { name: "vehicle_id", label: "Vehicle", type: "ref", ref: "vehicles", required: true },
            { name: "service_date", label: "Service date", type: "date", required: true },
            { name: "description", label: "Description", type: "text", required: true },
            { name: "cost", label: "Maintenance cost (₹)", type: "number", min: 0 },
            { name: "status", label: "Maintenance status", type: "select", required: true, options: ["Pending", "In Progress", "Completed"] }
        ],
        columns: [["registration_no", "Vehicle"], ["vehicle_name", "Model"], ["service_date", "Date"], ["description", "Description"], ["cost", "Cost", "money"], ["status", "Status", "status"]],
        filters: [
            { name: "status", label: "Status", type: "select", options: ["Pending", "In Progress", "Completed"] },
            { name: "from", label: "Serviced from", type: "date" },
            { name: "to", label: "Serviced until", type: "date" }
        ]
    }
};

let currentRows = [];
const refCache = {};

/* ---------------------------------------------------------------- dashboard */
async function renderDashboard() {
    try {
        const { data } = await api("GET", "/dashboard");
        const set = (id, value) => { if ($(id)) $(id).textContent = value; };
        set("stat-customers", data.customers);
        set("stat-vehicles", data.vehicles);
        set("stat-rentals", data.active_rentals);
        set("stat-revenue", money(data.revenue));
        const count = s => (data.fleet.find(f => f.status === s) || { total: 0 }).total;
        set("available-count", count("Available"));
        set("available-legend", count("Available"));
        set("rented-legend", count("Rented"));
        set("maintenance-legend", count("Maintenance"));
        if ($("availability-bar")) $("availability-bar").style.width = data.vehicles ? (count("Available") / data.vehicles * 100) + "%" : "0%";
        const body = $("recent-rentals");
        if (body) {
            body.innerHTML = data.recent.length
                ? data.recent.map(r => `<tr><td><strong>${escapeHTML(r.customer_name)}</strong></td><td>${escapeHTML(r.vehicle_name)}</td><td>${escapeHTML(r.rental_date)}</td><td>${statusHTML(r.status)}</td></tr>`).join("")
                : `<tr><td colspan="4">No rental records yet.</td></tr>`;
        }
    } catch (error) {
        const body = $("recent-rentals");
        if (body) body.innerHTML = `<tr><td colspan="4">${escapeHTML(error.message)}</td></tr>`;
    }
}

/* ------------------------------------------------------------ list modules */
function renderModule(module) {
    const config = definitions[module];
    const container = $("module-content");
    const filterHTML = config.filters.map(f => {
        if (f.type === "select") {
            return `<label class="filter"><span>${f.label}</span><select data-filter="${f.name}"><option value="">All</option>${f.options.map(o => `<option>${escapeHTML(o)}</option>`).join("")}</select></label>`;
        }
        return `<label class="filter"><span>${f.label}</span><input data-filter="${f.name}" type="${f.type}" ${f.type === "number" ? 'min="0"' : ""}></label>`;
    }).join("");

    container.innerHTML = `
        <section class="toolbar">
            <div class="search-box"><input id="search-records" type="search" placeholder="Search ${config.title.toLowerCase()}..."></div>
            ${filterHTML}
            <button class="button button-outline" id="clear-filters" type="button">Clear</button>
            <span class="record-count" id="record-count"></span>
        </section>
        <section class="panel"><div class="table-wrap" id="records-table"><div class="empty-state">Loading...</div></div></section>`;

    let timer;
    const reload = () => { clearTimeout(timer); timer = setTimeout(() => loadTable(module), 250); };
    $("search-records").addEventListener("input", reload);
    container.querySelectorAll("[data-filter]").forEach(el => el.addEventListener("input", reload));
    $("clear-filters").addEventListener("click", () => {
        $("search-records").value = "";
        container.querySelectorAll("[data-filter]").forEach(el => { el.value = ""; });
        loadTable(module);
    });
    loadTable(module);
}

async function loadTable(module) {
    const config = definitions[module];
    const table = $("records-table");
    const params = new URLSearchParams();
    const q = $("search-records").value.trim();
    if (q) params.set("q", q);
    document.querySelectorAll("[data-filter]").forEach(el => { if (el.value.trim()) params.set(el.dataset.filter, el.value.trim()); });

    try {
        const { data } = await api("GET", `${config.path}?${params}`);
        currentRows = data;
        $("record-count").textContent = `${data.length} record${data.length === 1 ? "" : "s"}`;
        if (!data.length) {
            table.innerHTML = `<div class="empty-state">No matching records found.</div>`;
            return;
        }
        table.innerHTML = `<table>
            <thead><tr>${config.columns.map(c => `<th>${escapeHTML(c[1])}</th>`).join("")}<th>ACTIONS</th></tr></thead>
            <tbody>${data.map(row => `<tr>${config.columns.map(([key, , fmt]) => {
                const raw = row[key];
                const cell = fmt === "money" ? money(raw) : fmt === "status" ? statusHTML(raw) : escapeHTML(raw ?? "—");
                return `<td>${cell}</td>`;
            }).join("")}
            <td><button class="action-btn" data-edit="${row[config.id]}">Edit</button><button class="action-btn action-delete" data-delete="${row[config.id]}">Delete</button></td></tr>`).join("")}</tbody></table>`;
        table.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openModal(module, Number(b.dataset.edit))));
        table.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => deleteRecord(module, Number(b.dataset.delete))));
    } catch (error) {
        showError(table, error);
    }
}

async function loadRef(name) {
    const ref = REFS[name];
    const { data } = await api("GET", ref.path);
    refCache[name] = data;
    return data;
}

async function openModal(module, id = null) {
    const config = definitions[module];
    const record = id ? currentRows.find(r => r[config.id] === id) : {};
    $("modal-title").textContent = id ? `Edit ${config.singular}` : `Add ${config.singular}`;

    // load the drop-down data first
    for (const field of config.fields.filter(f => f.type === "ref")) {
        try { await loadRef(field.ref); } catch (error) { notify(error.message); return; }
    }

    $("form-fields").innerHTML = config.fields.map(f => {
        const value = record[f.name] ?? "";
        let input;
        if (f.type === "select") {
            input = `<select class="form-control" name="${f.name}" ${f.required ? "required" : ""}><option value="">Select</option>${f.options.map(o => `<option value="${escapeHTML(o)}" ${value === o ? "selected" : ""}>${escapeHTML(o)}</option>`).join("")}</select>`;
        } else if (f.type === "ref") {
            const ref = REFS[f.ref];

            let choices = refCache[f.ref] || [];

            if (module === "returns" && f.ref === "rentals" && !id) {
                choices = choices.filter(r => r.status === "Active");
            }

            if (module === "rentals" && f.ref === "vehicles" && !id) {
                choices = choices.filter(r =>
                    r.status !== "Inactive" &&
                    r.status !== "Maintenance"
                );
            }
            input = `<select class="form-control" name="${f.name}" ${f.required ? "required" : ""}><option value="">Select</option>${choices.map(r => `<option value="${r[ref.value]}" ${Number(value) === r[ref.value] ? "selected" : ""}>${escapeHTML(ref.label(r))}</option>`).join("")}</select>`;
        } else {
            const attrs = [f.min !== undefined ? `min="${f.min}"` : "", f.max !== undefined ? `max="${f.max}"` : "",
                f.type === "number" ? `step="${f.step || "any"}"` : "", f.pattern ? `pattern="${f.pattern}"` : ""].join(" ");
            input = `<input class="form-control" name="${f.name}" type="${f.type}" value="${escapeHTML(value)}" ${attrs} ${f.required ? "required" : ""}>`;
        }
        return `<div class="field"><label>${escapeHTML(f.label)}${f.required ? " *" : ""}</label>${input}</div>`;
    }).join("");

    const form = $("record-form");

    if (module === "returns") {
        try {
            await loadRef("vehicles");
        } catch (error) {
            notify(error.message);
            return;
        }
    }

    enhanceRentalForm(module, form, id);
    form.onsubmit = async event => {
        event.preventDefault();
        const body = {};
        new FormData(form).forEach((value, key) => { if (String(value).trim() !== "") body[key] = String(value).trim(); });
        const button = form.querySelector("button[type=submit]");
        button.disabled = true;
        try {
            const result = id ? await api("PUT", `${config.path}/${id}`, body) : await api("POST", config.path, body);
            notify(result.message);
            $("modal").classList.add("hidden");
            loadTable(module);
        } catch (error) {
            notify(error.message);
        } finally {
            button.disabled = false;
        }
    };
    $("modal").classList.remove("hidden");
}

async function deleteRecord(module, id) {
    const config = definitions[module];
    const warning = module === "rentals"
        ? "Delete this rental? Its associated payments and returns will also be deleted."
        : "Delete this " + config.singular.toLowerCase() + " record?";

    if (!confirm(warning)) return;
    try {
        const result = await api("DELETE", `${config.path}/${id}`);
        notify(result.message);
        loadTable(module);
    } catch (error) {
        notify(error.message);
    }
}

/* ------------------------------------------------------------------ reports */
const MONEY_WORDS = ["amount", "revenue", "spent", "cost", "balance", "paid", "billed", "rate", "fee", "profit", "avg_rental", "avg_payment", "handled", "total_cost"];
const isMoneyColumn = key => !/(^|_)(id|rentals|payments|vehicles|services|total_rentals|rentals_handled|days_overdue)$/.test(key) && MONEY_WORDS.some(w => key.includes(w));

async function renderReports() {
    const container = $("module-content");
    try {
        const [{ data: list }, { data: summary }] = await Promise.all([api("GET", "/reports"), api("GET", "/dashboard")]);
        container.innerHTML = `
            <div class="report-grid">
                <article class="report-card"><p>TOTAL REVENUE (COMPLETED)</p><h3>${money(summary.revenue)}</h3></article>
                <article class="report-card"><p>ACTIVE RENTALS</p><h3>${summary.active_rentals}</h3></article>
                <article class="report-card"><p>BALANCE STILL DUE</p><h3>${money(summary.balance_due)}</h3></article>
            </div>
            <section class="panel">
                <div class="panel-heading"><div><p class="eyebrow">SEARCH AND REPORTS</p><h3>Choose a report</h3></div></div>
                <div class="report-controls">
                    <label class="filter"><span>Report</span><select id="report-select">${list.map(r => `<option value="${r.key}">${escapeHTML(r.title)}</option>`).join("")}</select></label>
                    <div id="report-params" class="report-params"></div>
                    <button class="button button-dark" id="run-report" type="button">Run report</button>
                </div>
                <p class="subheading" id="report-description"></p>
            </section>
            <section class="panel" style="margin-top:16px">
                <div class="panel-heading"><div><p class="eyebrow">RESULT</p><h3 id="report-title">-</h3></div><span class="record-count" id="report-count"></span></div>
                <div class="table-wrap" id="report-table"><div class="empty-state">Run a report to see results.</div></div>
                <div id="report-total" class="report-total"></div>
                <details class="sql-box"><summary>Show the SQL query</summary><pre id="report-sql"></pre></details>
            </section>`;

        const select = $("report-select");
        const drawParams = () => {
            const report = list.find(r => r.key === select.value);
            $("report-description").textContent = report.description;
            $("report-params").innerHTML = report.params.map(p => p.type === "select"
                ? `<label class="filter"><span>${p.label}</span><select data-param="${p.name}"><option value="">All</option>${p.options.map(o => `<option>${o}</option>`).join("")}</select></label>`
                : `<label class="filter"><span>${p.label}${p.required ? " *" : ""}</span><input data-param="${p.name}" type="${p.type}" value="${p.default ?? ""}" ${p.type === "number" ? 'min="0"' : ""}></label>`).join("");
        };
        select.addEventListener("change", () => { drawParams(); runReport(); });
        $("run-report").addEventListener("click", runReport);
        drawParams();
        runReport();
    } catch (error) {
        showError(container, error);
    }
}

async function runReport() {
    const params = new URLSearchParams();
    document.querySelectorAll("[data-param]").forEach(el => { if (el.value) params.set(el.dataset.param, el.value); });
    const table = $("report-table");
    try {
        const { data } = await api("GET", `/reports/${$("report-select").value}?${params}`);
        $("report-title").textContent = data.title;
        $("report-sql").textContent = data.sql;
        $("report-count").textContent = `${data.rows.length} row${data.rows.length === 1 ? "" : "s"}`;
        $("report-total").textContent = data.totalLabel ? `Total ${data.totalLabel.replace(/^total_/, "").replace(/_/g, " ")}: ${money(data.total)}` : "";
        if (!data.rows.length) { table.innerHTML = `<div class="empty-state">No records match this report.</div>`; return; }
        const keys = Object.keys(data.rows[0]);
        table.innerHTML = `<table><thead><tr>${keys.map(k => `<th>${escapeHTML(k.replace(/_/g, " ").toUpperCase())}</th>`).join("")}</tr></thead>
            <tbody>${data.rows.map(row => `<tr>${keys.map(k => {
                const v = row[k];
                if (/status$/.test(k)) return `<td>${statusHTML(v)}</td>`;
                return `<td>${typeof v === "number" && isMoneyColumn(k) ? money(v) : escapeHTML(v ?? "—")}</td>`;
            }).join("")}</tr>`).join("")}</tbody></table>`;
    } catch (error) {
        $("report-total").textContent = "";
        $("report-count").textContent = "";
        $("report-sql").textContent = "";
        $("report-title").textContent = "Report unavailable";
        showError(table, error);
        notify(error.message);
    }
}

/* --------------------------------------------------------------------- init */
function initialise() {
    const module = document.body.dataset.module;
    if (module === "dashboard") renderDashboard();
    else if (module === "reports") renderReports();
    else if (definitions[module]) {
        renderModule(module);
        document.querySelectorAll("[data-nav]").forEach(link => { if (link.dataset.nav === module) link.classList.add("active"); });
        $("add-record")?.addEventListener("click", () => openModal(module));

        if (module === "rentals") {
            openRequestedVehicle().catch(error => notify(error.message));
        }
    }
    if (module === "reports") document.querySelectorAll("[data-nav]").forEach(link => { if (link.dataset.nav === "reports") link.classList.add("active"); });
    $("close-modal")?.addEventListener("click", () => $("modal").classList.add("hidden"));
    $("cancel-modal")?.addEventListener("click", () => $("modal").classList.add("hidden"));
    $("modal")?.addEventListener("click", e => { if (e.target.id === "modal") e.currentTarget.classList.add("hidden"); });
}
document.addEventListener("DOMContentLoaded", initialise);


/* =====================================================
   VELORENT FORM ENHANCEMENTS
   ===================================================== */

function enhanceRentalForm(module, form, id) {
    const field = name => form.elements.namedItem(name);

    const daysBetween = (start, end) =>
        Math.round(
            (Date.parse(end + "T00:00:00Z") -
             Date.parse(start + "T00:00:00Z")) / 86400000
        );

    if (module !== "rentals" && module !== "returns") {
        return;
    }

    const summary = document.createElement("div");
    summary.className = "live-calculation";
    summary.setAttribute("aria-live", "polite");

    $("form-fields").appendChild(summary);

    if (module === "rentals") {

        const vehicle = field("vehicle_id");
        const start = field("rental_date");
        const end = field("expected_return_date");
        const amount = field("total_amount");

        if (!id) {
            field("status").value = "Active";

            const requestedId =
                new URLSearchParams(location.search).get("vehicle_id");

            if (requestedId) {
                vehicle.value = requestedId;
            }
        }

        function calculate() {

            end.min = start.value || "";

            const selected = (refCache.vehicles || []).find(
                v => String(v.vehicle_id) === vehicle.value
            );

            end.setCustomValidity("");

            if (start.value && end.value && end.value < start.value) {
                end.setCustomValidity(
                    "Return date cannot be before rental date."
                );

                summary.textContent = "Please select a valid date range.";
                return;
            }

            if (!selected || !start.value || !end.value) {
                summary.textContent =
                    "Select a vehicle and rental dates to calculate the amount.";
                return;
            }

            const days = Math.max(
                1,
                daysBetween(start.value, end.value)
            );

            const total = days * Number(selected.daily_rate);

            amount.placeholder = String(total);

            summary.innerHTML =
                "<strong>Rental estimate</strong>" +
                "<span>" + days + " day(s) ? " +
                money(selected.daily_rate) + "</span>" +
                "<b>" + money(total) + "</b>" +
                "<small>Leave the amount blank for automatic calculation.</small>";
        }

        form.addEventListener("input", calculate);
        form.addEventListener("change", calculate);

        // Replace old listeners when the modal is reopened.
        if (form._rentalCleanup) form._rentalCleanup();

        form._rentalCleanup = () => {
            form.removeEventListener("input", calculate);
            form.removeEventListener("change", calculate);
        };

        calculate();
    }

    if (module === "returns") {

        const rental = field("rental_id");
        const date = field("return_date");
        const late = field("late_fee");
        const damage = field("damage_fee");

        function calculate() {

            const selected = (refCache.rentals || []).find(
                r => String(r.rental_id) === rental.value
            );

            date.setCustomValidity("");

            if (!selected || !date.value) {
                summary.textContent =
                    "Select a rental and return date to estimate fees.";
                return;
            }

            date.min = selected.rental_date;

            if (date.value < selected.rental_date) {
                date.setCustomValidity(
                    "Return date cannot be before rental date."
                );

                summary.textContent = "Invalid return date.";
                return;
            }

            const vehicle = (refCache.vehicles || []).find(
                v => String(v.vehicle_id) === String(selected.vehicle_id)
            );

            if (!vehicle) {
                summary.textContent = "Vehicle rate unavailable.";
                return;
            }

            const overdue = Math.max(
                0,
                daysBetween(
                    selected.expected_return_date,
                    date.value
                )
            );

            const estimatedLate = Math.round(
                overdue * Number(vehicle.daily_rate) * 0.5
            );

            late.placeholder = String(estimatedLate);

            const effectiveLate = late.value === ""
                ? estimatedLate
                : Number(late.value);

            const damageFee = Number(damage.value || 0);

            summary.innerHTML =
                "<strong>Return charges</strong>" +
                "<span>Overdue days: " + overdue + "</span>" +
                "<span>Late fee: " + money(effectiveLate) + "</span>" +
                "<span>Damage fee: " + money(damageFee) + "</span>" +
                "<b>" + money(effectiveLate + damageFee) + "</b>";
        }

        if (form._rentalCleanup) form._rentalCleanup();

        form.addEventListener("input", calculate);
        form.addEventListener("change", calculate);

        form._rentalCleanup = () => {
            form.removeEventListener("input", calculate);
            form.removeEventListener("change", calculate);
        };

        calculate();
    }
}

async function openRequestedVehicle() {

    const params = new URLSearchParams(location.search);
    const vehicleId = params.get("vehicle_id");
    const vehicleName = params.get("vehicle");

    if (!vehicleId && !vehicleName) return;

    await openModal("rentals");

    const select = document.querySelector(
        '#record-form [name="vehicle_id"]'
    );

    if (!select) return;

    if (vehicleId) {
        select.value = vehicleId;
    } else {

        const normalize = text => String(text)
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "");

        const target = normalize(vehicleName);

        const matches = (refCache.vehicles || []).filter(v => {

            const fullName = normalize(v.brand + " " + v.model);

            return fullName === target ||
                fullName.includes(target) ||
                target.includes(fullName);
        });

        const available = matches.filter(v =>
            Array.from(select.options).some(
                o => o.value === String(v.vehicle_id)
            )
        );

        if (available.length === 1) {
            select.value = String(available[0].vehicle_id);
        } else {
            notify(
                available.length > 1
                ? "Select the required vehicle registration."
                : "No matching bookable vehicle found. Please select a vehicle."
            );
        }
    }

    select.dispatchEvent(new Event("change", { bubbles: true }));
}
