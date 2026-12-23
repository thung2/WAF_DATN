







// console.log(
//     'WAF VERSION HYBRID'
// );

// const detectService =
// require('../services/detect.service');

// const logger =
// require('../services/logger');

// const geoService =
// require('../services/geo.service');

// const ipBlockService =
// require('../services/ipBlock.service');

// module.exports = (

//     req,
//     res,
//     next

// ) => {

//     console.log('\n🔥 INCOMING REQUEST');

//     console.log(
//         req.method,
//         req.originalUrl
//     );

//     // =========================
//     // IGNORE DASHBOARD APIs
//     // =========================

//     if (

//         req.originalUrl.startsWith('/api/logs') ||

//         req.originalUrl.startsWith('/api/blocks')

//     ) {

//         return next();
//     }

//     // =========================
//     // BUILD PAYLOAD
//     // =========================

//     let payload = '';

//     if (
//         req.body &&
//         Object.keys(req.body).length
//     ) {

//         payload +=
//         JSON.stringify(req.body);
//     }

//     if (
//         req.query &&
//         Object.keys(req.query).length
//     ) {

//         payload +=
//         JSON.stringify(req.query);
//     }

//     console.log(
//         'PAYLOAD:',
//         payload
//     );

//     // Không có dữ liệu
//     if (!payload) {

//         return next();
//     }

//     // =========================
//     // DETECT
//     // =========================

//     const result =
//         detectService.detect(
//             payload
//         );

//     console.log(
//         'DETECT RESULT:',
//         result
//     );

//     // =========================
//     // GET CLIENT IP
//     // =========================

//     let attackerIP =

//         req.headers[
//             'x-forwarded-for'
//         ] ||

//         req.connection
//             .remoteAddress ||

//         req.socket
//             .remoteAddress ||

//         req.ip;

//     if (
//         attackerIP &&
//         attackerIP.includes(',')
//     ) {

//         attackerIP =
//             attackerIP
//             .split(',')[0];
//     }

//     if (
//         attackerIP &&
//         attackerIP.includes(
//             '::ffff:'
//         )
//     ) {

//         attackerIP =
//             attackerIP.replace(
//                 '::ffff:',
//                 ''
//             );
//     }

//     // =========================
//     // GEO LOOKUP
//     // =========================

//     const geo =
//         geoService.lookup(
//             attackerIP
//         );

//     // =====================================================
//     // RULE ENGINE
//     // =====================================================

//     if (

//         result.isAttack &&

//         result.source === 'RULE'

//     ) {

//         console.log(
//             '🚨 RULE ATTACK:',
//             result.type
//         );

//         const logData = {

//             ip:
//                 attackerIP,

//             country:
//                 geo.country,

//             city:
//                 geo.city,

//             target:
//                 req.originalUrl,

//             type:
//                 result.type,

//             source:
//                 'RULE',

//             payload,

//             status:
//                 'BLOCKED',

//             time:
//                 new Date()
//         };

//         logger.log(
//             logData
//         );

//         // =====================
//         // AUTO BLOCK
//         // =====================

//         const logs =
//             logger.getLogs();

//         const count =

//             logs.filter(

//                 log =>

//                     log.ip ===
//                     attackerIP &&

//                     log.status ===
//                     'BLOCKED'

//             ).length;

//         const limit =
//             ipBlockService.getLimit();

//         let newlyBlocked =
//             false;

//         if (

//             attackerIP !==
//             '127.0.0.1' &&

//             attackerIP !==
//             '::1' &&

//             count >= limit

//         ) {

//             if (

//                 !ipBlockService
//                     .isBlocked(
//                         attackerIP
//                     )

//             ) {

//                 ipBlockService
//                     .blockIP(
//                         attackerIP
//                     );

//                 newlyBlocked =
//                     true;

//                 console.log(
//                     '⛔ AUTO BLOCK:',
//                     attackerIP
//                 );
//             }
//         }

//         // =====================
//         // SOCKET
//         // =====================

//         const io =
//             req.app.get('io');

//         if (io) {

//             io.emit(
//                 'new_attack',
//                 logData
//             );

//             if (
//                 newlyBlocked
//             ) {

//                 io.emit(

//                     'block_update',

//                     ipBlockService
//                     .getBlockedIPs()
//                 );
//             }
//         }

//         return res
//             .status(403)
//             .json({

//                 success:
//                     false,

//                 attack:
//                     result.type,

//                 source:
//                     'RULE',

//                 message:
//                     'Blocked by WAF'
//             });
//     }

//     // =====================================================
//     // AI WARNING
//     // =====================================================

//     // fix 20-6-

//     if (

//         result.warning === true &&

//         result.source === 'AI'

//     ) {

//         console.log(
//             '⚠ AI WARNING:',
//             result.type
//         );

//         const warningLog = {

//             ip:
//                 attackerIP,

//             country:
//                 geo.country,

//             city:
//                 geo.city,

//             target:
//                 req.originalUrl,

//             type:
//                 result.type,

//             source:
//                 'AI',

//             payload,

//             status:
//                 'WARNING',

//             time:
//                 new Date()
//         };

//         logger.log(
//             warningLog
//         );

//         const io =
//             req.app.get('io');

//         if (io) {

//             io.emit(
//                 'new_warning',
//                 warningLog
//             );
//         }
//     }

//     // =====================================================
//     // NORMAL REQUEST
//     // =====================================================

//     next();
// };





console.log('WAF VERSION HYBRID + MONGODB');

const detectService =
require('../services/detect.service');

const logger =
require('../services/logger');

const geoService =
require('../services/geo.service');

const ipBlockService =
require('../services/ipBlock.service');

module.exports = async (

    req,
    res,
    next

) => {

    try {

        console.log('\n🔥 INCOMING REQUEST');

        console.log(
            req.method,
            req.originalUrl
        );

        // =========================
        // IGNORE DASHBOARD APIs
        // =========================

        if (

            req.originalUrl.startsWith('/api/logs') ||

            req.originalUrl.startsWith('/api/blocks')

        ) {

            return next();
        }

        // =========================
        // BUILD PAYLOAD
        // =========================

        let payload = '';

        if (

            req.body &&
            Object.keys(req.body).length

        ) {

            payload +=
            JSON.stringify(req.body);
        }

        if (

            req.query &&
            Object.keys(req.query).length

        ) {

            payload +=
            JSON.stringify(req.query);
        }

        console.log(
            'PAYLOAD:',
            payload
        );

        if (!payload) {

            return next();
        }

        // =========================
        // DETECT
        // =========================

        const result =

            detectService.detect(
                payload
            );

        console.log(
            'DETECT RESULT:',
            result
        );

        // =========================
        // CLIENT IP
        // =========================

        let attackerIP =

            req.headers[
                'x-forwarded-for'
            ] ||

            req.connection
                .remoteAddress ||

            req.socket
                .remoteAddress ||

            req.ip;

        if (

            attackerIP &&
            attackerIP.includes(',')

        ) {

            attackerIP =
                attackerIP
                .split(',')[0];
        }

        if (

            attackerIP &&
            attackerIP.includes(
                '::ffff:'
            )

        ) {

            attackerIP =
                attackerIP.replace(
                    '::ffff:',
                    ''
                );
        }

        // =========================
        // GEO LOOKUP
        // =========================

        const geo =

            geoService.lookup(
                attackerIP
            );

        // =====================================================
        // RULE ENGINE ATTACK
        // =====================================================

        if (

            result.isAttack === true &&

            result.source === 'RULE'

        ) {

            console.log(
                '🚨 RULE ATTACK:',
                result.type
            );

            const logData = {

                ip:
                    attackerIP,

                country:
                    geo.country,

                city:
                    geo.city,

                target:
                    req.originalUrl,

                type:
                    result.type,

                source:
                    'RULE',

                payload,

                status:
                    'BLOCKED',

                time:
                    new Date()
            };

            // =====================
            // SAVE TO MONGODB
            // =====================

            await logger.log(
                logData
            );

            // =====================
            // AUTO BLOCK
            // =====================

            const logs =

                await logger.getLogs();

            const count =

                logs.filter(

                    log =>

                        log.ip ===
                        attackerIP &&

                        log.status ===
                        'BLOCKED'

                ).length;

            const limit =

                ipBlockService.getLimit();

            let newlyBlocked =
                false;

            if (

                attackerIP !==
                '127.0.0.1' &&

                attackerIP !==
                '::1' &&

                count >= limit

            ) {

                const alreadyBlocked =

                    await ipBlockService
                        .isBlocked(
                            attackerIP
                        );

                if (

                    !alreadyBlocked

                ) {

                    await ipBlockService
                        .blockIP(
                            attackerIP
                        );

                    newlyBlocked =
                        true;

                    console.log(
                        '⛔ AUTO BLOCK:',
                        attackerIP
                    );
                }
            }

            // =====================
            // SOCKET.IO
            // =====================

            const io =
                req.app.get('io');

            if (io) {

                io.emit(
                    'new_attack',
                    logData
                );

                if (
                    newlyBlocked
                ) {

                    const blockedIPs =

                        await ipBlockService
                            .getBlockedIPs();

                    io.emit(

                        'block_update',

                        blockedIPs
                    );
                }
            }

            return res
                .status(403)
                .json({

                    success:
                        false,

                    attack:
                        result.type,

                    source:
                        'RULE',

                    message:
                        'Blocked by WAF'
                });
        }

        // =====================================================
        // AI WARNING
        // =====================================================

        if (

            result.warning === true &&

            result.source === 'AI'

        ) {

            console.log(
                '⚠ AI WARNING:',
                result.type
            );

            const warningLog = {

                ip:
                    attackerIP,

                country:
                    geo.country,

                city:
                    geo.city,

                target:
                    req.originalUrl,

                type:
                    result.type,

                source:
                    'AI',

                payload,

                status:
                    'WARNING',

                time:
                    new Date()
            };

            await logger.log(
                warningLog
            );

            const io =
                req.app.get('io');

            if (io) {

                io.emit(
                    'new_warning',
                    warningLog
                );
            }
        }

        // =====================================================
        // NORMAL REQUEST
        // =====================================================

        next();

    } catch (err) {

        console.error(
            '❌ WAF ERROR:',
            err
        );

        next();
    }
};



