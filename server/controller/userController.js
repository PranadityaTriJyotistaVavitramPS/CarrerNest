const {query} = require('../db');
const bcrypt = require('bcrypt');
const multer = require('multer');
const jwt = require('jsonwebtoken')
const { uploadToGCS } = require('../middleware/fileHandler')


const multerStorage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
    const mime = file.mimetype;
    console.log("MIME Type File:", mime);

    const isImage = mime.startsWith('image/');
    const isPDF = mime === 'application/pdf';

    if (isImage || isPDF) {
        cb(null, true);
    } else {
        cb(new Error('Hanya file gambar dan PDF yang diperbolehkan!'), false);
    }
};

const upload = multer({ 
    storage: multerStorage, 
    fileFilter: fileFilter 
});

exports.uploadProfilePicture = upload.single('profile_picture');

exports.register = async(req,res) =>{
    const{ name, email, password, role, career_interest, industry_type, size, location, about} = req.body;
    const profile_picture = req.file;
    try {

        const userExist = await query(`SELECT id_user FROM users_table WHERE email =$1`,[email]);
        if(userExist.rows.length > 0){
            return res.status(409).json({
                message:"email already used, please login"
            })
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const pp_url = await uploadToGCS(profile_picture,'careerNest-pp')

        const inputUser = await query(`
            INSERT INTO users_table (name, email, password, role, profile_picture) 
            VALUES ($1,$2,$3,$4,$5) RETURNING *`
        ,[name, email, hashedPassword,role,pp_url])

        if(role === 'Job Seeker'){

            const inputJobSeeker = await query(`
                INSERT INTO jobseeker_table ( id_jobseeker, career_interest)
                VALUES ($1,$2) RETURNING *
            `,[inputUser.rows[0].id_user, career_interest]);

            res.status(201).json({
                message:"success",
                data: inputJobSeeker.rows[0]
            })

        } else if(role === 'Employer'){
            const inputEmployer = await query(`
                INSERT INTO employer_table (id_employer, size, location, about, industry type)
                VALUES ($1,$2,$3,$4,$5) RETURNING *
            `,[inputUser.rows[0].id_user, size, location, about, industry_type])
    
            res.status(201).json({
                message:"success",
                data:inputEmployer.rows[0]
            })
        }

    } catch (error) {
        console.error("error ketika melakukan registrasi",error);
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }
}


exports.login = async(req,res) =>{
    const{email,password} = req.body;
    try {
        const checkUser = await query(`
            SELECT * 
            FROM users_table
            WHERE email = $1
        `,[email])

        if(checkUser.rows.length === 0){
            return res.status(404).json({
                message:"no user found, please register please"
            })
        }

        const isMatch = await bcrypt.compare(password,checkUser.rows[0].password)
        console.log("ini status isMatchnya",isMatch)
        if(!isMatch){
            return res.status(401).json({
                message:"wrong username or password"
            })
        }

        const token = jwt.sign({
            id_user:checkUser.rows[0].id_user,
            role:checkUser.rows[0].role
        },process.env.JWT_SECRET)
        
        res.status(200).json({
            message:"success",
            token:token
        })
        
    } catch (error) {
        console.error("error ketika melakukan login",error);
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }
}

exports.uploadCV = upload.single('cv');

exports.updateProfileData = async(req, res) =>{
    const { location, size, about, experience, education, cover_letter } = req.body
    const { id_user, role } = req.user;
    const cv = req.file;

    try {
        const updatedFields = {};

        if(location) updatedFields.location = location;
        if(size) updatedFields.size = size;
        if(about) updatedFields.experience = experience;
        if(education) updatedFields.education = education;
        if(cover_letter) updatedFields.cover_letter = cover_letter;
        if(cv) {
            const cv_url = await uploadToGCS(cv,'careerNest-cv');
            updatedFields.cv_url = cv_url
        }

        const setFields = Object.keys(updatedFields).map((key,index) => `${key}=$${index+1}`).join(',');
        const values = Object.values(updatedFields);

        if(role === 'Job Seeker'){
            console.log(id_user)
            await query(`
                UPDATE jobseeker_table SET ${setFields} WHERE id_jobseeker= $${values.length + 1} RETURNING *
                `,[...values,id_user]
            )
            res.status(201).json({
                message:"success"
            })

        } else if(role === 'Employer') {
            await query(`
                UPDATE employer_table SET ${setFields} WHERE id_employer= $${values.length + 1} RETURNING *
                `,[...values,id_user]
            )

            res.status(201).json({
                message:"success"
            })
        }
        
    } catch (error) {
        console.error("error ketika melakukan update profile data", error);
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

exports.getUserInfo = async(req, res) =>{
    const { id_user, role } = req.user;
    try {
        if(role === 'Job Seeker'){
            const userData = await query(`
                SELECT 
                    u.id_user,
                    u.name,
                    u.email,
                    u.role,
                    u.profile_picture,
                    j.career_interest,
                    j.cv_url,
                    j.experience,
                    j.education,
                    j.cover_letter,
                    j.join_at
                FROM 
                    users_table u
                JOIN 
                    jobseeker_table j
                ON 
                    u.id_user = j.id_jobseeker
                WHERE 
                    u.id_user = $1;
            `,[id_user])


            res.status(200).json({
                message:"success cok",
                data:userData.rows[0]
            })
        } else if( role === 'Employer'){
            const userData = await query(`
                SELECT 
                    u.id_user,
                    u.name,
                    u.email,
                    u.role,
                    u.profile_picture,
                    e.location,
                    e.about,
                    e.size,
                    e.industry_type,
                    e.join_at
                FROM 
                    users_table u
                JOIN 
                    employer_table e
                ON 
                    u.id_user = e.id_employer
                WHERE 
                    u.id_user = $1;
            `,[id_user])

            res.status(200).json({
                message:"success cok",
                data:userData.rows[0]
            })
        }


        
    } catch (error) {
        console.error("Error ketika mendapatkan user info",error);
        res.status(500).json({
            message:"Internal Server Error"
        })
    }
}