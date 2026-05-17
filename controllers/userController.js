const db = require("../db/quries");

async function usersListGet(req, res) {
  const usernames = await db.getAllUsernames();
  console.log("Usernames: ", usernames);
  res.render("index", { usernames });
}

async function newUser(req, res) {
  res.render("new");
}

async function saveUser(req, res) {
  const { name } = req.body;
  await db.insertUsername(name);

  res.redirect("/");
}

async function search(req, res) {
  const { name } = req.query;

  const usernames = await db.getAllMatchedUsers(name);

  res.render("search", { usernames });
}

async function deleteAllUsers(req, res) {
  console.log("1. Controller hit");
  try {
    await db.deleteAll();
    console.log("3. DB call done");
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
}

module.exports = {
  usersListGet,
  newUser,
  saveUser,
  search,
  deleteAllUsers,
};
