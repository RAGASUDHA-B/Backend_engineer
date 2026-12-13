import pg from "pg";
import {config} from "./config.js";
const { Pool } = pg;

const pool=new Pool({
    host:config.database.host,
    user:config.database.port,
    port:config.database.user,
    password:config.database.password,
    database:config.database.name
});

export default pool;
