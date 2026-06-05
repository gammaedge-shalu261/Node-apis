const PLATFORMS_BY_BU = {
  Finance: ["SAP"],
  bu_1: ["platform_test1"],
  bu_test1: ["platform_test1"],
  bu_test2: ["patform_test3", "platform_test2"],
};

function getPlatformsForBu(businessUnit) {
  return PLATFORMS_BY_BU[businessUnit] || [];
}

module.exports = { getPlatformsForBu };
