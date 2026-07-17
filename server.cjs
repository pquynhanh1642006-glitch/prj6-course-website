const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.post("/auth/login", (request, response) => {
  const { email, password } = request.body;

  if (!email || !password) {
    return response.status(400).json({
      message: "Email and password are required.",
    });
  }

  const user = router.db
    .get("users")
    .find({
      email: String(email).trim().toLowerCase(),
      password: String(password),
    })
    .value();

  if (!user) {
    return response.status(401).json({
      message: "Email or password is incorrect.",
    });
  }

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  const token = `mock-token-${user.id}-${Date.now()}`;

  return response.status(200).json({
    user: safeUser,
    token,
  });
});

server.use(router);

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`API server is running at http://localhost:${PORT}`);
  console.log(`Login endpoint: POST http://localhost:${PORT}/auth/login`);
});