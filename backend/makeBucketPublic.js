import { minioClient } from "./minioClient.js";

async function makeBucketPublic() {
  const bucketName = "cars";

  // Public read-only policy
  const policy = {
    Version: "2012-10-17",
    Statement: [
      {
        Effect: "Allow",
        Principal: { AWS: ["*"] },
        Action: ["s3:GetObject"],
        Resource: [`arn:aws:s3:::${bucketName}/*`],
      },
    ],
  };

  try {
    await minioClient.setBucketPolicy(bucketName, JSON.stringify(policy));
    console.log(`${bucketName} is now public!`);
  } catch (err) {
    console.error("Error setting bucket policy:", err);
  }
}

makeBucketPublic();
