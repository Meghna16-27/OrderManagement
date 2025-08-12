const AWS = require('aws-sdk');
const s3 = new AWS.S3();

exports.uploadPDF = async (key, base64String) => {
  const buffer = Buffer.from(base64String, 'base64');
  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentEncoding: 'base64',
    ContentType: 'application/pdf',
  };
  await s3.putObject(params).promise();
  return `https://${params.Bucket}.s3.amazonaws.com/${key}`;
};
