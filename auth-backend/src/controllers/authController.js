class AuthController {
    constructor(authService) {
        this.authService = authService;
    }

    async register(req, res) {
        try {
            const { username, password } = req.body;

            // Validate input
            if (!username || !password) {
                return res.status(400).json({ message: "Username and password are required." });
            }

            const user = await this.authService.register(username, password);
            return res.status(201).json({ message: "User registered successfully.", user });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async login(req, res) {
        try {
            const { username, password } = req.body;

            // Validate input
            if (!username || !password) {
                return res.status(400).json({ message: "Username and password are required." });
            }

            const token = await this.authService.login(username, password);
            return res.status(200).json({ message: "Login successful.", token });
        } catch (error) {
            return res.status(401).json({ message: error.message });
        }
    }
}

export default AuthController;