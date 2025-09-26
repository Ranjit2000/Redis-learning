const client = require('./client');

async function init() {
    await client.set("msg:1", "Hey from Nodejs");
    const result1 = await client.get("msg:1");
    console.log("Result ->", result1)
    const result = await client.get("user:1");
    console.log("Result -> ", result);
}

init();