import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });


//connection event
wss.on('connection', (socket,request)=> {
    
    //getting the Ip Address
    const ip = request.socket.remoteAddress;
    //turning on the socket
    socket.on('message', (rawData)=> {
        const message= rawData.toString()
        console.log({rawData});

        wss.clients.forEach((client)=> {
            if(client.readyState === WebSocket.OPEN) client.send(`Server Broadcast: ${message}`)
        })
    });

    socket.on('error',(err)=> {
        console.error(`Error: ${err.message}: ${ip}`);
    })

    socket.on('close', ()=> {
        console.log('Client disconnected');
    })



});

console.log("Websocket Server is live on ws:localhost:8080");