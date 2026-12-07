import { test, expect } from "@playwright/test";

test.describe("REST API Testing", () => {
  test("TC01 - POST Create User", async ({ request }) => {
    const response = await request.post("/users", {
      data: {
        name: "User QA",
        username: "userqa",
        email: "userqa@example.com",
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.name).toBe("User QA");
    expect(body.username).toBe("userqa");
    expect(body.email).toBe("userqa@example.com");

    expect(body.id).toBeDefined();
  });

  test("TC02 - GET Retrieve User", async ({ request }) => {
    const response = await request.get("/users/1");

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.name).toBe("Leanne Graham");
    expect(body.username).toBe("Bret");
  });

  test("TC03 - PUT Update User", async ({ request }) => {
    const response = await request.put("/users/1", {
      data: {
        id: 1,
        name: "Updated QA User",
        username: "updatedqa",
        email: "updated@example.com",
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.name).toBe("Updated QA User");
    expect(body.username).toBe("updatedqa");
  });

  test("TC04 - DELETE User", async ({ request }) => {
    const response = await request.delete("/users/1");

    expect(response.status()).toBe(200);
  });
});
