import express from 'express';
import converterRouter from "./routes/converter";
import temparaturaRouter from "./routes/temperutura";


const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("🌍 API de Conversão de Moeda está online!");
});


app.use("/converter", converterRouter);
app.use("/temperatura", temparaturaRouter);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});