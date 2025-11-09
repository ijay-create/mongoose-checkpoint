// server.js

require('dotenv').config();
const mongoose = require('mongoose');

// Import controller functions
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

// ✅ Connect to MongoDB (modern syntax)
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully');

    // 🧪 Uncomment ONE function at a time for testing

    await createAndSavePerson(console.log);
    // await createManyPeople(console.log);
    // await findPeopleByName("Mary", console.log);
    // await findOneByFood("burritos", console.log);
    // await findPersonById("YOUR_ID_HERE", console.log);
    // await findEditThenSave("YOUR_ID_HERE", console.log);
    // await findAndUpdate("Alice", console.log);
    // await removeById("YOUR_ID_HERE", console.log);
    // await removeManyPeople(console.log);
    // await queryChain(console.log);

  } catch (err) {
    console.error('❌ Database connection failed:', err);
  }
})();
