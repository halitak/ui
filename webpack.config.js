const path = require('node:path');
const HtmlBundlerPlugin = require('html-bundler-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
// const formatter = require('js-beautify').html;
// const prettyOptions = require('./pretty-options.js');

module.exports = (env) => {
  const isProduction = env.mode === 'production';

  return {
    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? false : 'source-map',
    stats: 'minimal',

    output: {
      clean: true,
      path: path.resolve(__dirname, 'dist'),
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },

    plugins: [
      new HtmlBundlerPlugin({
        entry: './src/pages',
        data: require('./data.js'),
        js: {
          filename: 'js/[name].[contenthash:8].js',
        },
        css: {
          filename: 'css/[name].[contenthash:8].css',
        },
        preprocessor: 'pug',
        // postprocess: (content) => formatter(content, prettyOptions),
      }),
    ],

    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env'],
            },
          },
        },
        {
          test: /\.css$/i,
          use: [
            {
              loader: 'css-loader',
              options: { import: false },
            },
            'postcss-loader',
          ],
        },
        {
          test: /\.(png|jpe?g|gif|svg|ico)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'img/[name].[contenthash:8][ext]',
          },
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name].[contenthash:8][ext]',
          },
        },
        {
          test: /\.json$/,
          type: 'asset/resource',
          generator: {
            filename: 'json/[name].[contenthash:8][ext]',
          },
        },
      ],
    },

    devServer: {
      hot: true,
      static: path.resolve(__dirname, 'dist'),
      watchFiles: {
        paths: ['src/**/*'],
        options: {
          usePolling: true,
        },
      },
    },

    optimization: {
      minimizer: [
        new CssMinimizerPlugin({
          minimizerOptions: {
            preset: ['default', { discardComments: { removeAll: true } }],
          },
        }),
        new TerserPlugin({
          terserOptions: {
            compress: {
              // drop_console: true,
            },
            mangle: true,
            output: {
              comments: false,
            },
          },
          extractComments: false,
        }),
      ],
    },
  };
};
