#!/usr/bin/env node
const { connectDB, mongoose, getNextId, Admin } = require('./db');
const bcrypt = require('bcryptjs');
const readline = require('node:readline');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--username' || args[i] === '-u') {
      options.username = args[++i];
    } else if (args[i] === '--password' || args[i] === '-p') {
      options.password = args[++i];
    }
  }
  return options;
}

function prompt(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(query, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  console.log('\n🔒 ==========================================');
  console.log('   MIRAI PORTFOLIO // SECURE ADMIN PROVISION');
  console.log('==========================================\n');

  const args = parseArgs();
  let username = args.username;
  let password = args.password;

  if (!username) {
    username = await prompt('Enter Administrator Username: ');
  }

  if (!username || username.length < 3) {
    console.error('❌ Error: Username must be at least 3 characters.');
    process.exit(1);
  }

  if (!password) {
    password = await prompt('Enter Administrator Password (min 8 chars): ');
  }

  if (!password || password.length < 8) {
    console.error('❌ Error: Password must be at least 8 characters long.');
    process.exit(1);
  }

  console.log('⏳ Hashing password with bcrypt (salt rounds = 12)...');
  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(password, salt);

  try {
    await connectDB();
    const existing = await Admin.findOne({ username }).lean();
    if (existing) {
      await Admin.updateOne(
        { id: existing.id },
        { $set: { password_hash: hash, updated_at: new Date() } }
      );
      console.log(`\n✅ Administrator "${username}" updated successfully!`);
    } else {
      const id = await getNextId('admins');
      await Admin.create({ id, username, password_hash: hash });
      console.log(`\n✅ Administrator account "${username}" provisioned successfully!`);
    }

    console.log(`\n📋 Login at: http://localhost:5174`);
    console.log(`   Username: ${username}`);
    console.log('   Password: [SECURELY STORED AS BCRYPT HASH]\n');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Database error:', err.message);
    process.exit(1);
  }
}

main();
