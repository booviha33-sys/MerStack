
import dotenv from "dotenv";
dotenv.config();

import request from "supertest";
import mongoose from "mongoose";

import app from "../server.js";
import User from "../models/User.js";
import Task from "../models/Task.js";

const testEmail = `task.test.${Date.now()}@example.com`;
const testPassword = "TaskTest@123";

let token;
let userId;

// ------------------------------------
// DATABASE CONNECTION AND TEST USER
// ------------------------------------

beforeAll(async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 10000
    });

    // Register test user
    const registerResponse = await request(app)
        .post("/api/auth/register")
        .send({
            username: "TaskTestUser",
            email: testEmail,
            password: testPassword
        });

    if (registerResponse.statusCode !== 201) {
        throw new Error(
            `Registration failed: ${JSON.stringify(registerResponse.body)}`
        );
    }

    userId = registerResponse.body.user.id;

    // Login test user
    const loginResponse = await request(app)
        .post("/api/auth/login")
        .send({
            email: testEmail,
            password: testPassword
        });

    if (loginResponse.statusCode !== 200 || !loginResponse.body.token) {
        throw new Error(
            `Login failed: ${JSON.stringify(loginResponse.body)}`
        );
    }

    token = loginResponse.body.token;

}, 20000);

// Clear only this test user's tasks
beforeEach(async () => {
    if (userId) {
        await Task.deleteMany({
            createdBy: userId
        });
    }
});

// Clean up test data
afterAll(async () => {
    if (userId) {
        await Task.deleteMany({
            createdBy: userId
        });

        await User.deleteOne({
            _id: userId
        });
    }

    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
}, 15000);


// ------------------------------------
// TASK API TESTS
// ------------------------------------

describe("Task API", () => {

    // TEST 1: Create a task
    test("should create a task", async () => {

        const response = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn Express",
                description: "Practice REST APIs",
                status: "pending",
                priority: "high"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe("Learn Express");
        expect(response.body.description).toBe("Practice REST APIs");
        expect(response.body.status).toBe("pending");
        expect(response.body.priority).toBe("high");

    });


    // TEST 2: Get all tasks
    test("should get all tasks", async () => {

        await Task.create([
            {
                title: "Learn Node.js",
                description: "Backend development",
                createdBy: userId
            },
            {
                title: "Learn MongoDB",
                description: "Database practice",
                createdBy: userId
            }
        ]);

        const response = await request(app)
            .get("/api/tasks")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(2);

    });


    // TEST 3: Get task by ID
    test("should get a task by ID", async () => {

        const task = await Task.create({
            title: "Learn React",
            description: "Frontend development",
            createdBy: userId
        });

        const response = await request(app)
            .get(`/api/tasks/${task._id}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe("Learn React");

    });


    // TEST 4: Reject invalid task ID
    test("should reject invalid task ID", async () => {

        const response = await request(app)
            .get("/api/tasks/invalid-id")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid task ID");

    });


    // TEST 5: Reject task creation without title
    test("should reject task creation without title", async () => {

        const response = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                description: "Missing title"
            });

        expect(response.statusCode).toBe(400);

    });


    // TEST 6: Reject invalid status
    test("should reject invalid task status", async () => {

        const response = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn Testing",
                status: "started"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid status");

    });


    // TEST 7: Reject invalid priority
    test("should reject invalid task priority", async () => {

        const response = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn Testing",
                priority: "urgent"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid priority");

    });


    // TEST 8: Filter tasks by status
    test("should filter tasks by status", async () => {

        await Task.create([
            {
                title: "Pending Task",
                status: "pending",
                createdBy: userId
            },
            {
                title: "Completed Task",
                status: "completed",
                createdBy: userId
            }
        ]);

        const response = await request(app)
            .get("/api/tasks?status=pending")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(1);
        expect(response.body[0].status).toBe("pending");

    });


    // TEST 9: Update task
    test("should update a task", async () => {

        const task = await Task.create({
            title: "Learn JavaScript",
            status: "pending",
            createdBy: userId
        });

        const response = await request(app)
            .put(`/api/tasks/${task._id}`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn Advanced JavaScript",
                status: "in-progress"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.title).toBe("Learn Advanced JavaScript");
        expect(response.body.status).toBe("in-progress");

    });


    // TEST 10: Reject update without valid fields
    test("should reject update without valid fields", async () => {

        const task = await Task.create({
            title: "Learn Java",
            createdBy: userId
        });

        const response = await request(app)
            .put(`/api/tasks/${task._id}`)
            .set("Authorization", `Bearer ${token}`)
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("No valid fields provided");

    });


    // TEST 11: Delete task
    test("should delete a task", async () => {

        const task = await Task.create({
            title: "Learn Python",
            createdBy: userId
        });

        const response = await request(app)
            .delete(`/api/tasks/${task._id}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Task deleted successfully");

        const deletedTask = await Task.findById(task._id);

        expect(deletedTask).toBeNull();

    });


    // TEST 12: Return 404 for nonexistent task
    test("should return 404 for nonexistent task", async () => {

        const taskId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .get(`/api/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Task not found");

    });

});
