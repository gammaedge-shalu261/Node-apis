const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { getPlatformsForBu } = require("../data/platforms");
const { getCategoriesForBuPlatform } = require("../data/categories");

const router = express.Router();

router.get(
  "/fetch_category",
  requireBearerAuth,
  validateSession,
  (req, res) => {
    const { business_unit, platform } = req.query;

    if (!business_unit || !business_unit.trim()) {
      return res.status(400).json({ detail: "business_unit is required" });
    }

    if (!platform || !platform.trim()) {
      return res.status(400).json({ detail: "platform is required" });
    }

    const bu = business_unit.trim();
    const plat = platform.trim();

    const platforms = getPlatformsForBu(bu);
    if (platforms.length === 0) {
      return res.status(404).json({
        detail: `No platforms found for business_unit='${bu}'`,
      });
    }

    if (!platforms.includes(plat)) {
      return res.status(404).json({
        detail: `Platform '${plat}' not found for business_unit='${bu}'`,
      });
    }

    const categories = getCategoriesForBuPlatform(bu, plat);
    if (categories.length === 0) {
      return res.status(404).json({
        detail: `No categories found for business_unit='${bu}', platform='${plat}'`,
      });
    }

    res.json({
      status: "success",
      session_id: req.session.session_id,
      user_id: req.session.user_id,
      user_name: req.session.user_name,
      categories,
    });
  }
);

module.exports = router;
