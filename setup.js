const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Sathyabama Placement Preparation Platform...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' });
  console.log(`✅ Node.js version: ${nodeVersion.trim()}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js v16 or higher.');
  process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install frontend dependencies');
  process.exit(1);
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
  execSync('npm install', { cwd: './server', stdio: 'inherit' });
  console.log('✅ Backend dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install backend dependencies');
  process.exit(1);
}

// Create .env file for backend
console.log('\n🔧 Creating environment configuration...');
const envContent = `PORT=5000
JWT_SECRET=sathyabama-placement-secret-key-2024
MONGODB_URI=mongodb://localhost:27017/sathyabama-prep
`;

const envPath = path.join(__dirname, 'server', '.env');
if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Environment file created');
} else {
  console.log('ℹ️  Environment file already exists');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start the backend server: cd server && npm run dev');
console.log('2. Start the frontend: npm start');
console.log('3. Open http://localhost:3000 in your browser');
console.log('\n🔗 Backend API will be available at http://localhost:5000');
console.log('\n💡 For more information, check the README.md file'); 