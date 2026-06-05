const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { getPlatformsForBu } = require("../data/platforms");

const router = express.Router();

router.get(
  "/fetch_platform",
  requireBearerAuth,
  validateSession,
  (req, res) => {
    const { business_unit } = req.query;

    if (!business_unit || !business_unit.trim()) {
      return res.status(400).json({ detail: "business_unit is required" });
    }

    const platforms = getPlatformsForBu(business_unit.trim());
    if (platforms.length === 0) {
      return res.status(404).json({
        detail: `No platforms found for business_unit='${business_unit.trim()}'`,
      });
    }

    res.json({
      status: "success",
      session_id: req.session.session_id,
      user_id: req.session.user_id,
      user_name: req.session.user_name,
      business_unit: business_unit.trim(),
      platforms,
    });
  }
);

module.exports = router;
