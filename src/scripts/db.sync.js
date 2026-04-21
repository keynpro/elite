import sequelize from "../config/db.js";
import "../database/models/index.js";

(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();