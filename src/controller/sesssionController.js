export const postLogin = (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);
};
