module.exports = {
  apps: [
    {
      name: 'keep-alive-service',
      script: 'dist/app.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      // 生产环境变量（默认）
      env: {
        NODE_ENV: 'production',
        PORT: 3322,
        // 可以添加其他环境变量
        // DB_HOST: 'localhost',
        // DB_PORT: 3306,
        // DB_NAME: 'production_db',
        // LOG_LEVEL: 'error',
      },
      // 开发环境变量
      // 使用方式: pm2 start ecosystem.config.js --env development
      env_development: {
        NODE_ENV: 'development',
        PORT: 3322,
        // DB_HOST: 'localhost',
        // DB_NAME: 'dev_db',
        // LOG_LEVEL: 'debug',
      },
      // 测试环境变量
      // 使用方式: pm2 start ecosystem.config.js --env test
      env_test: {
        NODE_ENV: 'test',
        PORT: 3322,
        // DB_NAME: 'test_db',
      },
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
    },
  ],
}
