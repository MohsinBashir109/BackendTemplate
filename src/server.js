import app from "./app.js";
// import { DbConnected } from "./config/db.js";
const PORT = 8000; //getSecret("PORT") || 8000;
const initializeServer = async () => {
  try {
    const server = app.listen(PORT, async () => {
      //   await DbConnected();
      console.log(`🚀 Server running on port ${PORT}`);
    });
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`❌ Port ${PORT} is already in use`);
        process.exit(1);
      }
    });
    return server;
  } catch (error) {
    console.error("❌ Failed to initialize services:", error);
    process.exit(1);
  }
};

const startApplication = async () => {
  // validateAwsCredentials();
  // await initializeSecretsFirst().then(async()=>{
  //   console.log('✅ Secrets loaded successfully');
  await initializeServer();
};

startApplication().catch(console.error);
