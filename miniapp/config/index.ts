import path from 'path';

const config = {
  projectName: 'medinote-miniapp',
  date: '2026-5-20',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: ['@tarojs/plugin-framework-react'],
  defineConstants: {
    WECHAT_APP_ID: '"wx4783a1faf16901bd"',
  },
  copy: {
    patterns: [
      { from: 'project.config.dist.json', to: 'dist/project.config.json' },
      { from: 'project.private.config.json', to: 'dist/project.private.config.json' },
    ],
    options: {},
  },
  framework: 'react',
  // prebundle 与 babel-plugin-import 同时处理 @taroify 会导致组件为 undefined、页面白屏
  compiler: {
    type: 'webpack5',
    prebundle: {
      enable: false,
    },
  },
  cache: { enable: false },
  mini: {
    postcss: {
      pxtransform: { enable: true, config: {} },
      cssModules: {
        enable: false,
        config: { namingPattern: 'module', generateScopedName: '[name]__[local]___[hash:base64:5]' },
      },
    },
    webpackChain(chain) {
      chain.plugin('miniCssExtractPlugin').tap((args) => {
        args[0] = { ...args[0], ignoreOrder: true };
        return args;
      });
    },
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: { enable: true, config: {} },
      cssModules: {
        enable: false,
        config: { namingPattern: 'module', generateScopedName: '[name]__[local]___[hash:base64:5]' },
      },
    },
    webpackChain(chain) {
      chain.plugin('miniCssExtractPlugin').tap((args) => {
        args[0] = { ...args[0], ignoreOrder: true };
        return args;
      });
    },
  },
  alias: {
    '@': path.resolve(__dirname, '..', 'src'),
  },
};

export default function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'));
  }
  return merge({}, config, require('./prod'));
}
