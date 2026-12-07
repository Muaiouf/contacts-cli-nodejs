const fs = require("fs")
const addPerson = (id, fname, lname, age, city) => {
    const allData = loadInfo()
    // DUBLICATE
    const dublicated = allData.filter((obj) => {
        return obj.id === id
    })

    if (dublicated.length == 0) {
        allData.push({
            id,
            fname,
            lname,
            age,
            city
        })

        saveData(allData);
    } else {
        console.log("ERROR DUBLICATED DATA")
    }
}

const loadInfo = () => {
    //  try and catch
    // التحميل و التحويل
    try {
        const dataJson = fs.readFileSync("data.json").toString()
        return JSON.parse(dataJson)
    } catch {
        return []
    }
}
// التحويل و التخزين
const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData)
    fs.writeFileSync("data.json", allDataJson)
}
// لقراءة كل البيانات
const readallData = () => {
    const allData = loadInfo()

    allData.find((obj) => {
        return console.log(obj.id, obj.fname, obj.lname, obj.age, obj.city)
    })
}
//  قراءة بيانات شخص واحد
const readData = (id) => {
    const allData = loadInfo()

    const dataNeeded = allData.find((obj) => {
        return obj.id === id;
    })
    if (dataNeeded) {
        console.log(dataNeeded)
    } else {
        console.log("ID NOT FOUND!!")
    }
}

//  لحذف كل البيانات
const deleteAllData = () => {
    const allData = loadInfo()
    saveData([]);
}

// لحذف بيانات شخص ما
const deleteData = (id) => {
    const allData = loadInfo()

    const dataToKeep = allData.filter((obj) => {
        return obj.id !== id;
    })
    saveData(dataToKeep);
}

// لقراءة اشياء معينه عن البيانات كلها
const listData = () => {
    const allData = loadInfo()

    allData.forEach((obj) => {
        return console.log(obj.fname, obj.lname, obj.city)
    })
}

// exports
module.exports = {
    addPerson,
    readallData,
    readData,
    deleteAllData,
    deleteData,
    listData
}