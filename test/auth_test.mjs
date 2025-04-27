import { expect } from "chai";
import mongoose from "mongoose";
import { register } from "../src/auth.mjs";
import { User } from "../src/db.mjs";
import dotenv from "dotenv";
dotenv.config();

describe("auth.register", function () {
  before(async () => {
    await mongoose.connect(process.env.DSN);
    await User.deleteMany({ username: "unit_test_user" });
  });
  after(async () => {
    await mongoose.disconnect();
  });
  it("should create a new user", async () => {
    const user = await register("unit_test_user", "test@unit.com", "secret123");
    expect(user).to.have.property("username", "unit_test_user");
    expect(user).to.have.property("email", "test@unit.com");
    expect(user.password).to.not.equal("secret123");
  });

  it("should not allow duplicate username", async () => {
    try {
      await register("unit_test_user", "dupe@unit.com", "anotherpassword");
    } catch (err) {
      expect(err.message.toLowerCase()).to.include("username already exists");
    }
  });
});
