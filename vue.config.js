const production = process.env.NODE_ENV === 'production'
const environment = production ? require('./config/prod.env') : require('./config/dev.env')

module.exports = {
  publicPath: production ? '/vue-mobile-shop/' : '/',
  assetsDir: 'static',
  runtimeCompiler: true,
  devServer: {
    host: 'localhost'
  },
  chainWebpack: config => {
    config.plugin('define').tap(([definitions]) => {
      definitions['process.env'].APIPATH = environment.APIPATH
      definitions['process.env'].CUSTOMPATH = environment.CUSTOMPATH
      return [definitions]
    })
  }
}
