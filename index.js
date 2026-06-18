//1.import json-server
const jsonServer = require("json-server")

//2.create server for running  db.json
const RBServer = jsonServer.create()

//3.set up route/path for the json-server
const router = jsonServer.router("db.json")

//4.create middleware for the jsoon-server
const middleware = jsonServer.defaults()

//setup port for server
const PORT = 3000

//tell server to use router and middleware
RBServer.use(middleware)
RBServer.use(router)


RBServer.listen(PORT,()=>{
    console.log(`Server started at Port :${PORT}`);
    
})