"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const client_1 = require("../generated/client");
// npm install prisma
// npm install @prisma/client
// npx prisma init
// npm prisma migrete dev --name init
// npx prisma migrate deploy
// npx prisma generate
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
app.use(express_1.default.json());
app.get('/users', async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});
app.post('/users', async (req, res) => {
    try {
        const { name, age, VIP } = req.body;
        const newUser = await prisma.user.create({
            data: { name, age, VIP },
        });
        res.status(201).json(newUser);
    }
    catch (err) {
        res.status(500).send('Error');
    }
});
app.listen(3000, () => {
    console.log('Server started on http://localhost:3000');
});
