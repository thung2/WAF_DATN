// const fs = require('fs');
// const path = require('path');

// const blockFile =
// path.join(
//     __dirname,
//     '../storage/blocked_ips.json'
// );

// const configFile =
// path.join(
//     __dirname,
//     '../storage/block-config.json'
// );

// function readBlocked() {

//     if (!fs.existsSync(blockFile)) {

//         fs.writeFileSync(
//             blockFile,
//             '[]'
//         );
//     }

//     return JSON.parse(
//         fs.readFileSync(
//             blockFile,
//             'utf8'
//         )
//     );
// }

// function saveBlocked(data) {

//     fs.writeFileSync(
//         blockFile,
//         JSON.stringify(
//             data,
//             null,
//             2
//         )
//     );
// }

// exports.getLimit = () => {

//     const config =
//         JSON.parse(
//             fs.readFileSync(
//                 configFile,
//                 'utf8'
//             )
//         );

//     return config.maxAttack;
// };

// exports.setLimit = (value) => {

//     fs.writeFileSync(

//         configFile,

//         JSON.stringify(
//             {
//                 maxAttack: value
//             },
//             null,
//             2
//         )
//     );
// };

// exports.getBlockedIPs = () => {

//     return readBlocked();
// };

// exports.isBlocked = (ip) => {

//     const blocked =
//         readBlocked();

//     return blocked.some(

//         item =>
//             item.ip === ip
//     );
// };

// exports.blockIP = (ip) => {

//     const blocked =
//         readBlocked();

//     const exists =
//         blocked.find(

//             item =>
//                 item.ip === ip
//         );

//     if (exists) {

//         return;
//     }

//     blocked.push({

//         ip,

//         blockedAt:
//             new Date()
//     });

//     saveBlocked(blocked);
// };

// exports.unblockIP = (ip) => {

//     let blocked =
//         readBlocked();

//     blocked = blocked.filter(

//         item =>
//             item.ip !== ip
//     );

//     saveBlocked(blocked);
// };

// exports.clearAll = () => {

//     saveBlocked([]);
// };





const fs = require('fs');
const path = require('path');

const BlockedIP =
require('../models/BlockedIP');

const configFile =
path.join(
    __dirname,
    '../storage/block-config.json'
);

// =====================
// CONFIG
// =====================

exports.getLimit = () => {

    const config =
        JSON.parse(
            fs.readFileSync(
                configFile,
                'utf8'
            )
        );

    return config.maxAttack;
};

exports.setLimit = (value) => {

    fs.writeFileSync(

        configFile,

        JSON.stringify(
            {
                maxAttack: value
            },
            null,
            2
        )
    );
};

// =====================
// BLOCKED IP
// =====================

exports.getBlockedIPs =
async () => {

    return await
    BlockedIP.find()
        .sort({
            blockedAt: -1
        });

};

exports.isBlocked =
async (ip) => {

    const blocked =

        await BlockedIP.findOne({

            ip

        });

    return !!blocked;
};

exports.blockIP =
async (ip) => {
     console.log(
        '🚨 BLOCK IP FUNCTION CALLED:',
        ip
    );

    const exists =

        await BlockedIP.findOne({

            ip

        });

    if (exists) {

        return;
    }

    await BlockedIP.create({

        ip,

        blockedAt:
            new Date()

    });

    console.log(
        '🚫 BLOCKED IP:',
        ip
    );
};

exports.unblockIP =
async (ip) => {

    await BlockedIP.deleteOne({

        ip

    });

};

exports.clearAll =
async () => {

    await BlockedIP.deleteMany({});

};