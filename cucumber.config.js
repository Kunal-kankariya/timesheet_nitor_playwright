
const common = {
  requireModule: ['ts-node/register'],
  require: [
    'tests/hooks/**/*.js',
    'tests/step-definitions/**/*.ts'
],
 format: [
    'progress-bar',
    'html:reports/html/cucumber-report.html',
    'json:reports/json/cucumber-report.json',
    'allure-cucumberjs/reporter'
],
formatOptions: {
    snippetInterface: 'async-await',
    resultsDir: 'reports/allure-results'
},
  dryRun: false,
  parallel: 1,
  publishQuiet: true
};

module.exports = {
  default: {
    timeout: 60000,
    ...common,
    paths: ['tests/features/**/*.feature']
  },

  smoke: {
    ...common,
    paths: ['tests/features/**/*.feature'],
    tags: '@smoke'
  },

  regression: {
    ...common,
    paths: ['tests/features/**/*.feature'],
    tags: '@regression'
  },

  critical: {
    ...common,
    paths: ['tests/features/**/*.feature'],
    tags: '@critical'
  },

single: {
    ...common
}
};