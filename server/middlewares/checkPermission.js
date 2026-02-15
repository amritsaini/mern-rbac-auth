module.exports = (permission) => {
  return (req, res, next) => {
    const permissions = req.user.role.permissions.map(p => p.name);

    if (!permissions.includes(permission)) {
      return res.sendStatus(403); // Forbidden
    }

    next();
  };
};
