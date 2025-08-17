const { query } = require('../db');

exports.getAllEvents = async(req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 12;
        const cursor = req.query.cursor;
        let eventData;

        if(cursor){
            eventData = await query(`
                SELECT * FROM event_table WHERE posted_date > $1 ORDER BY posted_date ASC LIMIT $2  
            `,[cursor, limit])
        } else {
            eventData = await query(`
                SELECT * FROM event_table ORDER BY posted_date ASC LIMIT $1
            `,[limit])
        }

        res.status(200).json({
            message:"success",
            data: eventData.rows,
            nextCursor: eventData.rows[eventData.rows.length - 1].posted_date
        })

    } catch (error) {
        console.error("Error ketika mengambil event dengan pagination anjayy", error);
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }
}