const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateHierarchy } = require("../utils/validateHierarchy");
const { getConfiguration } = require("../data/configurations");

const router = express.Router();

router.get(
  "/get_configuration",
  requireBearerAuth,
  validateSession,
  (req, res) => {
    const hierarchy = validateHierarchy(req, res);
    if (!hierarchy) return;

    const { bu, plat, cat } = hierarchy;
    const currentYaml = getConfiguration(bu, plat, cat);

    if (!currentYaml) {
      return res.status(404).json({
        detail: `No configuration found for business_unit='${bu}', platform='${plat}', category='${cat}', session_id='${req.session.session_id}'. Run detect_transformation first or provide current_yaml.`,
      });
    }

    res.json({
      status: "success",
      session_id: req.session.session_id,
      user_id: req.session.user_id,
      user_name: req.session.user_name,
      business_unit: bu,
      platform: plat,
      category: cat,
      current_yaml: currentYaml,
    });
  }
);

module.exports = router;
