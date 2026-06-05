const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { createSession } = require("../services/sessionService");
const { BUSINESS_UNITS } = require("../data/businessUnits");
const config = require("../config");

const router = express.Router();

router.get("/fetch_bu", requireBearerAuth, (req, res) => {
  const session = createSession(config.mockUser.id, config.mockUser.name);

  res.json({
    status: "success",
    session_id: session.session_id,
    user_id: session.user_id,
    user_name: session.user_name,
    business_units: BUSINESS_UNITS,
  });
});

module.exports = router;
