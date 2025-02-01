const app = require('./app');
const { DEFAULT_PORT } = require('./constants');

const PORT = process.env.PORT || DEFAULT_PORT;

async function init() {
  try {
    app.listen(3001, () => {
      console.log(`Express App Listening on Port ${PORT}`);
    });
  } catch (error) {
    console.error(`An error occurred: ${JSON.stringify(error)}`);
    process.exit(1);
  }
}

init();
