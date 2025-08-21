//imports
import dotenv from "dotenv";
import express from "express";
import connect from "./src/db/config.js";
import tareasRouter from "./src/routers/usuariosRouters.js"
import {limiter} from "./src/middlewares/limiter.js";
import version from "./src/utils/semver.js"
import swaggerUi from 'swagger-ui-express';
import fs from "fs";

//Config
dotenv.config();

const port = process.env.PORT || 3000;
const app = express();

const swaggerDocument = JSON.parse(fs.readFileSync("./src/swagger/swagger.json", "utf8"));


//Rutas
app.use(express.json());
app.get("version", version)
app.use("/CrudJJ", limiter, tareasRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

connect().then(()=>{
    app.listen(port, ()=>{
        console.log("http://localhost:" + port);
        
    })
})