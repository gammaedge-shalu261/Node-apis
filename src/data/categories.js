const CATEGORIES_BY_BU_PLATFORM = {
  "Finance|SAP": ["Invoices"],
  "bu_1|platform_test1": ["category_test1"],
  "bu_test1|platform_test1": ["category_test3", "category_test4", "category_test9"],
  "bu_test2|patform_test3": ["category_test3"],
  "bu_test2|platform_test2": ["category_test1", "category_test2"],
};

function buildKey(businessUnit, platform) {
  return `${businessUnit}|${platform}`;
}

function getCategoriesForBuPlatform(businessUnit, platform) {
  return CATEGORIES_BY_BU_PLATFORM[buildKey(businessUnit, platform)] || [];
}

function categoryExists(businessUnit, platform, category) {
  return getCategoriesForBuPlatform(businessUnit, platform).includes(category);
}

function addCategory(businessUnit, platform, category) {
  const key = buildKey(businessUnit, platform);
  if (!CATEGORIES_BY_BU_PLATFORM[key]) {
    CATEGORIES_BY_BU_PLATFORM[key] = [];
  }
  if (CATEGORIES_BY_BU_PLATFORM[key].includes(category)) {
    return false;
  }
  CATEGORIES_BY_BU_PLATFORM[key].push(category);
  return true;
}

function deleteCategory(businessUnit, platform, category) {
  const key = buildKey(businessUnit, platform);
  const list = CATEGORIES_BY_BU_PLATFORM[key];
  if (!list || !list.includes(category)) {
    return false;
  }
  CATEGORIES_BY_BU_PLATFORM[key] = list.filter((c) => c !== category);
  return true;
}

module.exports = {
  getCategoriesForBuPlatform,
  categoryExists,
  addCategory,
  deleteCategory,
};
