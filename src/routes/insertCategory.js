const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateBuPlatform } = require("../utils/validateHierarchy");
const { categoryExists, addCategory } = require("../data/categories");

const router = express.Router();

router.post("/insert_category", requireBearerAuth, validateSession, (req, res) => {
  const buPlatform = validateBuPlatform(req, res);
  if (!buPlatform) return;

  const { category } = req.query;

  if (!category || !category.trim()) {
    return res.status(400).json({ detail: "category is required" });
  }

  const cat = category.trim();
  const { bu, plat } = buPlatform;

  if (categoryExists(bu, plat, cat)) {
    return res.status(409).json({
      detail: `Category '${cat}' already exists for business_unit='${bu}', platform='${plat}'`,
    });
  }

  addCategory(bu, plat, cat);

  res.json({
    status: "success",
    session_id: req.session.session_id,
    user_id: req.session.user_id,
    user_name: req.session.user_name,
    business_unit: bu,
    platform: plat,
    category: cat,
    message: "Category inserted successfully.",
  });
});

module.exports = router;
