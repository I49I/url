module.exports = (req, res) => {
  res.status(200).json([
    { id: 1, name: "Dog", power: 10 },
    { id: 2, name: "Cat", power: 7 },
    { id: 3, name: "Dragon", power: 99 }
  ]);
};
