// controllers/personController.js

const Person = require('../models/person');

// 1️⃣ Create and Save One Person
const createAndSavePerson = async (done) => {
  try {
    const person = new Person({
      name: "Alice",
      age: 25,
      favoriteFoods: ["pizza", "pasta"]
    });

    const data = await person.save();
    console.log("✅ Person saved:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error saving person:", err);
    done(err);
  }
};

// 2️⃣ Create Many People
const createManyPeople = async (done) => {
  const arrayOfPeople = [
    { name: "Mary", age: 30, favoriteFoods: ["burritos", "salad"] },
    { name: "John", age: 20, favoriteFoods: ["hamburger", "fries"] },
    { name: "Jane", age: 28, favoriteFoods: ["burritos", "tacos"] }
  ];

  try {
    const people = await Person.create(arrayOfPeople);
    console.log("✅ Many people created:", people);
    done(null, people);
  } catch (err) {
    console.error("❌ Error creating people:", err);
    done(err);
  }
};

// 3️⃣ Find People by Name
const findPeopleByName = async (personName, done) => {
  try {
    const peopleFound = await Person.find({ name: personName });
    console.log("✅ Found people:", peopleFound);
    done(null, peopleFound);
  } catch (err) {
    console.error("❌ Error finding people:", err);
    done(err);
  }
};

// 4️⃣ Find One by Favorite Food
const findOneByFood = async (food, done) => {
  try {
    const personFound = await Person.findOne({ favoriteFoods: food });
    console.log("✅ Found one person:", personFound);
    done(null, personFound);
  } catch (err) {
    console.error("❌ Error finding by food:", err);
    done(err);
  }
};

// 5️⃣ Find Person by ID
const findPersonById = async (personId, done) => {
  try {
    const personFound = await Person.findById(personId);
    console.log("✅ Found by ID:", personFound);
    done(null, personFound);
  } catch (err) {
    console.error("❌ Error finding by ID:", err);
    done(err);
  }
};

// 6️⃣ Update Favorite Foods (Find → Edit → Save)
const findEditThenSave = async (personId, done) => {
  const foodToAdd = "hamburger";
  try {
    const person = await Person.findById(personId);
    if (!person) throw new Error("Person not found");

    person.favoriteFoods.push(foodToAdd);
    const updatedPerson = await person.save();

    console.log("✅ Updated person:", updatedPerson);
    done(null, updatedPerson);
  } catch (err) {
    console.error("❌ Error updating favoriteFoods:", err);
    done(err);
  }
};

// 7️⃣ Find and Update Age by Name
const findAndUpdate = async (personName, done) => {
  const ageToSet = 20;
  try {
    const updatedDoc = await Person.findOneAndUpdate(
      { name: personName },
      { age: ageToSet },
      { new: true }
    );
    console.log("✅ Updated document:", updatedDoc);
    done(null, updatedDoc);
  } catch (err) {
    console.error("❌ Error updating person:", err);
    done(err);
  }
};

// 8️⃣ Remove One by ID
const removeById = async (personId, done) => {
  try {
    const removedDoc = await Person.findByIdAndDelete(personId);
    console.log("🗑️ Removed person:", removedDoc);
    done(null, removedDoc);
  } catch (err) {
    console.error("❌ Error removing person:", err);
    done(err);
  }
};

// 9️⃣ Remove All People Named "Mary"
const removeManyPeople = async (done) => {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("🗑️ Removed people:", result);
    done(null, result);
  } catch (err) {
    console.error("❌ Error deleting people:", err);
    done(err);
  }
};

// 🔟 Chain Query Helpers (find → sort → limit → select)
const queryChain = async (done) => {
  const foodToSearch = "burritos";
  try {
    const data = await Person.find({ favoriteFoods: foodToSearch })
      .sort("name")
      .limit(2)
      .select("-age");
    console.log("✅ Query chain result:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error chaining query:", err);
    done(err);
  }
};

module.exports = {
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
};
