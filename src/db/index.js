import mariadb from "mariadb";
import { create_cron_expressions_table } from "./query.js";

const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
})

let dbClient;

async function connectToDbHost() {
    try {
        dbClient=await pool.getConnection();
        await dbClient.query(create_cron_expressions_table);
    } catch (error) {
        throw error;
    } finally{
        if(dbClient){
            dbClient.end()
        }
    }
}

export {connectToDbHost , dbClient}
