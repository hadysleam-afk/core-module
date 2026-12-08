//Q(1)
function showPath() {
    console.log({File: __filename , Dir: __dirname});
}
showPath();
console.log("========================================");
/******************************************************/
//Q(2)
const path = require("node:path");
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("F:\\Back_end_Route\\Assignment_2\\main.js"));
console.log("========================================");
//Q(3)
function buildPath(fileObject) {
    return path.format(fileObject);
}
const file = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};
console.log(buildPath(file));
console.log("========================================");
//Q(4)
function getFileExtension(filePath) {
    return path.extname(filePath);
}
console.log(getFileExtension("/docs/F:\\Back_end_Route\\Assignment_2\\main.js"));
console.log("========================================");
//Q(5)
function parseFilePath(filePath) {
    const parsedPath = path.parse(filePath);
    return {
        Name: parsedPath.name,
        Ext: parsedPath.ext
    };
}
console.log(parseFilePath("/home/app/F:\\Back_end_Route\\Assignment_2\\main.js.js"));
console.log("========================================");
//Q(6)
function checkAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(checkAbsolutePath("/home/user/file.txt"));
console.log("========================================");
//Q(7)
function joinPath(...segments) {
    return path.join(...segments);
}
console.log(path.join(__dirname, 'index.js'));
console.log("========================================");
//Q(8)
function resolvePath(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));
console.log("========================================");
//Q(9)
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
console.log("========================================");
//Q(10)
/*const fs = require("fs");
function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error deleting file:", err.message);
            return;
        }
        
        console.log("The file is deleted.");
    });
}
deleteFile("./data.txt");
console.log("========================================");*/
//Q(11)
const fs = require("fs");
function createFolder(data) {
    try {
        fs.mkdirSync(data);
        console.log("Success");
    } catch (err) {
        console.log(err.message);
    }
}
createFolder("./data");
console.log("========================================");
//Q(12)
const EventEmitter =require("events");
const emitter = new EventEmitter;
emitter.on("done", () => {
    console.log("donnnnnnnnnn");
});
emitter.emit("done");
console.log("========================================");
//Q(13)
const emmiter = new EventEmitter;
emitter.on("login",(username) => {
    console.log(`User Logged in: ${username}`);
});
emitter.emit("login", "Hady");
console.log("========================================");
//Q(14)
function readFile(filePath) {
    const hady = fs.readFileSync(filePath, {recursive : true}, "utf8");
    console.log(`The file content => "${hady}"`);
}
readFile("./hady");
console.log("========================================");
//Q(15)
fs.writeFile('./async.txt', 'Async save', (err) => {
    if (err) {
        console.log("Handle error");
        return;
    }
    
    console.log("Q(15)=> Success!");
});
console.log("========================================");
//Q(16)
function exe(search) {
    return fs.existsSync(search);
}
console.log(exe("./data"));
console.log("========================================");
//Q(17)
const os = require ("os");
const { finished } = require("node:stream/promises");
function info(){
    return {
        platform:os.platform(),
        Arch: os.arch()
    };
}
console.log(info());
console.log("========================================");
//َ)Q(18)
function readChunk(filePath){
    const readable = fs.createReadStream(filePath, {highWaterMark: 16});
    readable.on("data", (chunk) => {
        console.log(chunk.toString());
    });
    readable.on("end", () => {
        console.log("Finished reading the file.");
    });
    readable.on("error", (err) => {
        console.log("Error reading the file:", err.message);
    }); 
}
readChunk("./hady");
console.log("========================================");
//Q(19)
function copyFile(source, destination){
    const readable = fs.createReadStream(source);
    const writable = fs.createWriteStream(destination);

    readable.pipe(writable);
    writable.on ("finish", ()=>{
        console.log("File copied using streams");
    });
    
    readable.on("error", (err)=> {
        console.log("write ERRROR:", err.message);
});
}
copyFile("./hady", "./data");
console.log("=============================");
//Q(20)
const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(source, destination) {
    pipeline(
        fs.createReadStream(source),
        zlib.createGzip(),
        fs.createWriteStream(destination),
        (err) => {
            if (err) {
                console.log("Error:", err.message);
                return;
            }

            console.log("File compressed successfully!");
        }
    );
}

compressFile("./hady", "./hady.gz");
