const { getPlatformsForBu } = require("../data/platforms");
const { getCategoriesForBuPlatform } = require("../data/categories");

function validateHierarchy(req, res) {
  const { business_unit, platform, category } = req.query;

  if (!business_unit || !business_unit.trim()) {
    res.status(400).json({ detail: "business_unit is required" });
    return null;
  }

  if (!platform || !platform.trim()) {
    res.status(400).json({ detail: "platform is required" });
    return null;
  }

  if (!category || !category.trim()) {
    res.status(400).json({ detail: "category is required" });
    return null;
  }

  const bu = business_unit.trim();
  const plat = platform.trim();
  const cat = category.trim();

  const platforms = getPlatformsForBu(bu);
  if (platforms.length === 0) {
    res.status(404).json({
      detail: `No platforms found for business_unit='${bu}'`,
    });
    return null;
  }

  if (!platforms.includes(plat)) {
    res.status(404).json({
      detail: `Platform '${plat}' not found for business_unit='${bu}'`,
    });
    return null;
  }

  const categories = getCategoriesForBuPlatform(bu, plat);
  if (!categories.includes(cat)) {
    res.status(404).json({
      detail: `Category '${cat}' not found for business_unit='${bu}', platform='${plat}'`,
    });
    return null;
  }

  return { bu, plat, cat };
}

function validateBuPlatform(req, res) {
  const { business_unit, platform } = req.query;

  if (!business_unit || !business_unit.trim()) {
    res.status(400).json({ detail: "business_unit is required" });
    return null;
  }

  if (!platform || !platform.trim()) {
    res.status(400).json({ detail: "platform is required" });
    return null;
  }

  const bu = business_unit.trim();
  const plat = platform.trim();

  const platforms = getPlatformsForBu(bu);
  if (platforms.length === 0) {
    res.status(404).json({
      detail: `No platforms found for business_unit='${bu}'`,
    });
    return null;
  }

  if (!platforms.includes(plat)) {
    res.status(404).json({
      detail: `Platform '${plat}' not found for business_unit='${bu}'`,
    });
    return null;
  }

  return { bu, plat };
}

module.exports = { validateHierarchy, validateBuPlatform };
