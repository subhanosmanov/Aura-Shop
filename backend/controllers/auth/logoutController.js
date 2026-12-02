const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            path: "/",
        });

        return res.status(200).json({ message: "Çıxış edildi" });
    } catch (error) {
        return res.status(500).json({ message: "Çıxış zamanı xəta baş verdi" });
    }
};

module.exports = logout;