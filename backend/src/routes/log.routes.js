


// const router =
// require('express').Router();

// const logger =
// require('../services/logger');



// // =========================
// // GET ALL LOGS
// // =========================

// router.get('/', (req, res) => {

//     try {

//         const logs =
//             logger.getLogs();

//         res.json(logs);

//     } catch (err) {

//         console.log(err);

//         res.status(500).json({

//             error:
//                 'Cannot read logs'
//         });
//     }
// });



// module.exports = router;





const router = require('express').Router();

const logController =
require('../controllers/log.controller');

router.get(
    '/',
    logController.getLogs
);

router.post(
    '/',
    logController.addLog
);

router.delete(
    '/',
    logController.clearLogs
);

router.get(
    '/:id',
    logController.getLogById
);

module.exports = router;