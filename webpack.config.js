const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'student-list',
  filename:"remoteEntry.js",
  exposes: {
    './Component': './src/app/student-list/student-list.ts',
  },

  shared: {
    ...require('@angular-architects/module-federation/webpack').shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
