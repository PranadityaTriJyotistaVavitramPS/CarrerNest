require("dotenv").config();
const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser());

const corsOption = {
  origin: '*',
  methods: ["GET","POST","PUT","DELETE"]
}

app.use(cors(corsOption));

const userRoutes = require('./routes/userRoutes');
const employerRoutes = require('./routes/employerRoutes');
const jobRoutes = require('./routes/jobRoutes');
const eventRoutes = require('./routes/eventRoutes');

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/employer', employerRoutes);
app.use('/api/v1/jobs',jobRoutes);
app.use('/api/v1/events',eventRoutes);

app.use((req,res,next) => {
  res.status(404).json({ error: "API Route Not Found"})
})

const PORT = process.env.PORT || 5050;
app.listen(PORT, () =>{
    console.log(`Server is Running on port ${PORT}`)
})