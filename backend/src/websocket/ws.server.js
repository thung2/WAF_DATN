// const WebSocket = require('ws');

// let wss;

// function init(server) {

//     wss = new WebSocket.Server({ server });

//     wss.on('connection', () => {

//         console.log("WS connected");
//     });
// }

// function sendLog(data) {

//     if (!wss) return;

//     wss.clients.forEach(client => {

//         if (client.readyState === WebSocket.OPEN) {

//             client.send(JSON.stringify(data));
//         }
//     });
// }

// module.exports = {
//     init,
//     sendLog
// };

const WebSocket = require('ws');

let wss;

function init(server){

    wss = new WebSocket.Server({
        server
    });

    wss.on('connection', ()=>{

        console.log("✅ WS CLIENT CONNECTED");
    });
}

function sendLog(data){

    if(!wss) return;

    wss.clients.forEach(client=>{

        if(client.readyState === WebSocket.OPEN){

            client.send(
                JSON.stringify(data)
            );
        }
    });
}

module.exports = {
    init,
    sendLog
};