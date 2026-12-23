



const detectService =
require('../services/detect.service');

const logger =
require('../services/logger');



// =========================
// DETECT API
// =========================

exports.detect = (

    req,
    res

) => {

    try {

        console.log(

            'BODY:',
            req.body
        );



        // =====================
        // DETECT
        // =====================

        const result =

            detectService.detect(

                req.body
            );



        // =====================
        // IF ATTACK
        // =====================

        if (result.isAttack) {

            const payload =

                JSON.stringify(req.body);



            const ip =

                req.headers[
                    'x-forwarded-for'
                ] ||

                req.socket
                    .remoteAddress ||

                req.ip;



            const logData = {

                ip:

                    ip.replace(
                        '::ffff:',
                        ''
                    ),

                country:
                    'Unknown',

                target:
                    'Victim Login API',

                type:
                    result.type,

                payload,

                time:
                    new Date()
            };



            // =====================
            // SAVE LOG
            // =====================

           logger.log(logData);
        }



        return res.json(result);

    } catch (err) {

        console.log(err);

        return res.status(500).json({

            error:
                err.message
        });
    }
};