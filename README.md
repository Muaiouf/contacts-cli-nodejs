# Contacts CLI (Node.js)

A command-line app to manage contacts using Node.js, yargs, and JSON file storage.

## Features

- Add a person (ID, first name, last name, age, city)
- Read one person by ID
- Read all contacts
- Delete one person by ID
- Delete all contacts
- Duplicate ID protection

## Tech Stack

Node.js, yargs, fs module, JSON

## Installation

```bash
git clone https://github.com/Muaiouf/contacts-cli-nodejs.git
cd contacts-cli-nodejs
npm install
```

## Usage

```bash
node app.js add --id=1 --fname=Ahmed --lname=Essam --age=22 --city=Mansoura
node app.js readAll
node app.js read --id=1
node app.js delete --id=1
node app.js deleteAll
```

## What I Learned

- Working with the file system (fs)
- Handling command-line arguments with yargs
- Array methods: filter, find, forEach
- Error handling with try/catch
