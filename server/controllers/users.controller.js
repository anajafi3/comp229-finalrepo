import Users from "../models/users.model.js";

const getUsers = async (req, res) => {
    try {
        const users = await Users.find();
        res.status(200).json(users);
    } catch (err) {
        res.status(400).json({
            error: "user not found"
        });
    }
};
const getUserById = async (req, res) => {
    try {
        const user = await Users.findById(req.params.id);

        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({
            error: "user not found"
        });
    }
};


const createUser = async (req, res) => {
    try {
        const user = await Users.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({
            error: "Failed to create user"
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await Users.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(user);
    } catch (err) {
        res.status(400).json({
            error: "Failed to update user"
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        await Users.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "Failed to delete user"
        });
    }
};

const deleteAllUsers = async (req, res) => {
    try {
        await Users.deleteMany({});

        res.status(200).json({
            message: "All users deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "Failed to delete all users"
        });
    }
};


export default {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    deleteAllUsers

};
   