const { execSync } = require('child_process');

console.log('🧪 Testing client build...');
try {
  execSync('cd client && npm run build', { stdio: 'inherit' });
  console.log('✅ Client build successful!');
} catch (error) {
  console.error('❌ Client build failed');
  process.exit(1);
}

console.log('🧪 Testing server...');
try {
  execSync('cd server && npm install', { stdio: 'inherit' });
  console.log('✅ Server dependencies installed!');
} catch (error) {
  console.error('❌ Server setup failed');
  process.exit(1);
}

console.log('🚀 Ready for deployment!');