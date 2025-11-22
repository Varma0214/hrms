// src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log, sequelize } = require('../models');

// Helper to generate JWT
const generateToken = (userId, orgId) => {
  return jwt.sign({ userId, orgId }, process.env.JWT_SECRET, { expiresIn: '8h' });
};

// Helper for Logging
const createLog = (orgId, userId, action, meta) => {
  return Log.create({ organisation_id: orgId, user_id: userId, action, meta });
};

// POST /api/auth/register
exports.registerOrganisation = async (req, res) => {
  const { orgName, adminName, email, password } = req.body;
  if (!orgName || !adminName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields.' });
  }

  const transaction = await sequelize.transaction();
  try {
    // 1. Create Organisation
    const organisation = await Organisation.create({ name: orgName }, { transaction });

    // 2. Hash Password
    const password_hash = await bcrypt.hash(password, 10);

    // 3. Create Admin User
    const user = await User.create({
      organisation_id: organisation.id,
      email,
      password_hash,
      name: adminName
    }, { transaction });

    // 4. Generate Token
    const token = generateToken(user.id, organisation.id);

    // 5. Log Action
    await createLog(organisation.id, user.id, 'org_created', { 
      orgId: organisation.id, 
      orgName: organisation.name 
    });

    await transaction.commit();

    res.status(201).json({ message: 'Organisation created successfully.', token, user: { id: user.id, name: user.name, email: user.email } });

  } catch (error) {
    await transaction.rollback();
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Error during organisation registration.' });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ where: { email } });

  if (!user || !user.validPassword(password)) {
    // Log failed attempt (optional, for security)
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  // Generate Token
  const token = generateToken(user.id, user.organisation_id);

  // Log Successful Login
  await createLog(user.organisation_id, user.id, 'user_login', {});

  res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email } });
};