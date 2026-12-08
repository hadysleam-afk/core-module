
const http = require("http");
const fs = require("fs");
const { randomUUID } = require("crypto");

const FILE_PATH = "./users.json";

async function readUsers() {
    const data = await fs.promises.readFile(FILE_PATH, "utf8");
    return JSON.parse(data);
}

async function writeUsers(users) {
    await fs.promises.writeFile(
        FILE_PATH,
        JSON.stringify(users, null, 2)
    );
}

function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (err) {
                reject(err);
            }
        });

        req.on("error", reject);
    });
}

function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const pathname = url.pathname;

        if (req.method === "GET" && pathname === "/user") {
            const users = await readUsers();

            return sendResponse(res, 200, users);
        }

if (req.method === "GET" && pathname.startsWith("/user/")) {
    const id = pathname.split("/")[2];

    const users = await readUsers();

    if (!users[id]) {
        return sendResponse(res, 404, {
            message: "User ID not found."
        });
    }

    return sendResponse(res, 200, users[id]);
}


        if (req.method === "POST" && pathname === "/user") {
            const newUser = await getBody(req);
            const users = await readUsers();

            if (!newUser.name || !newUser.email || newUser.age === undefined) {
                return sendResponse(res, 400, {
                    message: "Missing user data."
                });
            }

            for (const id in users) {
                if (users[id].email === newUser.email) {
                    return sendResponse(res, 409, {
                        message: "Email already exists."
                    });
                }
            }

            const id = randomUUID();

            users[id] = {
                id,
                name: newUser.name,
                age: newUser.age,
                email: newUser.email
            };

            await writeUsers(users);

            return sendResponse(res, 201, {
                message: "User added successfully."
            });
        }

        if (req.method === "PATCH" && pathname.startsWith("/user/")) {
            const id = pathname.split("/")[2];
            const updatedData = await getBody(req);
            const users = await readUsers();

            if (!users[id]) {
                return sendResponse(res, 404, {
                    message: "User ID not found."
                });
            }

            if (updatedData.name !== undefined) {
                users[id].name = updatedData.name;
            }

            if (updatedData.age !== undefined) {
                users[id].age = updatedData.age;
            }

            if (updatedData.email !== undefined) {
                for (const userId in users) {
                    if (
                        userId !== id &&
                        users[userId].email === updatedData.email
                    ) {
                        return sendResponse(res, 409, {
                            message: "Email already exists."
                        });
                    }
                }

                users[id].email = updatedData.email;
            }

            await writeUsers(users);

            return sendResponse(res, 200, {
                message: "User updated successfully."
            });
        }

        if (req.method === "DELETE" && pathname.startsWith("/user/")) {
            const id = pathname.split("/")[2];
            const users = await readUsers();

            if (!users[id]) {
                return sendResponse(res, 404, {
                    message: "User ID not found."
                });
            }

            delete users[id];

            await writeUsers(users);

            return sendResponse(res, 200, {
                message: "User deleted successfully."
            });
        }

        return sendResponse(res, 404, {
            message: "Route not found."
        });

    } catch (err) {
        console.log(err.message);

        return sendResponse(res, 400, {
            message: "Invalid request or server error."
        });
    }
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

