const multer = require("multer");
const AWS = require("aws-sdk");
const path = require("path");
const sharp = require("sharp");

AWS.config.update({
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION,
    endpoint: process.env.AWS_ENDPOINT,
    s3ForcePathStyle: true,
    signatureVersion: "v4",
});

const imgUrl = process.env.IMG_URL;
const s3 = new AWS.S3();
const BUCKET_NAME = "shop";
class IdriveE2Storage {
    constructor(opts) {
        this.s3 = opts.s3;
        this.bucket = opts.bucket
    }
    async _handleFile(req, file, cb) {
        try {
            const chunks = [];

            file.stream.on("data", (chunk) => {
                chunks.push(chunk);
            });

            file.stream.on("end", async () => {
                try {
                    const inputBuffer = Buffer.concat(chunks);

                    console.log("Original size:", inputBuffer.length);

                    const compressedBuffer = await sharp(inputBuffer)
                        .resize({
                            width: 300,
                            height: 300,
                            fit: "cover"
                        })
                        .jpeg({
                            quality: 80
                        })
                        .toBuffer();

                    console.log(
                        "Compressed size:",
                        compressedBuffer.length
                    );

                    const filename =
                        Date.now() +
                        "-" +
                        path.parse(file.originalname).name +
                        ".jpg";

                    const params = {
                        Bucket: this.bucket,
                        Key: `profile/${filename}`,
                        Body: compressedBuffer,
                        ContentType: "image/jpeg"
                    };

                    const data = await this.s3.upload(params).promise();

                    const location =
                        `${imgUrl}/profile/${filename}`;

                    console.log("uploaded:", location);

                    cb(null, {
                        bucket: data.Bucket,
                        key: data.Key,
                        location: location,
                        etag: data.ETag
                    });

                } catch (error) {
                    console.error("Sharp/Upload Error:", error);
                    cb(error);
                }
            });

            file.stream.on("error", (error) => {
                cb(error);
            });

        } catch (error) {
            console.error("Storage Error:", error);
            cb(error);
        }
    }
    _removeFile(req, file, cb) {
        this.s3.deleteObject({
            Bucket: this.bucket,
            Key: file.key
        }, cb);
    }
}
const upload = multer({
    storage: new IdriveE2Storage({
        s3: s3,
        bucket: BUCKET_NAME,
    }),
    limits: {
        fileSize: 10 * 1024 * 1024 // 10mb limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error("Nur Bilder sind erlaubt!"));
        }
    }
});


module.exports = upload;
