const { makeHandler } = require("../lib/handler");
const { makeStore } = require("../lib/store");

let store;
const handler = makeHandler({
  env: process.env,
  getStore() {
    store ??= makeStore(process.env);
    return store;
  }
});

module.exports = async function (context, req) {
  context.res = await handler(req, context);
};
