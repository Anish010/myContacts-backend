const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ?? 500;
    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            res.json({ message: err.message, stack: err.stack });
            break;
        case constants.NOT_FOUND:
            res.json({ message: 'Resource not found' });
            break;
        case constants.INTERNAL_SERVER_ERROR:
            res.json({ message: 'Internal Server Error' });
            break;
        case constants.FORBIDDEN:
            res.json({ message: 'Forbidden' });
            break;
        case constants.UNAUTHORIZED:
            res.json({ message: 'Unauthorized' });
            break;
        default:
            res.json({ message: err.message });
    }
}

module.exports = errorHandler;