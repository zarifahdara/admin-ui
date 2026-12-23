describe("User Authentication", () => {
  it("should allow user to log in with valid credentials", () => {
    cy.viewport(550,750);
    // 1. Buka domain utama, pastikan diarahkan ke /login
    cy.visit("http://localhost:5173/");
    cy.url().should("include", "/login");

    // 2. Cek & ketik input email
    cy.get("input#email")
      .should("be.visible")
      .and("have.attr", "placeholder", "hello@example.com")
      .type("111202415802@mhs.dinus.ac.id")
      .should("have.value", "111202415802@mhs.dinus.ac.id");

    // 3. Cek & ketik input password
    cy.get("input#password")
      .should("be.visible")
      .and("have.attr", "placeholder", "●●●●●●●●●●●●●●")
      .type("123456")
      .should("have.value", "123456");

    // 4. Klik tombol Login
    cy.contains("button", "Login").click();

    // 5. Pastikan berhasil masuk (elemen nav dan header terlihat)
    cy.get("nav").should("be.visible");
    cy.get("header").should("be.visible");

    // 6. Tunggu 5 detik sebelum skenario berikutnya
    cy.wait(5000);
  });

  it("should not allow user to log in with invalid credentials", () => {
    cy.viewport(550,750);
    // 1. Buka domain utama, pastikan diarahkan ke /login
    cy.visit("http://localhost:5173/");
    cy.url().should("include", "/login");

    // 2. Cek & ketik input email
    cy.get("input#email")
      .should("be.visible")
      .and("have.attr", "placeholder", "hello@example.com")
      .type("111202415802@mhs.dinus.ac.id")
      .should("have.value", "111202415802@mhs.dinus.ac.id");

    // 3. Cek & ketik input password yang salah
    cy.get("input#password")
      .should("be.visible")
      .and("have.attr", "placeholder", "●●●●●●●●●●●●●●")
      .type("123")
      .should("have.value", "123");

    // 4. Klik tombol Login
    cy.contains("button", "Login").click();

    // 5. Pastikan muncul pesan error "Wrong Password"
    cy.contains("div", "Wrong Password").should("be.visible");
  });
});