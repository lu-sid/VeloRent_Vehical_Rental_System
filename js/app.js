const STORAGE_KEY = "velorent_frontend_v1";

const definitions = {
    customers: {
        title: "Customers",
        singular: "Customer",
        fields: [
            ["name", "Full name", "text", true],
            ["email", "Email address", "email", true],
            ["phone", "Phone number", "tel", true],
            ["license", "Driving licence number", "text", true],
            ["address", "Address", "text", false]
        ],
        columns: ["name", "email", "phone", "license"],
        labels: {name:"Customer",email:"Email",phone:"Phone",license:"Licence"}
    },
    vehicles: {
        title: "Vehicles",
        singular: "Vehicle",
        fields: [
            ["registration", "Registration number", "text", true],
            ["brand", "Brand", "text", true],
            ["model", "Model", "text", true],
            ["category", "Category", "select", true, ["Sedan","SUV","Hatchback","Luxury","Sports","Electric"]],
            ["year", "Manufacturing year", "number", true],
            ["rate", "Daily rental rate (₹)", "number", true],
            ["status", "Availability status", "select", true, ["Available","Rented","Maintenance","Inactive"]]
        ],
        columns: ["registration","brand","model","category","rate","status"],
        labels: {registration:"Registration",brand:"Brand",model:"Model",category:"Category",rate:"Daily rate",status:"Status"}
    },
    rentals: {
        title: "Rentals",
        singular: "Rental",
        fields: [
            ["customer", "Customer name", "text", true],
            ["vehicle", "Vehicle registration", "text", true],
            ["start", "Rental date", "date", true],
            ["end", "Expected return date", "date", true],
            ["amount", "Total amount (₹)", "number", true],
            ["status", "Rental status", "select", true, ["Active","Completed","Cancelled"]]
        ],
        columns: ["customer","vehicle","start","end","amount","status"],
        labels: {customer:"Customer",vehicle:"Vehicle",start:"Rental date",end:"Return date",amount:"Total amount",status:"Status"}
    },
    returns: {
        title: "Returns",
        singular: "Return",
        fields: [
            ["rental", "Rental ID", "text", true],
            ["vehicle", "Vehicle registration", "text", true],
            ["date", "Actual return date", "date", true],
            ["lateFee", "Late fee (₹)", "number", true],
            ["damageFee", "Damage fee (₹)", "number", true],
            ["remarks", "Remarks", "text", false]
        ],
        columns: ["rental","vehicle","date","lateFee","damageFee","remarks"],
        labels: {rental:"Rental ID",vehicle:"Vehicle",date:"Return date",lateFee:"Late fee",damageFee:"Damage fee",remarks:"Remarks"}
    },
    payments: {
        title: "Payments",
        singular: "Payment",
        fields: [
            ["rental", "Rental ID", "text", true],
            ["customer", "Customer name", "text", true],
            ["amount", "Amount (₹)", "number", true],
            ["date", "Payment date", "date", true],
            ["method", "Payment method", "select", true, ["UPI","Cash","Card","Bank Transfer"]],
            ["status", "Payment status", "select", true, ["Completed","Pending","Failed"]]
        ],
        columns: ["rental","customer","amount","date","method","status"],
        labels: {rental:"Rental ID",customer:"Customer",amount:"Amount",date:"Date",method:"Method",status:"Status"}
    },
    maintenance: {
        title: "Maintenance",
        singular: "Maintenance record",
        fields: [
            ["vehicle", "Vehicle registration", "text", true],
            ["date", "Maintenance date", "date", true],
            ["description", "Description", "text", true],
            ["cost", "Maintenance cost (₹)", "number", true],
            ["status", "Maintenance status", "select", true, ["Pending","In Progress","Completed"]]
        ],
        columns: ["vehicle","date","description","cost","status"],
        labels: {vehicle:"Vehicle",date:"Date",description:"Description",cost:"Cost",status:"Status"}
    }
};

const sampleData = {
    customers: [
        {id:1,name:"Aarav Mehta",email:"aarav@example.com",phone:"9876543210",license:"MH12-2020-001",address:"Panjim, Goa"},
        {id:2,name:"Ananya Rao",email:"ananya@example.com",phone:"9876543211",license:"GA03-2021-002",address:"Margao, Goa"},
        {id:3,name:"Rohan Desai",email:"rohan@example.com",phone:"9876543212",license:"GA01-2022-003",address:"Mapusa, Goa"},
        {id:4,name:"Mira Fernandes",email:"mira@example.com",phone:"9876543213",license:"GA05-2020-004",address:"Vasco, Goa"},
        {id:5,name:"Kabir Shah",email:"kabir@example.com",phone:"9876543214",license:"MH14-2021-005",address:"Ponda, Goa"}
    ],
    vehicles: [
        {id:1,registration:"GA-03-A-1024",brand:"BMW",model:"3 Series",category:"Luxury",year:2024,rate:6500,status:"Available"},
        {id:2,registration:"GA-03-B-2048",brand:"Mercedes",model:"C-Class",category:"Luxury",year:2023,rate:7000,status:"Rented"},
        {id:3,registration:"GA-01-C-3096",brand:"Toyota",model:"Fortuner",category:"SUV",year:2024,rate:5000,status:"Available"},
        {id:4,registration:"GA-05-D-4096",brand:"Hyundai",model:"Creta",category:"SUV",year:2022,rate:2800,status:"Maintenance"},
        {id:5,registration:"GA-02-E-5120",brand:"Honda",model:"City",category:"Sedan",year:2023,rate:2200,status:"Available"},
        {id:6,registration:"GA-06-F-6144",brand:"Porsche",model:"911 Carrera",category:"Sports",year:2024,rate:15000,status:"Available"}
    ],
    rentals: [
        {id:1,customer:"Aarav Mehta",vehicle:"GA-03-B-2048",start:"2026-11-26",end:"2026-11-30",amount:28000,status:"Active"},
        {id:2,customer:"Ananya Rao",vehicle:"GA-01-C-3096",start:"2026-11-22",end:"2026-11-25",amount:15000,status:"Completed"},
        {id:3,customer:"Rohan Desai",vehicle:"GA-02-E-5120",start:"2026-11-28",end:"2026-12-02",amount:8800,status:"Active"}
    ],
    returns: [
        {id:1,rental:"RNT-002",vehicle:"GA-01-C-3096",date:"2026-11-25",lateFee:0,damageFee:0,remarks:"Returned in good condition"}
    ],
    payments: [
        {id:1,rental:"RNT-001",customer:"Aarav Mehta",amount:28000,date:"2026-11-26",method:"UPI",status:"Completed"},
        {id:2,rental:"RNT-002",customer:"Ananya Rao",amount:15000,date:"2026-11-22",method:"Card",status:"Completed"},
        {id:3,rental:"RNT-003",customer:"Rohan Desai",amount:8800,date:"2026-11-28",method:"Cash",status:"Pending"}
    ],
    maintenance: [
        {id:1,vehicle:"GA-05-D-4096",date:"2026-11-27",description:"Scheduled engine servicing",cost:4500,status:"In Progress"},
        {id:2,vehicle:"GA-03-B-2048",date:"2026-10-15",description:"Tyre replacement",cost:8500,status:"Completed"}
    ]
};

function loadStore() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (error) {
        console.warn("Could not read local storage", error);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return JSON.parse(JSON.stringify(sampleData));
}

let store = loadStore();

function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    })[char]);
}

function notify(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
}

function statusHTML(value) {
    const className = String(value || "").toLowerCase().replace(/\s+/g,"-");
    return `<span class="status ${className}">${escapeHTML(value)}</span>`;
}

function renderDashboard() {
    const total = id => document.getElementById(id);
    const customers = store.customers.length;
    const vehicles = store.vehicles.length;
    const rentals = store.rentals.filter(x => x.status === "Active").length;
    const revenue = store.payments.filter(x => x.status === "Completed").reduce((sum,x) => sum + Number(x.amount || 0),0);

    if (total("stat-customers")) total("stat-customers").textContent = customers;
    if (total("stat-vehicles")) total("stat-vehicles").textContent = vehicles;
    if (total("stat-rentals")) total("stat-rentals").textContent = rentals;
    if (total("stat-revenue")) total("stat-revenue").textContent = money(revenue);

    const available = store.vehicles.filter(x => x.status === "Available").length;
    const rented = store.vehicles.filter(x => x.status === "Rented").length;
    const maintenance = store.vehicles.filter(x => x.status === "Maintenance").length;

    if (total("available-count")) total("available-count").textContent = available;
    if (total("available-legend")) total("available-legend").textContent = available;
    if (total("rented-legend")) total("rented-legend").textContent = rented;
    if (total("maintenance-legend")) total("maintenance-legend").textContent = maintenance;
    if (total("availability-bar")) total("availability-bar").style.width = vehicles ? (available/vehicles*100)+"%" : "0%";

    const container = total("recent-rentals");
    if (container) {
        const rows = [...store.rentals].slice(-5).reverse();
        container.innerHTML = rows.length ? `
            <table><thead><tr><th>CUSTOMER</th><th>VEHICLE</th><th>PERIOD</th><th>STATUS</th></tr></thead>
            <tbody>${rows.map(r => `<tr><td><strong>${escapeHTML(r.customer)}</strong></td><td>${escapeHTML(r.vehicle)}</td><td>${escapeHTML(r.start)}</td><td>${statusHTML(r.status)}</td></tr>`).join("")}</tbody></table>
        ` : `<div class="empty-state">No rental records yet.</div>`;
    }
}

function renderModule(module) {
    const config = definitions[module];
    const container = document.getElementById("module-content");
    if (!config || !container) return;

    container.innerHTML = `
        <section class="toolbar">
            <div class="search-box"><input id="search-records" type="search" placeholder="Search ${config.title.toLowerCase()}..."></div>
            <select id="status-filter"><option value="">All statuses</option>${(module === "vehicles" ? ["Available","Rented","Maintenance","Inactive"] : module === "rentals" || module === "payments" || module === "maintenance" ? [...new Set(store[module].map(x=>x.status))] : []).map(x=>`<option>${escapeHTML(x)}</option>`).join("")}</select>
            <span class="record-count" id="record-count"></span>
        </section>
        <section class="panel">
            <div class="table-wrap" id="records-table"></div>
        </section>
    `;

    const search = document.getElementById("search-records");
    const filter = document.getElementById("status-filter");
    search.addEventListener("input", () => drawTable(module));
    filter.addEventListener("change", () => drawTable(module));
    drawTable(module);
}

function drawTable(module) {
    const config = definitions[module];
    const search = document.getElementById("search-records")?.value.toLowerCase() || "";
    const filter = document.getElementById("status-filter")?.value || "";
    const rows = store[module].filter(record => {
        const matchesSearch = Object.values(record).some(value => String(value).toLowerCase().includes(search));
        const matchesFilter = !filter || record.status === filter;
        return matchesSearch && matchesFilter;
    });

    document.getElementById("record-count").textContent = `${rows.length} records`;
    const table = document.getElementById("records-table");

    if (!rows.length) {
        table.innerHTML = `<div class="empty-state">No matching records found. Add a new record to get started.</div>`;
        return;
    }

    table.innerHTML = `<table>
        <thead><tr>${config.columns.map(col=>`<th>${escapeHTML(config.labels[col] || col)}</th>`).join("")}<th>ACTIONS</th></tr></thead>
        <tbody>${rows.map(row=>`<tr>${config.columns.map(col=>{
            let value = row[col] ?? "—";
            if (col === "status") value = statusHTML(value);
            else if (["amount","rate","cost","lateFee","damageFee"].includes(col)) value = money(value);
            else value = escapeHTML(value);
            return `<td>${value}</td>`;
        }).join("")}
        <td><button class="action-btn" data-edit="${row.id}">Edit</button><button class="action-btn action-delete" data-delete="${row.id}">Delete</button></td>
        </tr>`).join("")}</tbody>
    </table>`;

    table.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click",()=>openModal(module,Number(button.dataset.edit))));
    table.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click",()=>deleteRecord(module,Number(button.dataset.delete))));
}

function openModal(module, id = null) {
    const config = definitions[module];
    const modal = document.getElementById("modal");
    const record = id ? store[module].find(x=>x.id===id) : {};
    if (!modal || !config) return;

    document.getElementById("modal-title").textContent = id ? `Edit ${config.singular}` : `Add ${config.singular}`;
    document.getElementById("form-fields").innerHTML = config.fields.map(([key,label,type,required,options]) => {
        const value = record[key] ?? "";
        let input = "";
        if (type === "select") {
            input = `<select class="form-control" name="${key}" ${required?"required":""}>
                <option value="">Select ${escapeHTML(label.toLowerCase())}</option>
                ${options.map(option=>`<option value="${escapeHTML(option)}" ${value===option?"selected":""}>${escapeHTML(option)}</option>`).join("")}
            </select>`;
        } else {
            input = `<input class="form-control" name="${key}" type="${type}" value="${escapeHTML(value)}" ${required?"required":""} ${type==="number"?'min="0" step="any"':""}>`;
        }
        return `<div class="field"><label>${escapeHTML(label)}${required?" *":""}</label>${input}</div>`;
    }).join("");

    const form = document.getElementById("record-form");
    form.onsubmit = event => {
        event.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        if (module === "vehicles" && store.vehicles.some(x=>x.registration.toLowerCase()===data.registration.toLowerCase() && x.id!==id)) {
            notify("This registration number already exists.");
            return;
        }
        if (module === "customers" && store.customers.some(x=>(x.email.toLowerCase()===data.email.toLowerCase() || x.phone===data.phone) && x.id!==id)) {
            notify("Customer email or phone already exists.");
            return;
        }
        if (module === "rentals" && data.end < data.start) {
            notify("Return date cannot be before rental date.");
            return;
        }

        for (const [key,value] of Object.entries(data)) {
            if (["amount","rate","cost","lateFee","damageFee","year"].includes(key)) data[key] = Number(value);
        }

        if (id) {
            const index = store[module].findIndex(x=>x.id===id);
            store[module][index] = {...store[module][index],...data};
            notify(`${config.singular} updated successfully.`);
        } else {
            const newId = Math.max(0,...store[module].map(x=>x.id)) + 1;
            store[module].push({id:newId,...data});
            notify(`${config.singular} added successfully.`);
        }

        saveStore();
        modal.classList.add("hidden");
        renderModule(module);
        renderDashboard();
    };
    modal.classList.remove("hidden");
}

function deleteRecord(module,id) {
    const record = store[module].find(x=>x.id===id);
    if (!record) return;
    if (!confirm(`Delete this ${definitions[module].singular.toLowerCase()} record?`)) return;
    store[module] = store[module].filter(x=>x.id!==id);
    saveStore();
    renderModule(module);
    renderDashboard();
    notify("Record deleted successfully.");
}

function renderReports() {
    const container = document.getElementById("module-content");
    if (!container) return;
    const revenue = store.payments.filter(x=>x.status==="Completed").reduce((sum,x)=>sum+Number(x.amount),0);
    const active = store.rentals.filter(x=>x.status==="Active").length;
    const avg = store.vehicles.length ? store.vehicles.reduce((sum,x)=>sum+Number(x.rate),0)/store.vehicles.length : 0;
    const monthly = {};
    store.payments.filter(x=>x.status==="Completed").forEach(x=>{
        const month = (x.date || "").slice(0,7) || "Unknown";
        monthly[month] = (monthly[month] || 0) + Number(x.amount);
    });
    const entries = Object.entries(monthly).sort().slice(-6);
    const max = Math.max(1,...entries.map(x=>x[1]));

    container.innerHTML = `
        <div class="report-grid">
            <article class="report-card"><p>TOTAL REVENUE</p><h3>${money(revenue)}</h3></article>
            <article class="report-card"><p>ACTIVE RENTALS</p><h3>${active}</h3></article>
            <article class="report-card"><p>AVERAGE DAILY RATE</p><h3>${money(avg.toFixed(0))}</h3></article>
        </div>
        <section class="panel">
            <div class="panel-heading"><div><p class="eyebrow">FINANCIAL OVERVIEW</p><h3>Revenue summary</h3></div><span class="live-label">COMPLETED PAYMENTS</span></div>
            <div class="chart-bars">${entries.length ? entries.map(([month,value])=>`<div class="chart-column"><div class="chart-bar" title="${money(value)}" style="height:${Math.max(4,value/max*100)}%"></div><small>${escapeHTML(month)}</small></div>`).join("") : `<div class="empty-state">Payment data will appear here.</div>`}</div>
        </section>
        <section class="panel" style="margin-top:16px">
            <div class="panel-heading"><div><p class="eyebrow">FLEET PERFORMANCE</p><h3>Vehicle status report</h3></div></div>
            <div class="table-wrap"><table><thead><tr><th>STATUS</th><th>NUMBER OF VEHICLES</th></tr></thead><tbody>
            ${["Available","Rented","Maintenance","Inactive"].map(status=>`<tr><td>${statusHTML(status)}</td><td>${store.vehicles.filter(v=>v.status===status).length}</td></tr>`).join("")}
            </tbody></table></div>
        </section>
    `;
}

function initialise() {
    const module = document.body.dataset.module;
    if (module === "dashboard") renderDashboard();
    else if (module === "reports") renderReports();
    else if (definitions[module]) {
        renderModule(module);
        document.querySelectorAll("[data-nav]").forEach(link=>{
            if(link.dataset.nav===module) link.classList.add("active");
        });
        document.getElementById("add-record")?.addEventListener("click",()=>openModal(module));
    }

    document.getElementById("close-modal")?.addEventListener("click",()=>document.getElementById("modal").classList.add("hidden"));
    document.getElementById("cancel-modal")?.addEventListener("click",()=>document.getElementById("modal").classList.add("hidden"));
    document.getElementById("modal")?.addEventListener("click",event=>{
        if(event.target.id==="modal") event.currentTarget.classList.add("hidden");
    });
}

document.addEventListener("DOMContentLoaded",initialise);
