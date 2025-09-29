
const { withNativeFederation } = require('@softarc/native-federation');

module.exports = withNativeFederation({
  name: 'react-remote',
exposes: {
    './mount': './src/mount.jsx',  
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});
