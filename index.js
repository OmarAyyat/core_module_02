import path from "node:path";
import fs from "node:fs";
import { promises as fsPromises } from "node:fs";
import EventEmitter from "node:events";
import os from "node:os";
import { fileURLToPath } from "node:url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// |--------------------------------------------------------------------------
// | 1. Write a function that logs the current file path and directory.
// |--------------------------------------------------------------------------

function logCurrentFileAndDir() {
    const result = {
        File: __filename,
        Dir: __dirname,
    };

    console.log(result);
    return result;
}

// Test:
logCurrentFileAndDir();


// |--------------------------------------------------------------------------
// | 2. Write a function that takes a file path and returns its file name.
// |--------------------------------------------------------------------------

// function getFileName(filePath) {
//   return path.basename(filePath);
// }

// // Test:
// // console.log(getFileName("/user/files/report.pdf"));

 
// |--------------------------------------------------------------------------
// | 3. Write a function that builds a path from an object.
// |--------------------------------------------------------------------------
// */
// function buildPathFromObject(pathObject) {
//   return path.format(pathObject);
// }

// // Test:
// // console.log(buildPathFromObject({ dir: "/folder", name: "app", ext: ".js" }));

 
// |--------------------------------------------------------------------------
// | 4. Write a function that returns the file extension from a given file path.
// |--------------------------------------------------------------------------
// */
// function getFileExtension(filePath) {
//   return path.extname(filePath);
// }

// // Test:
// // console.log(getFileExtension("/docs/readme.md"));

 
// |--------------------------------------------------------------------------
// | 5. Write a function that parses a given path and returns its name and ext.
// |--------------------------------------------------------------------------
// */
// function parsePathNameAndExt(filePath) {
//   const parsedPath = path.parse(filePath);

//   return {
//     Name: parsedPath.name,
//     Ext: parsedPath.ext,
//   };
// }

// // Test:
// // console.log(parsePathNameAndExt("/home/app/main.js"));

 
// |--------------------------------------------------------------------------
// | 6. Write a function that checks whether a given path is absolute.
// |--------------------------------------------------------------------------
// */
// function checkIsAbsolute(filePath) {
//   return path.isAbsolute(filePath);
// }

// // Test:
// // console.log(checkIsAbsolute("/home/user/file.txt"));

 
// |--------------------------------------------------------------------------
// | 7. Write a function that joins multiple segments.
// |--------------------------------------------------------------------------
// */
// function joinMultipleSegments(...segments) {
//   return path.join(...segments);
// }

// // Test:
// // console.log(joinMultipleSegments("src", "components", "App.js"));

 
// |--------------------------------------------------------------------------
// | 8. Write a function that resolves a relative path to an absolute one.
// |--------------------------------------------------------------------------
// */
// function resolveToAbsolute(relativePath) {
//   return path.resolve(relativePath);
// }

// // Test:
// // console.log(resolveToAbsolute("./index.js"));

 
// |--------------------------------------------------------------------------
// | 9. Write a function that joins two paths.
// |--------------------------------------------------------------------------
// */
// function joinTwoPaths(firstPath, secondPath) {
//   return path.join(firstPath, secondPath);
// }

// // Test:
// // console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

 
// |--------------------------------------------------------------------------
// | 10. Write a function that deletes a file asynchronously.
// |--------------------------------------------------------------------------
// */
// async function deleteFileAsync(filePath) {
//   await fsPromises.unlink(filePath);

//   const fileName = path.basename(filePath);
//   const message = `The ${fileName} is deleted.`;

//   console.log(message);
//   return message;
// }

// // Test:
// // await fsPromises.writeFile("./delete-me.txt", "Temporary file");
// // await deleteFileAsync("./delete-me.txt");

 
// |--------------------------------------------------------------------------
// | 11. Write a function that creates a folder synchronously.
// |--------------------------------------------------------------------------
// */
// function createFolderSync(folderPath) {
//   fs.mkdirSync(folderPath, { recursive: true });

//   console.log("Success");
//   return "Success";
// }

// // Test:
// // createFolderSync("./new-folder");

 
// |--------------------------------------------------------------------------
// | 12. Create an event emitter that listens for a "start" event and logs a welcome message.
// |--------------------------------------------------------------------------
// */
// function startEventExample() {
//   const emitter = new EventEmitter();

//   emitter.on("start", () => {
//     console.log("Welcome event triggered!");
//   });

//   emitter.emit("start");
// }

// // Test:
// // startEventExample();

 
// |--------------------------------------------------------------------------
// | 13. Emit a custom "login" event with a username parameter.
// |--------------------------------------------------------------------------
// */
// function loginEventExample(username) {
//   const emitter = new EventEmitter();

//   emitter.on("login", (name) => {
//     console.log(`User logged in: ${name}`);
//   });

//   emitter.emit("login", username);
// }

// // Test:
// // loginEventExample("Ahmed");

 
// |--------------------------------------------------------------------------
// | 14. Read a file synchronously and log its contents.
// |--------------------------------------------------------------------------
// */
// function readFileSyncAndLog(filePath) {
//   const content = fs.readFileSync(filePath, "utf-8");

//   console.log(`the file content => "${content}"`);
//   return content;
// }

// // Test:
// // fs.writeFileSync("./notes.txt", "This is a note.");
// // readFileSyncAndLog("./notes.txt");

 
// |--------------------------------------------------------------------------
// | 15. Write asynchronously to a file.
// |--------------------------------------------------------------------------
// */
// async function writeFileAsync(filePath, content) {
//   await fsPromises.writeFile(filePath, content);

//   console.log("File written successfully");
//   return "File written successfully";
// }

// // Test:
// // await writeFileAsync("./async.txt", "Async save");

 
// |--------------------------------------------------------------------------
// | 16. Check if a directory exists.
// |--------------------------------------------------------------------------
// */
// function checkPathExists(targetPath) {
//   return fs.existsSync(targetPath);
// }

// // Test:
// // console.log(checkPathExists("./notes.txt"));

 
// |--------------------------------------------------------------------------
// | 17. Write a function that returns the OS platform and CPU architecture.
// |--------------------------------------------------------------------------
// */
// function getOSPlatformAndArch() {
//   const result = {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };

//   console.log(result);
//   return result;
// }

// // Test:
// // getOSPlatformAndArch();

 
// |--------------------------------------------------------------------------
// | Exports - optional
// |--------------------------------------------------------------------------
// | You can import these functions in another file if needed.
// |--------------------------------------------------------------------------

// export {
//   logCurrentFileAndDir,
//   getFileName,
//   buildPathFromObject,
//   getFileExtension,
//   parsePathNameAndExt,
//   checkIsAbsolute,
//   joinMultipleSegments,
//   resolveToAbsolute,
//   joinTwoPaths,
//   deleteFileAsync,
//   createFolderSync,
//   startEventExample,
//   loginEventExample,
//   readFileSyncAndLog,
//   writeFileAsync,
//   checkPathExists,
//   getOSPlatformAndArch,
// };