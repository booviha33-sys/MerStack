
import dotenv from "dotenv";
dotenv.config();

import request from "supertest";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import app from "../server.js";
import User from "../models/User.js";

const testEmail = "booviha.test@example.com";
const testPassword = "Boovi@123";

// ------------------------------------
// DATABASE CONNECTION
// ------------------------------------

beforeAll(async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URI);
});

// ------------------------------------
// CLEANUP BEFORE EACH TEST
// ------------------------------------

beforeEach(async () => {
    await User.deleteOne({ email: testEmail });
});

// ------------------------------------
// DATABASE CLEANUP
// ------------------------------------

afterAll(async () => {
    await User.deleteOne({ email: testEmail });
    await mongoose.connection.close();
});

// ------------------------------------
// AUTHENTICATION API TESTS
// ------------------------------------

describe("Authentication API", () => {

    // TEST 1: Successful registration
    test("should register a new member successfully", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "BoovihaTest",
                email: testEmail,
                password: testPassword
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);

        expect(response.body.message).toBe(
            "Member registered successfully"
        );

        expect(response.body.user.username).toBe("BoovihaTest");
        expect(response.body.user.email).toBe(testEmail);
        expect(response.body.user.role).toBe("member");

        const user = await User.findOne({
            email: testEmail
        });

        expect(user).not.toBeNull();

        const passwordMatches = await bcrypt.compare(
            testPassword,
            user.password
        );

        expect(passwordMatches).toBe(true);
    });

    // TEST 2: Reject duplicate email
    test("should reject duplicate email", async () => {

        const firstResponse = await request(app)
            .post("/api/auth/register")
            .send({
                username: "BoovihaTest",
                email: testEmail,
                password: testPassword
            });

        expect(firstResponse.statusCode).toBe(201);

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "AnotherBoovi",
                email: testEmail,
                password: testPassword
            });

        expect(response.statusCode).toBe(409);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBeDefined();
    });

    // TEST 3: Reject registration without password
    test("should reject registration without password", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "BoovihaTest",
                email: testEmail
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // TEST 4: Reject incorrect password
    test("should reject login with incorrect password", async () => {

        // First register a member
        const registerResponse = await request(app)
            .post("/api/auth/register")
            .send({
                username: "BoovihaTest",
                email: testEmail,
                password: testPassword
            });

        expect(registerResponse.statusCode).toBe(201);

        // Attempt login with incorrect password
        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: testEmail,
                password: "WrongPassword123"
            });

        expect(loginResponse.statusCode).toBe(401);
        expect(loginResponse.body.success).toBe(false);
        expect(loginResponse.body.token).toBeUndefined();
    });

});
