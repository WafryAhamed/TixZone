const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  try {
    const mongod = await MongoMemoryServer.create({
      instance: {
        port: 27017, // Standard mongo port
      }
    });
    console.log(`In-memory MongoDB successfully started on ${mongod.getUri()}`);
    console.log('Keep this process running to maintain the database.');
  } catch (err) {
    console.error('Failed to start memory server:', err);
  }
})();
