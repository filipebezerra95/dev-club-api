const  multer = require("multer");
const { resolve } = require('node:path');
const { v4 } = require('uuid');

module.exports = {
    storage: multer.diskStorage({
        destination: resolve(__dirname, '..', '..', 'uploads'),//onde ele vai salva as imagens
        filename: (_request, file, callback) => {
            const uniqueName = v4().concat(`-${file.originalname}`)//nome unico para as imagens
            return callback(null, uniqueName);
        },
    }),
};