




// // backend/src/services/logger.js

// console.log(
//     "🔥 LOGGER FILE LOADED"
// );

// const fs =
// require('fs');

// const path =
// require('path');

// const ws =
// require('../websocket/ws.server');



// // =========================
// // LOG FILE
// // =========================

// const logFile = path.join(

//     __dirname,

//     '../storage/logs.txt'
// );



// // =========================
// // INIT FILE
// // =========================

// if (!fs.existsSync(logFile)) {

//     fs.writeFileSync(
//         logFile,
//         ''
//     );
// }



// // =========================
// // SAVE LOG
// // =========================

// exports.log = (data) => {

//     console.log(
//         "🧪 LOGGER CALLED"
//     );

   

//     try {

//         // =====================
//         // BUILD LOG ENTRY
//         // =====================

//         const logEntry = {

//             ...data,

//             time:
//                 new Date()
//                 .toISOString()
//         };



//         // =====================
//         // WRITE FILE
//         // =====================

//         fs.appendFileSync(

//             logFile,

//             JSON.stringify(
//                 logEntry
//             ) + '\n'
//         );

//         console.log(
//             "✅ Log written"
//         );



//         // =====================
//         // REALTIME WEBSOCKET
//         // =====================

//         ws.sendLog(logEntry);



//     } catch (err) {

//         console.error(

//             "❌ Log error:",

//             err
//         );
//     }
// };



// // =========================
// // GET ALL LOGS
// // =========================

// exports.getLogs = () => {

//     try {

//         if (!fs.existsSync(logFile)) {

//             return [];
//         }

//         const raw =

//             fs.readFileSync(

//                 logFile,

//                 'utf-8'
//             );

//         if (

//             !raw ||

//             raw.trim() === ''

//         ) {

//             return [];
//         }



//         // =====================
//         // EACH LINE = JSON
//         // =====================

//         return raw

//             .trim()

//             .split('\n')

//             .map(line => {

//                 try {

//                     return JSON.parse(line);

//                 } catch {

//                     return null;
//                 }
//             })

//             .filter(Boolean);

//     } catch (err) {

//         console.log(

//             "❌ READ LOG ERROR:",

//             err.message
//         );

//         return [];
//     }
// };

















console.log(
    '🔥 LOGGER MONGODB LOADED'
);

const Log =
require('../models/Log');

const ws =
require('../websocket/ws.server');


// =========================
// SAVE LOG
// =========================

exports.log = async (data) => {

    try {

        console.log(
            '🧪 LOGGER CALLED'
        );

        const logEntry =

            await Log.create({

                ...data,

                time:
                    new Date()

            });

        console.log(
            '✅ Log Saved MongoDB'
        );

        ws.sendLog(
            logEntry
        );

        return logEntry;

    } catch (err) {

        console.error(

            '❌ LOG SAVE ERROR:',

            err.message
        );
    }
};


// =========================
// GET ALL LOGS
// =========================

exports.getLogs = async () => {

    try {

        return await Log

            .find()

            .sort({

                time: -1

            })

            .lean();

    } catch (err) {

        console.log(

            '❌ GET LOG ERROR:',

            err.message
        );

        return [];
    }

};


// =========================
// GET LAST N LOGS
// =========================

exports.getRecentLogs = async (

    limit = 100

) => {

    try {

        return await Log

            .find()

            .sort({

                time: -1

            })

            .limit(limit)

            .lean();

    } catch (err) {

        return [];
    }

};


// =========================
// GET LOGS BY IP
// =========================

exports.getLogsByIP = async (

    ip

) => {

    try {

        return await Log

            .find({

                ip

            })

            .sort({

                time: -1

            })

            .lean();

    } catch (err) {

        return [];
    }

};


// =========================
// COUNT ATTACKS OF IP
// =========================

exports.countBlockedByIP =
async (ip) => {

    try {

        return await Log.countDocuments({

            ip,

            status:
                'BLOCKED'

        });

    } catch {

        return 0;
    }

};


// =========================
// DELETE ALL LOGS
// =========================

exports.clearLogs = async () => {

    try {

        await Log.deleteMany({});

        console.log(
            '🗑 Logs Cleared'
        );

    } catch (err) {

        console.log(
            err.message
        );
    }

};