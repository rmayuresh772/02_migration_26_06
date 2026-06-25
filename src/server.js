const app = require("./app");
// const errorHandler = require("./middleware/errorHandler");
const globalErrorHandler = require('./middleware/errorHandler');

const PORT = 3000;

// error middleware must be last
// app.use(errorHandler);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});