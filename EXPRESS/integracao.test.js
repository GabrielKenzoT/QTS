const request = require("supertest");
const app = require("./index");

describe("Teste de Integração", () =>{
    it("Deve retornar uma lista de pedidos com status 200", async () =>{
        const response = await request(app).get("/pedidos");
        expect(response.status).toBe(200);
    });
});

