export const userDTO = (user) => {
  if (!user) return null;

  const userData =
    typeof user.toObject === "function"
      ? user.toObject()
      : user;

  return {
    id: userData._id?.toString() ?? userData.id,
    first_name: userData.first_name,
    last_name: userData.last_name,
    email: userData.email,
    role: userData.role
  };
};