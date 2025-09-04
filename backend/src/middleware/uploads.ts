import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadDir = path.join(__dirname, '../assets/images');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null,uploadDir);
    },
    filename: function(req, file, cb){
        const suffix = Date.now();
        const ext = path.extname(file.originalname);
        cb(null,file.fieldname+'-'+suffix+ext);
    }
});

const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if(file.mimetype.startsWith('image/')) cb(null,true);
    else cb(new Error('Only image files are allowed'));
};

const upload = multer({storage, fileFilter});

export default upload;