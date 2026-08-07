"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const activity_model_1 = __importDefault(require("../models/activity.model"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const activities = await activity_model_1.default.find().limit(50).lean();
    res.json({ data: activities });
});
router.post('/', async (req, res) => {
    const { userId, type, durationMinutes, caloriesBurned } = req.body;
    const activity = await activity_model_1.default.create({ userId, type, durationMinutes, caloriesBurned });
    res.status(201).json({ data: activity });
});
exports.default = router;
