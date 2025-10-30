import {Router, Request, Response} from "express";

const router = Router();

router.get("/", (req: Request, res:Response) => {
    const valor = parseFloat(req.query.valor as string);

    if(isNaN(valor)){
         return res.status(400).json({ erro: "Valor inválido. Use /converter?valor=100" });
    }

    const taxaCambio = 0.18;
    const convertido = valor * taxaCambio;

    
  res.json({
    valorBRL: valor.toFixed(2),
    valorUSD: convertido.toFixed(2),
    taxaUsada: taxaCambio,
  });
})

export default router;