import express from "express";
import dotenv from "dotenv";
import carrosRoutes from "./src/routes/carrosRoutes.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/carros", carrosRoutes);


app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);

});