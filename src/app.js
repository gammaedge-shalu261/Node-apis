const express = require("express");
const cors = require("cors");
const healthRoutes = require("./routes/health");
const fetchBuRoutes = require("./routes/fetchBu");
const fetchPlatformRoutes = require("./routes/fetchPlatform");
const fetchCategoryRoutes = require("./routes/fetchCategory");
const getConfigurationRoutes = require("./routes/getConfiguration");
const editConfigurationChatRoutes = require("./routes/editConfigurationChat");
const uploadFileRoutes = require("./routes/uploadFile");
const confirmUploadRoutes = require("./routes/confirmUpload");
const executeTransformationRoutes = require("./routes/executeTransformation");
const insertCategoryRoutes = require("./routes/insertCategory");
const deleteCategoryRoutes = require("./routes/deleteCategory");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use(healthRoutes);
app.use(fetchBuRoutes);
app.use(fetchPlatformRoutes);
app.use(fetchCategoryRoutes);
app.use(getConfigurationRoutes);
app.use(editConfigurationChatRoutes);
app.use(uploadFileRoutes);
app.use(confirmUploadRoutes);
app.use(executeTransformationRoutes);
app.use(insertCategoryRoutes);
app.use(deleteCategoryRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
