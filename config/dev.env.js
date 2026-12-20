'use strict'
const prodEnv = require('./prod.env')

module.exports = {
  ...prodEnv,
  NODE_ENV: '"development"',
  APIPATH:'"https://vue-course-api.hexschool.io/"',
  CUSTOMPATH:'"morecoke"',
}
