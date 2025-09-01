const { execSync } = require('child_process');
const path = require('path');

module.exports = {
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        setupIcon: './public/favicon.ico',
        certificateFile: process.env.WINDOWS_CERT_FILE,
        certificatePassword: process.env.WINDOWS_CERT_PASSWORD,
      },
    },
    {
      name: '@electron-forge/maker-deb',
      config: {
        options: {
          icon: './public/favicon.ico',
        },
      },
    },
    {
      name: '@electron-forge/maker-dmg',
      config: {
        icon: path.resolve(__dirname, 'public/app-logo.png') || path.resolve(__dirname, 'public/default-icon.png'),
        format: 'ULFO',
        additionalDMGOptions: {
          'code-sign': {
            signature: process.env.MACOS_CODE_SIGN_IDENTITY,
            'signing-identity': process.env.MACOS_CODE_SIGN_IDENTITY,
          },
        },
        setup: async () => {
          const logoPath = path.resolve(__dirname, 'public/app-logo.png');
          if (require('fs').existsSync(logoPath)) {
            execSync('sips -s format icns ' + logoPath + ' --out ./public/app-logo.icns', { stdio: 'inherit' });
            return { icon: './public/app-logo.icns' };
          }
          return { icon: path.resolve(__dirname, 'public/default-icon.png') };
        },
      },
    },
  ],
  packagerConfig: {
    icon: path.resolve(__dirname, 'public/favicon.ico') || path.resolve(__dirname, 'public/default-icon.ico'),
    executableName: 'UniversalReconciliationService',
    asar: true,
    extraResource: ['./logs.db'],
    afterCopy: [
      (buildPath, electronVersion, platform, arch) => {
        if (platform === 'darwin') {
          const fs = require('fs-extra');
          const icnsPath = path.resolve(buildPath, 'UniversalReconciliationService.app/Contents/Resources/app-logo.icns');
          if (!fs.existsSync(icnsPath)) {
            fs.copySync(path.resolve(__dirname, 'public/default-icon.icns'), icnsPath);
          }
        }
      },
    ],
  },
  hooks: {
    postPackage: () => {
      const fs = require('fs-extra');
      if (fs.existsSync('./public/app-logo.icns')) {
        fs.unlinkSync('./public/app-logo.icns');
      }
    },
  },
};