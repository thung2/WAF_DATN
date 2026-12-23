// const express = require('express');
// const cors = require('cors');
// const http = require('http');

// const { createProxyMiddleware } = require('http-proxy-middleware');

// const config = require('./src/config/config');

// const detectRoutes = require('./src/routes/detect.routes');
// const logRoutes = require('./src/routes/log.routes');

// const waf = require('./src/middleware/waf.middleware');
// const rateLimit = require('./src/middleware/rateLimit.middleware');
// const ipBlocker = require('./src/middleware/ipBlocker.middleware');

// const { init } = require('./src/websocket/ws.server');

// const app = express();

// const server = http.createServer(app);

// app.use(cors());

// app.use(express.json());

// app.use(express.urlencoded({ extended: true }));

// // API
// app.use('/api/detect', detectRoutes);

// app.use('/api/logs', logRoutes);

// // SECURITY
// app.use(rateLimit);

// app.use(ipBlocker);

// app.use(waf);

// // PROXY → DVWA
// app.use('/', createProxyMiddleware({

//     target: config.VICTIM_URL,

//     changeOrigin: true,

//     onProxyReq: (proxyReq, req) => {

//         if (req.body) {

//             const bodyData = JSON.stringify(req.body);

//             proxyReq.setHeader(
//                 'Content-Type',
//                 'application/json'
//             );

//             proxyReq.setHeader(
//                 'Content-Length',
//                 Buffer.byteLength(bodyData)
//             );

//             proxyReq.write(bodyData);
//         }
//     }
// }));

// // WEBSOCKET
// init(server);

// server.listen(config.PORT,'0.0.0.0', () => {

//     console.log(
//         `🔥 WAF running at http://localhost:${config.PORT}`
//     );
// });


// backend/server.js


const express =
require('express');

const cors =
require('cors');

const http =
require('http');

const { Server } =
require('socket.io');

const {
    createProxyMiddleware
} = require(
    'http-proxy-middleware'
);

// MONGOD DATABASE
const connectDB =
require('./src/config/database');

connectDB();

// =========================
// CONFIG
// =========================

const config =
require('./src/config/config');



// =========================
// ROUTES
// =========================

const detectRoutes =
require('./src/routes/detect.routes');

const logRoutes =
require('./src/routes/log.routes');

const blockRoutes =
require(
    './src/routes/block.routes'
);


// =========================
// MIDDLEWARE
// =========================

const waf =
require('./src/middleware/waf.middleware');

const rateLimit =
require('./src/middleware/rateLimit.middleware');

const ipBlocker =
require('./src/middleware/ipBlocker.middleware');



// =========================
// EXPRESS
// =========================

const app =
express();

const server =
http.createServer(app);



// =========================
// SOCKET.IO
// =========================

const io = new Server(server, {

    cors: {

        origin: '*',

        methods: [
            'GET',
            'POST'
        ]
    }
});



// =========================
// SHARE SOCKET TO APP
// =========================

app.set('io', io);



// =========================
// SOCKET CONNECTION
// =========================

io.on('connection', (socket) => {

    console.log(
        '⚡ Frontend connected:',
        socket.id
    );

    socket.on(
        'disconnect',
        () => {

            console.log(
                '❌ Frontend disconnected'
            );
        }
    );
});



// =========================
// GLOBAL MIDDLEWARE
// =========================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({

    extended: true
}));


// SECURITY MIDDLEWARE
// =========================

app.use(rateLimit);

app.use(ipBlocker);

app.use(waf);
// =========================
// API ROUTES
// =========================

app.use(
    '/api/detect',
    detectRoutes
);

app.use(
    '/api/logs',
    logRoutes
);


app.use(
    '/api/blocks',
    blockRoutes
);


// =========================




// =========================
// TEST ROUTE
// =========================

app.get('/', (req, res) => {

    res.send(
        '🔥 WAF Backend Running'
    );
});



// =========================
// PROXY → VICTIM
// =========================

app.use(

    '/',

    createProxyMiddleware({

        target:
            config.VICTIM_URL,

        changeOrigin: true,

        onProxyReq: (

            proxyReq,
            req

        ) => {

            if (req.body) {

                const bodyData =

                    JSON.stringify(
                        req.body
                    );

                proxyReq.setHeader(

                    'Content-Type',

                    'application/json'
                );

                proxyReq.setHeader(

                    'Content-Length',

                    Buffer.byteLength(
                        bodyData
                    )
                );

                proxyReq.write(
                    bodyData
                );
            }
        }
    })
);



// =========================
// START SERVER
// =========================

server.listen(

    config.PORT,

    '0.0.0.0',

    () => {

        console.log(

            `🔥 WAF running at http://localhost:${config.PORT}`
        );
    }
);