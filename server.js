const express = require('express');
const dotenv = require('dotenv').config();
const contactRoutes = require('./routes/contactRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const errorHandler = require('./middleware/errorHandler.js');
const connectDB = require('./config/dbConnection.js');


connectDB();
const app = express();

app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/contacts', contactRoutes);
app.use("/api/users", userRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});