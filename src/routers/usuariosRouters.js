// imports
import { Router } from "express";
import { getDB } from "../db/config.js";
import Usuario from "../models/classes/Usuario.js"
import {usuarioDTO} from "../models/dto/usuarios.dto.js"
import {validatorDTO} from "../middlewares/validator.dto.js"

const router = Router();


router.get('/getusers/:id', async function(req, res){
    try {
        const idUser = parseInt(req.params.id)
        const found = await getDB().collection("usuarios").findOne({id:idUser}
        );
        if (!found) return res.status(204).json({ message: 'No se encontró el usuario' }) 
        res.status(200).json(found)
    } catch (error) {
        res.status(500).json({error: "Error interno del servidor"})
    }
})
  
router.post('/postusers', usuarioDTO, validatorDTO, async function(req, res){
    try {
        const { id, name, email } = req.body
        if(!id || !name || !email){
            res.status(400).json({error: "Datos inválidos"})
        };
        const nuevoUsuario = new Usuario(
            id,
            name,
            email,
            createdAt= new Date()
        )
            
        
        await getDB().collection("usuarios").insertOne(nuevoUsuario);
        res.status(200).json({ ok: true, user: { id, name, email }}) 
        
    } catch (error) {
        res.status(500).json({error: "Error interno del servidor"})
    }
})
  
  
router.put('/putusers/:id', usuarioDTO, validatorDTO, async function(req, res){
    try {
        const idUser = parseInt(req.params.id);
        const found = await getDB().collection("usuarios").findOne({id:idUser}
        );
        if (!found) return res.status(204).json({ message: 'No se encontró el usuario' });
        const {name, email}= req.body;
        await getDB().collection("usuarios").updateOne({id:idUser}, {$set:{name, email}})
        res.status(200).json({message: "Se actualizo correctamente"}) 
    } catch (error) {
        res.status(500).json({error: "Error interno del servidor"})
    }
})
  
  
router.delete('/deleteusers/:id', async function(req, res){
    try {
        const idUser = parseInt(req.params.id);
        const found = await getDB().collection("usuarios").findOne({id:idUser}
        );
        if (!found) return res.status(204).json({ message: 'No se encontró el usuario' });
        await getDB().collection("usuarios").deleteOne({id:idUser});
        res.status(204).json({ deleted: true })
    } catch (error) {
        res.status(500).json({error: "Error interno del servidor"})
    }
})
  

export default router;