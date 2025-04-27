import { expect } from "chai";
import { TaskXPManager } from "../src/app.mjs"; 

describe("TaskXPManager", () => {
  it("should add XP and level up correctly", () => {
    const fakeUser = { xp: 90, level: 1 };
    const manager = new TaskXPManager(fakeUser);

    manager.adjustXP(20);

    expect(fakeUser.level).to.equal(2); 
    expect(fakeUser.xp).to.equal(10);
  });

  it("should not allow negative XP", () => {
    const fakeUser = { xp: 10, level: 1 };
    const manager = new TaskXPManager(fakeUser);

    manager.adjustXP(-20);

    expect(fakeUser.xp).to.equal(0); 
    expect(fakeUser.level).to.equal(1);
  });
});
