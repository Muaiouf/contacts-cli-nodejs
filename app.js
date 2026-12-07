const data100 = require("./data100")
const yargs = require("yargs")

yargs.command({
    command: "add",
    describe: "to add person",
    builder: {
        id: {
            describe: "id of the person",
            demandOption: true,
            type: "number"
        },
        fname: {
            describe: "first name of the person",
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        data100.addPerson(x.id, x.fname, x.lname, x.age, x.city)
    }
})

yargs.command({
    command: "readAll",
    describe: "to read all data",
    handler: () => {
        data100.readallData()
    }
})

yargs.command({
    command: "read",
    describe: "to read the data",
    builder: {
        id: {
            describe: "the id of the person",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        data100.readData(x.id, x.fname, x.lname, x.age, x.city)
    }
})

yargs.command({
    command: "deleteAll",
    describe: "to delete the all data",
    handler: () => {
        data100.deleteAllData()
    }
})

yargs.command({
    command: "delete",
    describe: "to delete the data",
    builder: {
        id: {
            describe: "the id of the person",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        data100.deleteData(x.id)
    }
})

yargs.command({
    command: "list",
    describe: "to list all data",
    handler: () => {
        data100.listData()
    }
})

yargs.parse()