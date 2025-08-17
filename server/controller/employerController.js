const { query } = require('../db');

//employer mau buat job
exports.addJob = async(req,res) =>{
    const {title, location, type, 
        minimum_salary, maximum_salary, 
        category, requirements, benefits, deadline, 
        is_urgent, description } = req.body
    const { id_user, role} = req.user;
    try {
        if(role !== 'Employer'){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const employerData = await query(`
            SELECT name
            FROM users_table
            WHERE id_user = $1    
        `,[id_user]);
        
        const company = employerData.rows[0].name;

        const insertJob = await query(`
            INSERT INTO job_table 
            ( id_employer, title, company, location, type, category, 
             description, requirements, benefits, deadline, is_urgent, 
             minimum_salary, maximum_salary
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
            RETURNING *
        `,[id_user, title, company, location, type, category, description, requirements, benefits, deadline, is_urgent, minimum_salary,maximum_salary])
        
        res.status(201).json({
            message:"success",
            data:  insertJob.rows[0]
        })

    } catch (error) {
        console.error("Error ketika membuat pekerjaan", error);
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }
}
//employer mau buat event
exports.addEvent = async(req, res) => {
    const { title, date, start_time, end_time, location, capacity, registered, description, is_premium, type, status, companies} = req.body
    const { id_user, role } = req.user;
    try {

        if(role !== 'Employer'){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const arrCompanies = companies.split(',')

        const insertEvent =  await query(`
            INSERT INTO event_table
            (id_employer, title, date, start_time, end_time, location, capacity, registered, description, is_premium, type, status, companies)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *     
        `,[id_user, title, date, start_time, end_time, location, capacity, registered, description, is_premium, type, status, arrCompanies])

        res.status(201).json({
            message:"success",
            data:  insertEvent.rows[0]
        })
        
    } catch (error) {
        console.error("Error ketika membuat pekerjaan", error);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

//employer mau lihat job yang dibuat beliau
exports.employerJobs = async(req,res) =>{
    const {id_user} = req.user;
    try {
        const allJobs = await query(`
            SELECT * FROM job_table WHERE id_employer = $1    
        `,[id_user])

        if(allJobs.rows.length === 0){
            return res.status(404).json({
                message:"data kosong, employer belum membuat lowongan job"
            })
        }

        res.status(200).json({
            message:"success",
            data: allJobs.rows
        })
        
    } catch (error) {
        console.error("Error ketika mencari job yang dibuat oleh employer", error);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}


//employer mau lihat siapa aja yang daftar job
exports.jobApplicants = async(req, res) =>{
    const { id_job } = req.params;
    try{
        const jobApplicants = await query(`SELECT * FROM applications_table WHERE id_job = $1`,[id_job])
        res.status(200).json({
            message:"success",
            data:jobApplicants.rows
        })
        
    } catch (error) {
        console.error("error ketika mengambil pendaftar suatu job", error);
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }
}

//employer mau lihat siapa aja yang daftar event
//employer mau lihat detail siapa aja yang daftar event
//menerima job seeker
//menolak job seeker
//menjadwalakan interview