import express from "express";
import journalistRoutes from "./routes/journalistRoutes.js";
import articalRoutes from "./routes/articalRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";


const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/articals", articalRoutes);

app.use("/journalists", journalistRoutes);

app.use("/categories", categoryRoutes);


// app.get('/', (req, res) => {
//     res.json(articles)
// });



app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
