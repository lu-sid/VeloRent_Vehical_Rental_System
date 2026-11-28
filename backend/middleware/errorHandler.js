// Central error handling: turns MySQL errors into friendly JSON messages

class HttpError extends Error {
    constructor(status, message, details) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

const FIELD_NAMES = {
    uq_customers_email: 'email address', uq_customers_phone: 'phone number',
    uq_customers_license: 'driving licence number', uq_vehicles_reg: 'registration number',
    uq_employees_email: 'email address', uq_employees_phone: 'phone number',
    uq_returns_rental: 'rental (a return is already recorded for it)'
};

function notFound(req, res) {
    res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {   // eslint-disable-line no-unused-vars
    if (err instanceof HttpError) {
        return res.status(err.status).json({ success: false, message: err.message, details: err.details });
    }
    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ success: false, message: 'Invalid JSON in request body.' });
    }
    switch (err && err.code) {
        case 'ER_DUP_ENTRY': {
            const key = Object.keys(FIELD_NAMES).find(k => String(err.sqlMessage).includes(k));
            return res.status(409).json({ success: false,
                message: `Duplicate value: this ${key ? FIELD_NAMES[key] : 'record'} already exists.` });
        }
        case 'ER_ROW_IS_REFERENCED_2':
        case 'ER_ROW_IS_REFERENCED':
            return res.status(409).json({ success: false,
                message: 'Cannot delete: other records (for example rentals) still depend on this record.' });
        case 'ER_NO_REFERENCED_ROW_2':
        case 'ER_NO_REFERENCED_ROW':
            return res.status(400).json({ success: false, message: 'Selected customer, vehicle, employee or rental does not exist.' });
        case 'ER_CHECK_CONSTRAINT_VIOLATED':
        case 'ER_CONSTRAINT_FAILED':
            return res.status(400).json({ success: false, message: 'A database CHECK constraint failed. Please verify the values (dates, amounts, phone, email).' });
        case 'ER_BAD_NULL_ERROR':
            return res.status(400).json({ success: false, message: 'A required field is missing.' });
        case 'ER_TRUNCATED_WRONG_VALUE':
        case 'ER_WARN_DATA_OUT_OF_RANGE':
        case 'ER_DATA_TOO_LONG':
        case 'WARN_DATA_TRUNCATED':
            return res.status(400).json({ success: false, message: 'One of the values is invalid or too long.' });
        case 'ECONNREFUSED':
        case 'ER_ACCESS_DENIED_ERROR':
        case 'ER_BAD_DB_ERROR':
            return res.status(503).json({ success: false,
                message: 'Cannot connect to MySQL. Check backend/.env and make sure the database is created.' });
        default:
            console.error(err);
            return res.status(500).json({ success: false, message: 'Internal server error.' });
    }
}

module.exports = { HttpError, notFound, errorHandler };
