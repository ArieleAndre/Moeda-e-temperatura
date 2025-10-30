import {Router, Request, Response} from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
    const celsius = parseFloat(req.query.celsius as string);


    if(isNaN(celsius)){
        return res.status(400).json({ erro: "Valor inválido. Use /temperatura?celsius=25" });
    }

    const fahrenheit = celsius * 9 / 5 + 32;

     res.json({
    celsius: celsius.toFixed(2),
    fahrenheit: fahrenheit.toFixed(2),
  });

});

export default router;