import { PutCommand, GetCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { dynamoDB, TABLES } from "../config/database";
import { User, SignUpRequest, LoginRequest, AuthResponse } from "../models/types";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

export const signUpUser = async (data: SignUpRequest): Promise<AuthResponse> => {
  const existing = await dynamoDB.send(new QueryCommand({
    TableName: TABLES.USERS,
    IndexName: "email-index",
    KeyConditionExpression: "email = :email",
    ExpressionAttributeValues: { ":email": data.email }
  }));

  if (existing.Items && existing.Items.length > 0) {
    throw new Error("Email already registered");
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  const user: User = {
    id: uuidv4(),
    name: data.name,
    email: data.email,
    passwordHash,
    createdAt: new Date().toISOString(),
    streak: 0,
    totalSessionsCount: 0
  };

  await dynamoDB.send(new PutCommand({
    TableName: TABLES.USERS,
    Item: user
  }));

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  const { passwordHash: _, ...userWithoutPassword } = user;
  return { token, user: userWithoutPassword };
};

export const loginUser = async (data: LoginRequest): Promise<AuthResponse> => {
  const result = await dynamoDB.send(new QueryCommand({
    TableName: TABLES.USERS,
    IndexName: "email-index",
    KeyConditionExpression: "email = :email",
    ExpressionAttributeValues: { ":email": data.email }
  }));

  if (!result.Items || result.Items.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.Items[0] as User;
  const isValid = await bcrypt.compare(data.password, user.passwordHash);

  if (!isValid) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  const { passwordHash: _, ...userWithoutPassword } = user;
  return { token, user: userWithoutPassword };
};
