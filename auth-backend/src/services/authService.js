class AuthService {
    constructor(UserModel, jwtUtils) {
        this.UserModel = UserModel;
        this.jwtUtils = jwtUtils;
    }

    async register(userData) {
        const { email, password } = userData;

        const existingUser = await this.UserModel.findOne({ email });
        if (existingUser) {
            throw new Error('User already exists');
        }

        const newUser = new this.UserModel(userData);
        await newUser.save();

        return newUser;
    }

    async login(email, password) {
        const user = await this.UserModel.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            throw new Error('Invalid credentials');
        }

        const token = this.jwtUtils.sign({ id: user._id });
        return { user, token };
    }

    async validateToken(token) {
        return this.jwtUtils.verify(token);
    }
}

export default AuthService;