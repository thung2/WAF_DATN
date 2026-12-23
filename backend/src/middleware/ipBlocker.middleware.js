




// const ipBlockService =
// require(
//     '../services/ipBlock.service'
// );

// module.exports = (

//     req,
//     res,
//     next

// ) => {

//     let ip =

//         req.headers[
//             'x-forwarded-for'
//         ] ||

//         req.socket
//             .remoteAddress ||

//         req.ip;

//     // =====================
//     // NORMALIZE IP
//     // =====================

//     if (
//         ip &&
//         ip.includes('::ffff:')
//     ) {

//         ip =
//             ip.replace(
//                 '::ffff:',
//                 ''
//             );
//     }

//     if (
//         ip === '::1'
//     ) {

//         ip =
//             '127.0.0.1';
//     }

//     console.log(
//         '🔍 CHECK IP:',
//         ip
//     );

//     // =====================
//     // SKIP API
//     // =====================

//     if(

//         req.originalUrl.startsWith('/api/logs') ||

//         req.originalUrl.startsWith('/api/blocks')

//     ){

//         return next();
//     }

//     // =====================
//     // BLOCK CHECK
//     // =====================

//     if (

//         ipBlockService
//             .isBlocked(ip)

//     ) {

//         console.log(
//             '⛔ BLOCKED:',
//             ip
//         );

//         return res
//             .status(403)
//             .json({

//                 success:false,

//                 message:
//                     'Your IP is blocked'
//             });
//     }

//     next();
// };



const ipBlockService =
require(
    '../services/ipBlock.service'
);

module.exports = async (

    req,
    res,
    next

) => {

    let ip =

        req.headers[
            'x-forwarded-for'
        ] ||

        req.socket
            .remoteAddress ||

        req.ip;

    // =====================
    // NORMALIZE IP
    // =====================

    if (
        ip &&
        ip.includes('::ffff:')
    ) {

        ip =
            ip.replace(
                '::ffff:',
                ''
            );
    }

    if (
        ip === '::1'
    ) {

        ip =
            '127.0.0.1';
    }

    console.log(
        '🔍 CHECK IP:',
        ip
    );

    // =====================
    // SKIP API
    // =====================

    if(

        req.originalUrl.startsWith('/api/logs') ||

        req.originalUrl.startsWith('/api/blocks')

    ){

        return next();
    }

    // =====================
    // BLOCK CHECK
    // =====================

    const blocked =

        await
        ipBlockService
            .isBlocked(ip);

    if (blocked) {

        console.log(
            '⛔ BLOCKED:',
            ip
        );

        return res
            .status(403)
            .json({

                success:false,

                message:
                    'Your IP is blocked'
            });
    }

    next();
};