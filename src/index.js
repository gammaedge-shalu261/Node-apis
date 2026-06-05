const app = require("./app");
const config = require("./config");

app.listen(config.port, config.host, () => {
  console.log(`DVTS API running at http://${config.host}:${config.port}`);
});
