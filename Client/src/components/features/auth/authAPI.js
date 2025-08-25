
// Dummy database
const fakeUsers = [
    { username: "alice", password: "123", role: "customer" },
    { username: "bob", password: "123", role: "seller" },
    { username: "charlie", password: "123", role: "shipper" },
];

export const loginAPI = async ({ username, password }) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = fakeUsers.find(
                (u) => u.username === username && u.password === password
            );

            if (!user) {
                reject(new Error("Invalid username or password"));
            } else {
                resolve({
                    user: user.username,
                    role: user.role,
                    token: "fake-jwt-token-" + Date.now(),
                });
                console.log("login_successuflty")
            }
        }, 1000);
    });
};
