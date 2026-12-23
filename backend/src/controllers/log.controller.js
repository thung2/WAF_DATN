





// const fs = require('fs');

// const path = require('path');

// const logFile = path.join(__dirname, '../../logs/attacks.json');

// exports.getLogs = (req, res) => {

//     try {

//         if (!fs.existsSync(logFile)) {

//             return res.json([]);
//         }

//         const data = fs.readFileSync(logFile, 'utf-8');

//         if (!data || data.trim() === '') {

//             return res.json([]);
//         }

//         const logs = JSON.parse(data);

//         res.json(logs);

//     } catch (err) {

//         console.log(err);

//         res.status(500).json({
//             error: err.message
//         });
//     }
// };

// exports.addLog = (req, res) => {

//     try {

//         let logs = [];

//         if (fs.existsSync(logFile)) {

//             const data = fs.readFileSync(logFile, 'utf-8');

//             if (data && data.trim() !== '') {

//                 logs = JSON.parse(data);
//             }
//         }

//         const newLog = {

//             ip: req.body.ip,
//             country: req.body.country || 'Unknown',
//             target: req.body.target || 'Victim API',
//             type: req.body.type,
//             source: req.body.source ||'RULE',
//             payload: req.body.payload,
//             time: new Date()
//         };

//         logs.unshift(newLog);

//         fs.writeFileSync(
//             logFile,
//             JSON.stringify(logs, null, 2)
//         );

//         global.io.emit('new_attack', newLog);

//         console.log('✅ LOG SAVED');

//         res.json({
//             success: true,
//             log: newLog
//         });

//     } catch (err) {

//         console.log(err);

//         res.status(500).json({
//             error: err.message
//         });
//     }
// };






const Log = require('../models/Log');

// =========================
// GET ALL LOGS
// =========================
exports.getLogs = async (req, res) => {

    try {

        const logs = await Log
            .find()
            .sort({ time: -1 });

        res.json(logs);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });
    }
};


// =========================
// ADD LOG
// =========================
exports.addLog = async (req, res) => {

    try {

        const newLog = new Log({

            ip:
                req.body.ip,

            country:
                req.body.country ||
                'Unknown',

            city:
                req.body.city ||
                'Unknown',

            target:
                req.body.target ||
                'Victim API',

            type:
                req.body.type,

            source:
                req.body.source ||
                'RULE',

            payload:
                req.body.payload,

            status:
                req.body.status ||
                'WARNING',

            time:
                new Date()
        });

        await newLog.save();

        // realtime dashboard
        if (global.io) {

            global.io.emit(
                'new_attack',
                newLog
            );
        }

        console.log(
            '✅ LOG SAVED TO MONGODB'
        );

        res.json({

            success: true,

            log: newLog
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            error:
                err.message
        });
    }
};


// =========================
// DELETE ALL LOGS
// =========================
exports.clearLogs = async (req, res) => {

    try {

        await Log.deleteMany({});

        res.json({

            success: true,

            message:
                'All logs deleted'
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            error:
                err.message
        });
    }
};


// =========================
// GET LOG BY ID
// =========================
exports.getLogById = async (req, res) => {

    try {

        const log = await Log.findById(
            req.params.id
        );

        if (!log) {

            return res.status(404).json({

                error:
                    'Log not found'
            });
        }

        res.json(log);

    } catch (err) {

        console.error(err);

        res.status(500).json({

            error:
                err.message
        });
    }
};