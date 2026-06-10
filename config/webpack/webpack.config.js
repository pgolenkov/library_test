const { generateWebpackConfig } = require('shakapacker');

const webpackConfig = generateWebpackConfig();

// Явно указываем точки входа
webpackConfig.entry = {
  application: './app/javascript/packs/application.js'
};

// Настройка обработки JSX
webpackConfig.module.rules = [{
  test: /\.(js|jsx)$/,
  exclude: /node_modules/,
  use: {
    loader: 'babel-loader',
    options: {
      presets: [
        '@babel/preset-env',
        ['@babel/preset-react', { runtime: 'automatic' }]
      ]
    }
  }
}];

webpackConfig.resolve.extensions = ['.js', '.jsx'];

module.exports = webpackConfig;