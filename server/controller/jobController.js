const { query } = require('../db');

exports.getAllJobs = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 8;
    const cursor = req.query.cursor;
    let jobsData;
    
    if (cursor) {
      jobsData = await query(
        'SELECT * FROM job_table WHERE posted_date > $1 ORDER BY posted_date ASC LIMIT $2',
        [cursor, limit]
      );
    } else {
      jobsData = await query(
        'SELECT * FROM job_table ORDER BY posted_date ASC LIMIT $1',
        [limit]
      );
    }

    if (jobsData.rows.length === 0) {
      return res.status(404).json({
        message: "Tidak ada data lebih lanjut"
      });
    }

    res.status(200).json({
      message: "success",
      data: jobsData.rows,
      nextCursor: jobsData.rows[jobsData.rows.length - 1].posted_date    
    });

  } catch (error) {
    console.error("Error ketika mengambil pekerjaan dengan pagination:", error);
    res.status(500).json({
      message: "Internal Server Error"
    });
  }
};
