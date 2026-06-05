const CONFIGURATIONS = {
  "Finance|SAP|Invoices": `version: 1
business_unit: Finance
platform: SAP
category: Invoices
transformations:
  - name: invoice_validation
    type: validate
`,
  "bu_test2|patform_test3|category_test3": `version: 1
business_unit: bu_test2
platform: patform_test3
category: category_test3
transformations:
  - name: data_cleaning
    type: transform
`,
  "bu_test1|platform_test1|category_test4": `version: 1
business_unit: bu_test1
platform: platform_test1
category: category_test4
transformations:
  - name: sample_transform
    type: transform
`,
};

function buildKey(businessUnit, platform, category) {
  return `${businessUnit}|${platform}|${category}`;
}

function getConfiguration(businessUnit, platform, category) {
  return CONFIGURATIONS[buildKey(businessUnit, platform, category)] || null;
}

function saveConfiguration(businessUnit, platform, category, yaml) {
  CONFIGURATIONS[buildKey(businessUnit, platform, category)] = yaml;
}

function deleteConfiguration(businessUnit, platform, category) {
  delete CONFIGURATIONS[buildKey(businessUnit, platform, category)];
}

module.exports = { getConfiguration, saveConfiguration, deleteConfiguration };
