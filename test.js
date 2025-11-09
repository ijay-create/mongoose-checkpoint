// test.js

require('dotenv').config();
const mongoose = require('mongoose');
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
} = require('./controllers/personController');

(async () => {
  try {
    // ✅ 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // ✅ 2. Step-by-step tests
    console.log('\n--- Running Tests ---');

    // Create one person
    const created = await new Promise((res, rej) =>
      createAndSavePerson((err, data) => (err ? rej(err) : res(data)))
    );

    // Create multiple people
    const many = await new Promise((res, rej) =>
      createManyPeople((err, data) => (err ? rej(err) : res(data)))
    );

    // Find by name
    const foundByName = await new Promise((res, rej) =>
      findPeopleByName("Mary", (err, data) => (err ? rej(err) : res(data)))
    );

    // Find by food
    const foundByFood = await new Promise((res, rej) =>
      findOneByFood("burritos", (err, data) => (err ? rej(err) : res(data)))
    );

    // Find by ID
    const foundById = await new Promise((res, rej) =>
      findPersonById(created._id, (err, data) => (err ? rej(err) : res(data)))
    );

    // Edit then save
    const edited = await new Promise((res, rej) =>
      findEditThenSave(created._id, (err, data) => (err ? rej(err) : res(data)))
    );

    // Find and update
    const updated = await new Promise((res, rej) =>
      findAndUpdate("Alice", (err, data) => (err ? rej(err) : res(data)))
    );

    // Remove by ID
    const removed = await new Promise((res, rej) =>
      removeById(created._id, (err, data) => (err ? rej(err) : res(data)))
    );

    // Remove many
    const removedMany = await new Promise((res, rej) =>
      removeManyPeople((err, data) => (err ? rej(err) : res(data)))
    );

    // Query chain
    const queryResult = await new Promise((res, rej) =>
      queryChain((err, data) => (err ? rej(err) : res(data)))
    );

    console.log("\n✅ All tests completed successfully!");
    console.log({ created, many, foundByName, foundByFood, foundById, edited, updated, removed, removedMany, queryResult });

  } catch (err) {
    console.error("❌ Test failed:", err);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 MongoDB connection closed.");
  }
})();
