"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
require("./config/database");
const health_1 = __importDefault(require("./routes/health"));
const activity_1 = __importDefault(require("./routes/activity"));
const user_1 = __importDefault(require("./routes/user"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT || 8000);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/health', health_1.default);
app.use('/api/users', user_1.default);
app.use('/api/activities', activity_1.default);
app.listen(port, () => {
    console.log(`OctoFit Tracker API listening on port ${port}`);
});
