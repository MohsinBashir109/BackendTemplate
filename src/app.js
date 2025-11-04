import express from "express";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(
//     cors({
//       origin: [
//         'localhost',
//         'http://localhost:5173',
//         'https://dev.startsmartplus.com',
//       ],
//       credentials: true,
//     })
//   );

export default app;
