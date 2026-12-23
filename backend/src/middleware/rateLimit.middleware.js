const requests = {};

module.exports = (req, res, next) => {

    const ip = req.ip;

    if(
        req.originalUrl.startsWith('/api/logs') ||
        req.originalUrl.startsWith('/api/blocks') ||
        req.originalUrl.startsWith('/api/detect')
    ){
        return next();
    }

    if (!requests[ip]) {
        requests[ip] = 1;
    } else {
        requests[ip]++;
    }

    if (requests[ip] > 100) {

        return res.status(429).json({
            message: 'Too many requests'
        });
    }

    next();
};