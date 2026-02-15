const mongoose = require('mongoose');
const readline = require('readline');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function createAdmin() {
  try {
  
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('\n🔧 Admin User Creation Tool\n');

    const name = await question('Enter admin name: ');
    const email = await question('Enter admin email: ');
    const password = await question('Enter admin password (min 6 chars, must contain a number): ');
    const phone = await question('Enter admin phone (optional): ');

    
    if (!name || !email || !password) {
      console.error('❌ Name, email, and password are required!');
      process.exit(1);
    }

    if (password.length < 6) {
      console.error('❌ Password must be at least 6 characters long!');
      process.exit(1);
    }

    if (!/\d/.test(password)) {
      console.error('❌ Password must contain at least one number!');
      process.exit(1);
    }

  
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.error('❌ User with this email already exists!');
      process.exit(1);
    }


    const admin = await User.create({
      name,
      email,
      password,
      phone: phone || undefined,
      role: 'admin'
    });

    console.log('\n✅ Admin user created successfully!');
    console.log('\n📋 Admin Details:');
    console.log(`   ID: ${admin._id}`);
    console.log(`   Name: ${admin.name}`);
    console.log(`   Email: ${admin.email}`);
    console.log(`   Role: ${admin.role}`);
    console.log(`   Phone: ${admin.phone || 'N/A'}`);
    console.log('\n🎉 You can now login with these credentials!\n');

  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
  } finally {
    rl.close();
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  }
}

createAdmin();
