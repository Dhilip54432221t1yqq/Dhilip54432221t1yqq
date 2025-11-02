import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

console.log('🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', MONGODB_URI ? '✅ Found' : '❌ Missing');
console.log('');

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in server/.env');
  process.exit(1);
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ SUCCESS! Connected to MongoDB Atlas');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🌐 Host: ${mongoose.connection.host}`);
    console.log('');
    console.log('🎉 Connection is working! You can start the server.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('');
    console.error('❌ CONNECTION FAILED');
    console.error('Error:', error.message);
    console.error('');
    
    if (error.message.includes('authentication')) {
      console.error('💡 Fix: Check username and password in connection string');
      console.error('💡 Update password in MongoDB Atlas if changed');
    } else if (error.message.includes('ECONNREFUSED') || error.message.includes('timeout')) {
      console.error('💡 Fix: Configure Network Access in MongoDB Atlas');
      console.error('💡 Go to: Network Access → Add IP Address → Allow from Anywhere');
    } else if (error.message.includes('404') || error.message.includes('NOT_FOUND')) {
      console.error('💡 Fix: This usually means Network Access is not configured');
      console.error('💡 Go to MongoDB Atlas → Network Access');
      console.error('💡 Add your IP address or allow from anywhere');
      console.error('💡 Wait 1-2 minutes after adding IP');
    }
    
    console.error('');
    console.error('📝 Current connection string:');
    console.error(MONGODB_URI.replace(/\/\/[^:]+:[^@]+@/, '//***:***@'));
    
    process.exit(1);
  });

