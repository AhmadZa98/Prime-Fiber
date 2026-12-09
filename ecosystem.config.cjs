/**
 * PM2: تشغيل الموقع على البورت 3043
 * استعمال:
 *   1. npm run build
 *   2. pm2 start ecosystem.config.cjs
 * أو:  pm2 start ecosystem.config.cjs --only prime-fiber
 */
module.exports = {
  apps: [
    {
      name: 'prime-fiber',
      script: 'npm',
      args: 'run start:prod',
      cwd: __dirname,
      interpreter: 'none',
      env: { NODE_ENV: 'production' },
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
    },
  ],
};
