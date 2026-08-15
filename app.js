
const express = require('express');
const cookieParser = require('cookie-parser');


const {
    swaggerUi,
    swaggerDocument
} = require("./config/swagger");

const authRoutes = require("./routes/auth.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const noteRoutes = require("./routes/note.routes");


const app = express();

  // Middleware

app.use(cookieParser());
app.use(express.json());

// welcome routes 

app.get("/" , (req,res) =>{
    res.status(200).json({
        
        success:true,
        message:"Welcome to User Session API"

    })
})


//Api routes

app.use("/api" , authRoutes);

app.use("/api" , dashboardRoutes);

app.use("/api" , noteRoutes);


// Swagger 

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);


module.exports = app;
