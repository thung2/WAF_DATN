// const blockService =
// require(
//     '../services/ipBlock.service'
// );

// exports.getAll = (

//     req,
//     res

// ) => {

//     res.json(

//         blockService
//         .getBlockedIPs()
//     );
// };

// exports.unblock = (

//     req,
//     res

// ) => {

//     blockService.unblockIP(

//         req.params.ip
//     );

//     res.json({

//         success: true
//     });
// };

// exports.clearAll = (

//     req,
//     res

// ) => {

//     blockService.clearAll();

//     res.json({

//         success: true
//     });
// };

// exports.getLimit = (

//     req,
//     res

// ) => {

//     res.json({

//         limit:
//             blockService
//             .getLimit()
//     });
// };

// exports.setLimit = (

//     req,
//     res

// ) => {

//     blockService.setLimit(

//         Number(
//             req.body.limit
//         )
//     );

//     res.json({

//         success: true
//     });
// };




const blockService =
require(
    '../services/ipBlock.service'
);

// =====================
// GET ALL BLOCKED IPS
// =====================

exports.getAll = async (

    req,
    res

) => {

    try {

        const data =

            await blockService
                .getBlockedIPs();

        res.json(data);

    }
    catch (err) {

        console.error(
            'GET BLOCKED IPS ERROR:',
            err
        );

        res.status(500).json({

            success: false,

            message:
                'Failed to load blocked IPs'
        });
    }
};

// =====================
// UNBLOCK IP
// =====================

exports.unblock = async (

    req,
    res

) => {

    try {

        await blockService
            .unblockIP(

                req.params.ip
            );

        res.json({

            success: true
        });

    }
    catch (err) {

        console.error(
            'UNBLOCK ERROR:',
            err
        );

        res.status(500).json({

            success: false,

            message:
                'Failed to unblock IP'
        });
    }
};

// =====================
// CLEAR ALL
// =====================

exports.clearAll = async (

    req,
    res

) => {

    try {

        await blockService
            .clearAll();

        res.json({

            success: true
        });

    }
    catch (err) {

        console.error(
            'CLEAR BLOCK LIST ERROR:',
            err
        );

        res.status(500).json({

            success: false,

            message:
                'Failed to clear blocked IP list'
        });
    }
};

// =====================
// GET LIMIT
// =====================

exports.getLimit = (

    req,
    res

) => {

    try {

        res.json({

            limit:
                blockService
                    .getLimit()
        });

    }
    catch (err) {

        console.error(
            'GET LIMIT ERROR:',
            err
        );

        res.status(500).json({

            success: false,

            message:
                'Failed to get limit'
        });
    }
};

// =====================
// SET LIMIT
// =====================

exports.setLimit = (

    req,
    res

) => {

    try {

        blockService.setLimit(

            Number(
                req.body.limit
            )
        );

        res.json({

            success: true
        });

    }
    catch (err) {

        console.error(
            'SET LIMIT ERROR:',
            err
        );

        res.status(500).json({

            success: false,

            message:
                'Failed to update limit'
        });
    }
};