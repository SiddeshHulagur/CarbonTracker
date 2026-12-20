
const guestUser = {
  _id: 'guest',
  name: 'Guest',
  email: 'guest@local',
  goals: {},
  achievements: []
};

export const auth = async (req, res, next) => {
  req.user = guestUser;
  next();
};
