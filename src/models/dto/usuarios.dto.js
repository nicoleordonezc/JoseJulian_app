import {body} from "express-validator";

export const usuarioDTO = [
    body('id').isInt().notEmpty().withMessage("ID inválido"),
    body('name').isString().notEmpty().withMessage("Nombre inválido"),
    body('email').isEmail().notEmpty().withMessage("Email inválido"),
    body('createdAt').isDate().notEmpty().withMessage("Fecha inválida")
]
