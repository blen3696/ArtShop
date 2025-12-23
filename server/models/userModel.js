const prisma = require("../config/prismaClient");

// Create user (register)
const createUser = async ({ fullName, email, password, role }) => {
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      password,
      role,
    },
  });

  return user.id;
};

// Get user by email (login)
const getUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

module.exports = {
  createUser,
  getUserByEmail,
};
