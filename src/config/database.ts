  import 'dotenv/config'
  import mysql from 'mysql2/promise'

  const pool = mysql.createPool({
    host      : process.env.DB_HOST || "" ,
    user      : process.env.DB_USER || "avnadmin",
    port      : 19576,
    password  : process.env.DB_PASSWORD || "",
    database  : process.env.DB_DATABASE || "db_CAFEBARA"
  })

  export default pool