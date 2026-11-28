// Request validation. Each rule: { label, type, required, min, max, maxLength, options }
const { HttpError } = require('./errorHandler');

const DATE_RE  = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9]{10,15}$/;

function isRealDate(value) {
    if (!DATE_RE.test(value)) return false;
    const d = new Date(value + 'T00:00:00Z');
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function checkField(key, rule, raw, errors) {
    const label = rule.label || key;
    const empty = raw === undefined || raw === null || String(raw).trim() === '';
    if (empty) {
        if (rule.required) errors.push(`${label} is required.`);
        return undefined;
    }
    let value = typeof raw === 'string' ? raw.trim() : raw;
    switch (rule.type) {
        case 'int':
        case 'number': {
            const n = Number(value);
            if (!Number.isFinite(n) || (rule.type === 'int' && !Number.isInteger(n))) {
                errors.push(`${label} must be a valid ${rule.type === 'int' ? 'whole number' : 'number'}.`); return undefined;
            }
            if (rule.min !== undefined && n < rule.min) errors.push(`${label} must be at least ${rule.min}.`);
            if (rule.max !== undefined && n > rule.max) errors.push(`${label} must be at most ${rule.max}.`);
            return n;
        }
        case 'date':
            if (!isRealDate(String(value))) errors.push(`${label} must be a valid date (YYYY-MM-DD).`);
            return String(value);
        case 'email':
            if (!EMAIL_RE.test(value)) errors.push(`${label} must be a valid email address.`);
            return String(value).toLowerCase();
        case 'phone':
            if (!PHONE_RE.test(value)) errors.push(`${label} must contain 10 to 15 digits only.`);
            return String(value);
        case 'enum':
            if (!rule.options.includes(value)) errors.push(`${label} must be one of: ${rule.options.join(', ')}.`);
            return value;
        default:
            value = String(value);
            if (rule.maxLength && value.length > rule.maxLength) errors.push(`${label} must be at most ${rule.maxLength} characters.`);
            if (rule.minLength && value.length < rule.minLength) errors.push(`${label} must be at least ${rule.minLength} characters.`);
            return value;
    }
}

// Express middleware factory: validates req.body and replaces it with clean values
function validate(rules) {
    return (req, res, next) => {
        const errors = [];
        const clean = {};
        for (const [key, rule] of Object.entries(rules)) {
            const v = checkField(key, rule, (req.body || {})[key], errors);
            if (v !== undefined) clean[key] = v;
        }
        if (errors.length) return next(new HttpError(400, errors[0], errors));
        req.body = clean;
        next();
    };
}

// :id parameter must be a positive integer
function validateId(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return next(new HttpError(400, 'Invalid record id.'));
    req.params.id = id;
    next();
}

const rules = {
    customer: {
        full_name:  { label: 'Full name', required: true, maxLength: 100, minLength: 2 },
        email:      { label: 'Email', type: 'email', required: true, maxLength: 120 },
        phone:      { label: 'Phone number', type: 'phone', required: true },
        license_no: { label: 'Driving licence number', required: true, maxLength: 30, minLength: 5 },
        address:    { label: 'Address', maxLength: 200 },
        city:       { label: 'City', maxLength: 60 }
    },
    vehicle: {
        registration_no:  { label: 'Registration number', required: true, maxLength: 20 },
        brand:            { label: 'Brand', required: true, maxLength: 50 },
        model:            { label: 'Model', required: true, maxLength: 60 },
        category:         { label: 'Category', type: 'enum', required: true, options: ['Sedan','SUV','Hatchback','Luxury','Sports','Electric'] },
        manufacture_year: { label: 'Manufacturing year', type: 'int', required: true, min: 2000, max: 2030 },
        daily_rate:       { label: 'Daily rate', type: 'number', required: true, min: 1 },
        status:           { label: 'Status', type: 'enum', options: ['Available','Rented','Maintenance','Inactive'] }
    },
    employee: {
        full_name: { label: 'Full name', required: true, maxLength: 100, minLength: 2 },
        role:      { label: 'Role', type: 'enum', required: true, options: ['Manager','Rental Agent','Mechanic','Accountant'] },
        phone:     { label: 'Phone number', type: 'phone', required: true },
        email:     { label: 'Email', type: 'email', required: true, maxLength: 120 },
        hire_date: { label: 'Hire date', type: 'date' }
    },
    rental: {
        customer_id:          { label: 'Customer', type: 'int', required: true, min: 1 },
        vehicle_id:           { label: 'Vehicle', type: 'int', required: true, min: 1 },
        employee_id:          { label: 'Employee', type: 'int', required: true, min: 1 },
        rental_date:          { label: 'Rental date', type: 'date', required: true },
        expected_return_date: { label: 'Expected return date', type: 'date', required: true },
        total_amount:         { label: 'Total amount', type: 'number', min: 0 },
        status:               { label: 'Status', type: 'enum', options: ['Active','Completed','Cancelled'] }
    },
    returnRecord: {
        rental_id:   { label: 'Rental', type: 'int', required: true, min: 1 },
        return_date: { label: 'Return date', type: 'date', required: true },
        late_fee:    { label: 'Late fee', type: 'number', min: 0 },
        damage_fee:  { label: 'Damage fee', type: 'number', min: 0 },
        remarks:     { label: 'Remarks', maxLength: 255 }
    },
    payment: {
        rental_id:    { label: 'Rental', type: 'int', required: true, min: 1 },
        amount:       { label: 'Amount', type: 'number', required: true, min: 1 },
        payment_date: { label: 'Payment date', type: 'date', required: true },
        method:       { label: 'Payment method', type: 'enum', required: true, options: ['UPI','Cash','Card','Bank Transfer'] },
        status:       { label: 'Payment status', type: 'enum', required: true, options: ['Completed','Pending','Failed'] }
    },
    maintenance: {
        vehicle_id:   { label: 'Vehicle', type: 'int', required: true, min: 1 },
        service_date: { label: 'Service date', type: 'date', required: true },
        description:  { label: 'Description', required: true, maxLength: 200, minLength: 3 },
        cost:         { label: 'Cost', type: 'number', min: 0 },
        status:       { label: 'Status', type: 'enum', required: true, options: ['Pending','In Progress','Completed'] }
    }
};

module.exports = { validate, validateId, rules };
