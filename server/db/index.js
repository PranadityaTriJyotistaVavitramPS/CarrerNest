const { Pool, types } = require("pg");

const pool = new Pool();

async function initTypeParsers() {
  const client = await pool.connect();
  try {
    const res = await client.query(
      "SELECT oid FROM pg_type WHERE typname = '_jobCategory';"
    );
    const oid = res.rows[0]?.oid;
    if (oid) {
      types.setTypeParser(oid, (val) =>
        val.replace(/[{}"]/g, "").split(",")
      );
    }
  } catch (err) {
    console.error("Failed to set type parser:", err);
  } finally {
    client.release();
  }
}

initTypeParsers();

const query = (text, params) => pool.query(text, params);

module.exports = { query, pool };
