import pg from "pg";
const { Pool } = pg;
import dotenv from "dotenv";

dotenv.config();

export default new pg.Pool({
    connectionString: `${process.env.DBPROTO}://${process.env.DBUSER}:${process.env.DBPASS}@${process.env.DBHOST}:${process.env.DBPORT}/${process.env.DB}`,
});
