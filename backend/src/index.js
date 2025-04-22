const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const migration = require("./migration/migration");
const routes = require("./router/routes");

const app = express();
const port = 3000;

migration();

app.use(cors());
app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api", routes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});