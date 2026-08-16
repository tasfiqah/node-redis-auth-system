exports.dashboardAPI = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to your dashboard."
  });
};