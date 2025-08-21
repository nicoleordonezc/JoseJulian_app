import rateLimit from "express-rate-limit";

export const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 10,
    message: "Has superado el límite de peticiones, intenta de nuevo en un minuto"
});