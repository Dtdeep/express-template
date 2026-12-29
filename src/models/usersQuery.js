import { prisma } from "../lib/prisma.js";

export const findUserById = (id) => {
  const user = prisma.user.findUnique({
    where: { id: id },
  });
  return user;
};

export const createUser = (email, phashword) => {
  const createdUser = prisma.user.create({
    data: {
      email,
      phashword,
    },
  });
  return createdUser;
};

export const findUserByEmail = (email) => {
  const user = prisma.user.findUnique({
    where: {
      email,
    },
  });

  return user;
};
