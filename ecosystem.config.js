module.exports = {
  apps: [{
    name: 'connect-ssms',
    script: './bin/www.js',
    autorestart: true,
    instances: 2,
    exec_mode: "cluster"

  }]
};
