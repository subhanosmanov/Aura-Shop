const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({ message: "Çıxış edildi" });
  } catch (error) {
    return res.status(500).json({ message: "Çıxış zamanı xəta baş verdi" });
  }
};

module.exports = logout ;