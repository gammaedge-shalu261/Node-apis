const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateHierarchy } = require("../utils/validateHierarchy");
const { getConfiguration, saveConfiguration } = require("../data/configurations");

const router = express.Router();

function applyUserQuery(currentYaml, userQuery) {
  const normalized = userQuery.toUpperCase();

  if (
    normalized.includes("NO CHANGES") ||
    normalized.includes("SAVE THE CONFIG AS IS")
  ) {
    return currentYaml;
  }

  return `${currentYaml}\n# updated_via_chat: ${userQuery.trim()}\n`;
}

router.post(
  "/edit_configuration_chat",
  requireBearerAuth,
  validateSession,
  (req, res) => {
    const hierarchy = validateHierarchy(req, res);
    if (!hierarchy) return;

    const { user_query } = req.query;

    if (!user_query || !user_query.trim()) {
      return res.status(400).json({ detail: "user_query is required" });
    }

    const { bu, plat, cat } = hierarchy;
    const currentYaml = getConfiguration(bu, plat, cat);

    if (!currentYaml) {
      return res.status(404).json({
        detail: `No configuration found for business_unit='${bu}', platform='${plat}', category='${cat}', session_id='${req.session.session_id}'. Run detect_transformation first or provide current_yaml.`,
      });
    }

    const updatedYaml = applyUserQuery(currentYaml, user_query);
    saveConfiguration(bu, plat, cat, updatedYaml);

    res.json({
      status: "success",
      session_id: req.session.session_id,
      user_id: req.session.user_id,
      user_name: req.session.user_name,
      business_unit: bu,
      platform: plat,
      category: cat,
      current_yaml: updatedYaml,
      message: "Configuration saved successfully.",
    });
  }
);

module.exports = router;
