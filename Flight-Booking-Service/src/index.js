const express = require("express");








const { serverConfig, logger , queue } = require("./config");
const apiRoutes = require("./routes");
const CRON = require('./utils/common/cron-jobs');

const axios = require("axios");
const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Flight Booking Service");
});


app.get("/callingFakeStore", async (req, res) => {
  const response = await axios.get("https://fakestoreapi.com/products/1")
  console.log("response from flight service", response.data);
  return res.json({message:response.data})
})

// app.use("/bookingService/api", apiRoutes);
// console.log(process.env);
app.listen(serverConfig.PORT, async() => {
  console.log(`Server is running on port ${serverConfig.PORT}`);
  CRON();
  await queue.connectQueue();
  console.log("connected to queue "); 
});
