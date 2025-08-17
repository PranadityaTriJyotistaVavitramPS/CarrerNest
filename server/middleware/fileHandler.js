const fs = require('fs').promises;
const { Storage} = require('@google-cloud/storage')


const storage = new Storage({
    keyFilename: './secrets/coherent-window-450116-a4-ed4a9b76d13e.json'
});

const bucket = storage.bucket('travis-storage');

exports.getSignedUrlForever = async(fileName) =>{
    try {
        const file = bucket.file(fileName);
        const [url] = await file.getSignedUrl({
            action:'read',
            expires: Date.now() + 250 * 365 * 24 * 60 * 60 * 1000,
        });
        
        return(url)
    } catch (error) {
        console.error('Error generating signed URL:', error);
        throw new Error('Failed to generate signed URL');
    }
}

exports.uploadToGCS = async (file, folder = "careerNest-ProfilePhoto") => {
    try {
        const destination = `${folder}/${Date.now()}-${file.originalname}`;
        const gcsFile = bucket.file(destination);

        await gcsFile.save(file.buffer, {
            metadata: {
                contentType: file.mimetype,
            },
            resumable:false
        });

        console.log(`File uploaded to ${destination}`);

        const fileUrl = await exports.getSignedUrlForever(destination);

        return fileUrl;
    } catch (error) {
        console.error("Error uploading file to GCS:", error);
        throw new Error("Failed to upload file to GCS");
    }
};




