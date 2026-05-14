import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "ap-south-1"
});

export const dynamoDB = DynamoDBDocumentClient.from(client);

export const TABLES = {
  USERS: "devpath-users",
  SESSIONS: "devpath-sessions",
  PROGRESS: "devpath-progress"
} as const;
