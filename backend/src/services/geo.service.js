// const axios = require('axios');
// const geoip = require('geoip-lite');

// exports.getIP = async (ip) => {

//     try {

//         const res = await axios.get(`http://ip-api.com/json/${ip}`);

//         return res.data;

//     } catch (err) {

//         return {
//             country: 'Unknown'
//         };
//     }
// };

// exports.getCountry = (ip) => {

//     const geo = geoip.lookup(ip);

//     if (!geo) {
//         return 'Unknown';
//     }

//     return geo.country;
// };



const geoip =
require('geoip-lite');

exports.lookup = (ip) => {

    try {

        if (!ip) {

            return {

                country:
                    'Unknown',

                city:
                    'Unknown'
            };
        }

        ip =
            ip.replace(
                '::ffff:',
                ''
            );

        // =====================
        // PRIVATE IP
        // =====================

        if (

            ip.startsWith(
                '192.168.'
            ) ||

            ip.startsWith(
                '10.'
            ) ||

            ip.startsWith(
                '172.'
            )

        ) {

            return {

                country:
                    'LAN',

                city:
                    'Internal Network'
            };
        }

        const geo =
            geoip.lookup(ip);

        if (!geo) {

            return {

                country:
                    'Unknown',

                city:
                    'Unknown'
            };
        }

        return {

            country:
                geo.country,

            city:
                geo.city ||
                'Unknown'
        };

    } catch (err) {

        console.log(
            'GEO ERROR:',
            err
        );

        return {

            country:
                'Unknown',

            city:
                'Unknown'
        };
    }
};