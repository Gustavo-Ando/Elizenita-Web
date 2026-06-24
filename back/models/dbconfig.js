import { Sequelize } from "sequelize"
import dotenv from "dotenv"

dotenv.config({quiet: true})
const PGHOST = process.env['PGHOST']
const PGUSER = process.env['PGUSER']
const PGDATABASE = process.env['PGDATABASE']
const PGPASSWORD = process.env['PGPASSWORD']

const sequelize = new Sequelize(PGDATABASE, PGUSER, PGPASSWORD, {
	dialect: "postgres",
	host: PGHOST,
	port: 5432,
	logging: false,
})

export default sequelize

