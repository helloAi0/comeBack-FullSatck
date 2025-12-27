import fs from "fs/promises"
import fsn from "fs"
import path from "path"


const basePath = "C:\\Users\\LENOVO\\comeback full stack\\clusttering files -js"
let files = await fs.readdir(basePath)
console.log(files)

let extensions = []
for (const item of files) {
    let ext = item.split(".")[item.split(".").length - 1]
    console.log(ext)

    if (ext != "js" && ext != "jason" && item.split(".").length - 1) {

        if (fsn.existsSync(path.join(basePath, ext))) {
            //Move the files to this directory if its not a js or jason file
            fs.rename(path.join(basePath, item), path.join(basePath, ext, item))
        }
        else {
            fs.mkdir(ext)
        }
    }

}