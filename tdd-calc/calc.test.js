const index = require('./index.js')
test("retorne o valor 10", () =>{
    let resultado= index.soma(5,5);
    expect(resultado).toEqual(10);
})