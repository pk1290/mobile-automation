module.exports = {
  default: [
    '--require ./features/support/**/*.js',
    '--require ./features/step-definitions/**/*.js',
    '--format progress',
    './features'
  ].join(' ')
};