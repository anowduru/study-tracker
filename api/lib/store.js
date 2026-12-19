const { TableClient, odata } = require("@azure/data-tables");

function toRecord(entity) {
  return { key: entity.rowKey, value: JSON.parse(entity.data), etag: entity.etag };
}

function makeStore(env) {
  const client = TableClient.fromConnectionString(
    env.STORAGE_CONNECTION_STRING,
    env.TABLE_NAME || "StudyTracker"
  );
  async function getAuth(rowKey) {
    try {
      return await client.getEntity("auth", rowKey);
    } catch (error) {
      if (error.statusCode === 404 && error.code !== "TableNotFound") return null;
      throw error;
    }
  }
  return {
    async reserveLogin(now) {
      const windowMs = 15 * 60 * 1000;
      for (let attempt = 0; attempt < 6; attempt++) {
        const current = await getAuth("loginWindow");
        const active = current && now - current.startedAt < windowMs;
        if (active && current.attempts >= 5) return Math.max(1, Math.ceil((current.startedAt + windowMs - now) / 1000));
        const entity = {
          partitionKey: "auth", rowKey: "loginWindow",
          startedAt: active ? current.startedAt : now,
          attempts: active ? current.attempts + 1 : 1
        };
        try {
          if (current) await client.updateEntity(entity, "Replace", { etag: current.etag });
          else await client.createEntity(entity);
          return 0;
        } catch (error) {
          if (![409, 412].includes(error.statusCode)) throw error;
        }
      }
      return 60;
    },
    getSession: tokenHash => getAuth(`session${tokenHash}`),
    async createSession(tokenHash, version, expiresAt) {
      await client.createEntity({ partitionKey: "auth", rowKey: `session${tokenHash}`, version, expiresAt });
    },
    async deleteSession(tokenHash) {
      try {
        await client.deleteEntity("auth", `session${tokenHash}`);
      } catch (error) {
        if (error.statusCode !== 404 || error.code === "TableNotFound") throw error;
      }
    },
    async cleanExpiredSessions(now) {
      const filter = odata`PartitionKey eq ${"auth"}`;
      for await (const entity of client.listEntities({ queryOptions: { filter } })) {
        // Compare millisecond timestamps locally; unsuffixed OData integers are Int32.
        if (!entity.rowKey.startsWith("session") || typeof entity.expiresAt !== "number" ||
            entity.expiresAt > now) continue;
        try {
          await client.deleteEntity("auth", entity.rowKey, { etag: entity.etag });
        } catch (error) {
          if (![404, 412].includes(error.statusCode)) throw error;
        }
      }
    },
    async list(partitionKey) {
      const records = [];
      for await (const entity of client.listEntities({
        queryOptions: { filter: odata`PartitionKey eq ${partitionKey}` }
      })) {
        records.push(toRecord(entity));
      }
      return records;
    },
    async save(partitionKey, rowKey, value, etag) {
      const entity = { partitionKey, rowKey, data: JSON.stringify(value) };
      if (etag === null) {
        await client.createEntity(entity);
      } else {
        await client.updateEntity(entity, "Replace", { etag });
      }
      return toRecord(await client.getEntity(partitionKey, rowKey));
    }
  };
}

module.exports = { makeStore };
