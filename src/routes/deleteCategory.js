const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateBuPlatform } = require("../utils/validateHierarchy");
const { categoryExists, deleteCategory } = require("../data/categories");
const { deleteConfiguration } = require("../data/configurations");

const router = express.Router();

router.delete("/delete_category", requireBearerAuth, validateSession, (req, res) => {
  const buPlatform = validateBuPlatform(req, res);
  if (!buPlatform) return;

  const { category } = req.query;

  if (!category || !category.trim()) {
    return res.status(400).json({ detail: "category is required" });
  }

  const cat = category.trim();
  const { bu, plat } = buPlatform;

  if (!categoryExists(bu, plat, cat)) {
    return res.status(404).json({
      detail: `Category '${cat}' not found for business_unit='${bu}', platform='${plat}'`,
    });
  }

  deleteCategory(bu, plat, cat);
  deleteConfiguration(bu, plat, cat);

  res.json({
    status: "success",
    session_id: req.session.session_id,
    user_id: req.session.user_id,
    user_name: req.session.user_name,
    business_unit: bu,
    platform: plat,
    category: cat,
    message: "Category deleted successfully.",
  });
});

module.exports = router;
