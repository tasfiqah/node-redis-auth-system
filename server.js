require("dotenv").config();

const app = require("./app");

const {
  connectRedis
} = require("./config/redis");

const PORT = process.env.PORT || 5000;


const startServer = async () => {
  try {

    await connectRedis();

    app.listen(PORT, () => {

      console.log(`Server Running: http://localhost:${PORT}`);
      console.log(
        `Swagger UI: http://localhost:${PORT}/api-docs`
      );
   
    });

  } catch (error) {

    console.error(
      "Server Startup Error:",
      error
    );

    process.exit(1);
  }
};


startServer();