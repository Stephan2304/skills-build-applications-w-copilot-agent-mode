"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_model_1 = __importDefault(require("../models/user.model"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const users = await user_model_1.default.find().limit(50).lean();
    res.json({ data: users });
});
router.post('/', async (req, res) => {
    const { name, email, passwordHash, role } = req.body;
    const user = await user_model_1.default.create({ name, email, passwordHash, role });
    res.status(201).json({ data: user });
});
exports.default = router;
