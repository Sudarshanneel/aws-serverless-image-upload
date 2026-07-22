const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { randomUUID } = require("crypto");

const s3 = new S3Client({
  region: "ap-south-1",
});

const dynamo = DynamoDBDocumentClient.from(
  new DynamoDBClient({
    region: "ap-south-1",
  })
);

exports.handler = async (event) => {
  try {
    const bucketName = process.env.BUCKET_NAME;
    const tableName = process.env.TABLE_NAME;

    const body = JSON.parse(event.body);

    if (!body.fileName || !body.fileContent) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "fileName and fileContent are required",
        }),
      };
    }

    const imageId = randomUUID();

    const buffer = Buffer.from(body.fileContent, "base64");

    await s3.send(
      new PutObjectCommand({
        Bucket: bucketName,
        Key: `uploads/${imageId}-${body.fileName}`,
        Body: buffer,
        ContentType: body.contentType || "image/jpeg",
      })
    );

    await dynamo.send(
      new PutCommand({
        TableName: tableName,
        Item: {
          imageId,
          fileName: body.fileName,
          uploadDate: new Date().toISOString(),
        },
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Image uploaded successfully",
        imageId,
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Upload failed",
        error: error.message,
      }),
    };
  }
};