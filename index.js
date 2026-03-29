

// رقم 1
const path = require("path");
const fs = require("fs"); 
const filePath = path.join(__dirname, "big.txt");

const stream = fs.createReadStream(filePath, {
    encoding: "utf8",
});

stream.on("open", () => {
    console.log("opene");
});

stream.on("data", (chunk) => {
    console.log("--- New Chunk Received ---");
    console.log(chunk); 
});

stream.on("end", () => {
    console.log("end");
});

stream.on("close", () => {
    console.log("close");
});

console.log (stream);

// // رقم 2
const fs = require('fs');
const path = require('path');

const sourcePath = path.join(__dirname, 'source.txt');
const destPath = path.join(__dirname, 'dest.txt');

const readStream = fs.createReadStream(sourcePath);
const writeStream = fs.createWriteStream(destPath);

readStream.pipe(writeStream);

writeStream.on('finish', () => {
    console.log('successfully!');
});

readStream.on('error', (err) => {
    console.error('Error in read', err.message);
});

writeStream.on('error', (err) => {
    console.error('Error in write', err.message);
});


// // رقم 3 
const fs = require('fs');
const path = require('path');
const zlib = require('zlib'); 
const { pipeline } = require('stream'); 

const sourceePath = path.join(__dirname, 'data.txt');
const destinationPath = path.join(__dirname, 'data.txt.gz')

const sourceStream = fs.createReadStream(sourceePath);
const gzipStream = zlib.createGzip();
const destinationStream = fs.createWriteStream(destinationPath);

pipeline(
    sourceStream,     
    gzipStream,        
    destinationStream, 
    (err) => {  
        if (err) {
            console.error('Pipeline failed:', err.message);
        } else {
            console.log('Pipeline succeeded: File compressed and saved!');
        }
    }
);



// // part 2: number 1
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/user' && req.method === 'POST') {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const newUser = JSON.parse(body);

            fs.readFile('users.json', 'utf8', (err, data) => {
                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({ message: "Error reading file" }));
                }

                const users = JSON.parse(data);

                const isExist = users.find(u => u.email === newUser.email);

                if (isExist) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ message: "Email already exists." }));
                }

                newUser.id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
                users.push(newUser);

                fs.writeFile('users.json', JSON.stringify(users, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500);
                        return res.end(JSON.stringify({ message: "Error writing file" }));
                    }

                    res.writeHead(201);
                    res.end(JSON.stringify({ message: "User added successfully." }));
                });
            });
        });

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});



// // 2  رقم 
const http = require('http');
const fs = require('fs');

const serverr = http.createServer((req, res) => {
    if (req.url.startsWith('/user/') && req.method === 'PATCH') {
        
        const id = parseInt(req.url.split('/')[2]);
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const updatedData = JSON.parse(body);

            fs.readFile('users.json', 'utf8', (err, data) => {
                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({ message: "Error reading file" }));
                }

                let users = JSON.parse(data);
                
                const userIndex = users.findIndex(u => u.id === id);

                if (userIndex === -1) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ message: "User ID not found." }));
                }

                users[userIndex] = { ...users[userIndex], ...updatedData };

                fs.writeFile('users.json', JSON.stringify(users, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500);
                        return res.end(JSON.stringify({ message: "Error saving data" }));
                    }

                    res.writeHead(200);
                    res.end(JSON.stringify({ message: "User age updated successfully." }));
                });
            });
        });

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

serverr.listen(3000, () => {
    console.log("Server running on port 3000");
});



// // 3 رقم 
const http = require('http');
const fs = require('fs');

const server3 = http.createServer((req, res) => {

    if (req.url.startsWith('/user/') && req.method === 'DELETE') {
        
        const id = parseInt(req.url.split('/')[2]);

        fs.readFile('users.json', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ message: "Error reading file" }));
            }

            let users = JSON.parse(data);
            
            const userExists = users.some(u => u.id === id);

            if (!userExists) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: "User ID not found." }));
            }

            const updatedUsers = users.filter(u => u.id !== id);

            fs.writeFile('users.json', JSON.stringify(updatedUsers, null, 2), (err) => {
                if (err) {
                    res.writeHead(500);
                    return res.end(JSON.stringify({ message: "Error saving data" }));
                }

                res.writeHead(200);
                res.end(JSON.stringify({ message: "User deleted successfully." }));
            });
        });

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server3.listen(3000, () => {
    console.log("Server running on port 3000");
});



// //  4 رقم 
const http = require('http');
const fs = require('fs');

const server4 = http.createServer((req, res) => {

    if (req.url === '/user' && req.method === 'GET') {
        
        fs.readFile('users.json', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ message: "Error reading file" }));
            }

            const users = JSON.parse(data || '[]');

            res.writeHead(200);
            res.end(JSON.stringify(users));
        });

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server4.listen(4000, () => {
    console.log("Server running on port 4000");
});





// // 5 رقم 
const http = require('http');
const fs = require('fs');

const server5 = http.createServer((req, res) => {

    if (req.url.startsWith('/user/') && req.method === 'GET') {
        
        const id = parseInt(req.url.split('/')[2]);

        fs.readFile('users.json', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end(JSON.stringify({ message: "Error reading file" }));
            }

            const users = JSON.parse(data || '[]');
            
            const user = users.find(u => u.id === id);

            if (!user) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: "User not found." }));
            }

            res.writeHead(200);
            res.end(JSON.stringify(user));
        });

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server5.listen(5000, () => {
    console.log("Server running on port 5000");
});



// part 3: numbber 1 
// ال event loop هو المكون الاساسي لل node وتقوم بمراقبة ال callstack و callback باستمرار


// number 2 
// هي مكتبة مسؤولة عن ادارة العمليات والتعامل مع نظام االتشغيل وتنفيذ ال event loop 

// number 3
// عن طريق  call stack , libuv, event loop 


// number 4 
// call stack هو المكان اللي بيتنفذ فية الكود 
// event queue  هو المكان اللي بيكون ابكود مستني فية 
// event loop   هي اللي بتلربط بين الاتنين اللي فوق اول متلاقي ال event فاضي تاخد منو وتدي للcall stack



// number 5
// هي مجموعة من خيوط التنفيذ الي بتوفرها المكتبة عاشان تقدر تعمل المهام التقيلة واللي بتاخد وقت  


// number 6
// blocking  بيستني االعملية الحالية تخلص علشان يدخل في اللي بعدها 
// non blocking  بيبدا العملية ويبعتها لل libuv ويكمل تنفيذ باقي الكود من غير ما يستني 



// bonus: number 1
var majorityElement = function(nums) {

    nums.sort((a, b) => a - b);
    let mid = Math.floor(nums.length / 2);
    
    return nums[mid];
};
console.log(majorityElement([3, 2, 3])); 



// number 2
var majorityElement = function(nums) {
    let candidate = 0; 
    let count = 0;    

    for (let num of nums) {
        if (count === 0) {
            candidate = num;
        }
        if (num === candidate) {
            count++;
        } else {
            count--;
        }
    }

    return candidate;
};
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));









































