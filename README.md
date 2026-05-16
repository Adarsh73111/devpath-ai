<div align="center">

# 🧠 DevPath AI

### Your Personal AI-Powered Developer Learning Companion

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![AWS](https://img.shields.io/badge/AWS-Free%20Tier-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)](https://aws.amazon.com/)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3-F55036?style=for-the-badge)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> Type any programming concept → Get an instant AI explanation, a quiz, and your next learning path. All personalized. All free.

[🚀 Live Demo](#-live-demo) · [✨ Features](#-features) · [🛠️ Tech Stack](#️-tech-stack) · [⚡ Quick Start](#-quick-start) · [🐳 Docker](#-docker-setup) · [☁️ AWS Deployment](#️-aws-deployment-guide)

---

![DevPath AI Banner](https://github.com/Adarsh73111/devpath-ai/blob/main/screenshots/Screenshot%202026-05-16%20151712.png)

</div>

---

## 📸 Screenshots

> **Note:** Add your screenshots inside a `/screenshots` folder in the root of the repo.

| Login Page | Learn Page |
|:---:|:---:|
| ![Login](https://github.com/Adarsh73111/devpath-ai/blob/main/screenshots/Screenshot%202026-05-16%20143539.png) | ![Learn](https://github.com/Adarsh73111/devpath-ai/blob/main/screenshots/Screenshot%202026-05-16%20143603.png) |

| Quiz Mode | Progress Dashboard |
|:---:|:---:|
| ![Quiz](https://github.com/Adarsh73111/devpath-ai/blob/main/screenshots/Screenshot%202026-05-16%20143903.png?raw=true) | ![Progress](https://github.com/Adarsh73111/devpath-ai/blob/main/screenshots/Screenshot%202026-05-16%20143928.png?raw=true) |

---

## ✨ Features

- 🧠 **AI Explanations** — Type any topic (React Hooks, TypeScript Generics, REST APIs) and get a clear, structured explanation at beginner, intermediate, or advanced level
- 📝 **Auto Quiz Generator** — AI generates 5 multiple-choice questions on any topic to test your understanding
- 💡 **Smart Suggestions** — Based on what you've studied, the AI recommends what to learn next
- 📊 **Real Progress Tracking** — Every topic you study is saved to your personal dashboard
- 🔐 **Secure Auth** — JWT-based authentication with bcrypt password hashing
- ☁️ **Cloud Native** — Built entirely on AWS Free Tier (DynamoDB + EC2 + S3)

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **TypeScript + Node.js** | Server language |
| **Express.js** | REST API framework |
| **AWS DynamoDB** | Database (NoSQL) |
| **JWT + bcryptjs** | Authentication & security |
| **Groq API (Llama 3.3 70B)** | AI brain |

### Frontend
| Technology | Purpose |
|---|---|
| **React 18 + TypeScript** | UI framework |
| **Vite** | Build tool |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP client |

### Infrastructure
| Service | Purpose | Cost |
|---|---|---|
| **AWS EC2 t3.micro** | Backend hosting | Free tier |
| **AWS DynamoDB** | Database | Free tier |
| **AWS S3** | Frontend hosting | Free tier |
| **GitHub Codespaces** | Development environment | Free 120hr/mo |

---

## 🚀 Live Demo

> 🌐 Frontend: `http://your-s3-url.s3-website.ap-south-1.amazonaws.com`
>
> 🔌 API Health: `http://your-ec2-ip:3000/health`

**To try it out:**
1. Click the live demo link above
2. Sign up with any email and password
3. Type a topic like `"TypeScript Generics"` and click **Explain**
4. Take the quiz, check your progress!

---

## ⚡ Quick Start

### Prerequisites

Make sure you have these installed on your machine:

```bash
node --version   # v18 or higher
npm --version    # v8 or higher
git --version    # any recent version
```

You'll also need:
- A free [Groq API key](https://console.groq.com) — for AI features
- An [AWS account](https://aws.amazon.com/free) — for DynamoDB (free tier)

---

### 1. Clone the Repository

```bash
git clone https://github.com/Adarsh73111/devpath-ai.git
cd devpath-ai
```

---

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
# Server
PORT=3000
NODE_ENV=development

# JWT Secret — change this to any long random string
JWT_SECRET=your-super-secret-jwt-key-here

# AWS Configuration
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key

# Groq AI API Key (free at console.groq.com)
GROQ_API_KEY=your-groq-api-key
```

---

### 3. Create DynamoDB Tables

Make sure your AWS CLI is configured (`aws configure`), then run:

```bash
# Users table
aws dynamodb create-table \
  --table-name devpath-users \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1

# Sessions table
aws dynamodb create-table \
  --table-name devpath-sessions \
  --attribute-definitions AttributeName=id,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1

# Progress table
aws dynamodb create-table \
  --table-name devpath-progress \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1

# Add email index to users table
aws dynamodb update-table \
  --table-name devpath-users \
  --attribute-definitions AttributeName=email,AttributeType=S \
  --global-secondary-index-updates \
  '[{"Create":{"IndexName":"email-index","KeySchema":[{"AttributeName":"email","KeyType":"HASH"}],"Projection":{"ProjectionType":"ALL"}}}]' \
  --region ap-south-1
```

---

### 4. Install & Run Backend

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Backend will be running at `http://localhost:3000`

Test it:
```bash
curl http://localhost:3000/health
```

---

### 5. Install & Run Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend will be running at `http://localhost:5173`

Open your browser and go to `http://localhost:5173` — you should see the DevPath AI login screen!

---

## 🐳 Docker Setup

The easiest way to run DevPath AI locally — no Node.js installation needed.

### 1. Create a `Dockerfile` in the root:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

### 2. Create a `docker-compose.yml`:

```yaml
version: '3.8'

services:
  backend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - PORT=3000
      - NODE_ENV=production
      - JWT_SECRET=${JWT_SECRET}
      - AWS_REGION=${AWS_REGION}
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
      - GROQ_API_KEY=${GROQ_API_KEY}
    env_file:
      - .env

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile
    ports:
      - "5173:80"
    depends_on:
      - backend
```

### 3. Create `client/Dockerfile`:

```dockerfile
FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 4. Run with Docker Compose:

```bash
# Make sure your .env file is filled in
docker-compose up --build
```

Visit `http://localhost:5173` — everything running locally, no AWS needed for the servers!

> **Note:** You still need AWS DynamoDB for the database. Use AWS Free Tier or set up [DynamoDB Local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.html) for fully offline development.

---

## ☁️ AWS Deployment Guide

Deploy your own instance of DevPath AI on AWS Free Tier.

### Step 1 — Create IAM User

Go to AWS Console → IAM → Users → Create user with these policies:
- `AmazonDynamoDBFullAccess`
- `AmazonS3FullAccess`
- `AWSLambda_FullAccess`
- `AmazonEC2FullAccess`

Save your Access Key ID and Secret Access Key.

### Step 2 — Set Up DynamoDB

Follow [Step 3 in Quick Start](#3-create-dynamodb-tables) above.

### Step 3 — Launch EC2 Instance

```bash
# Configure AWS CLI
aws configure

# Create key pair
aws ec2 create-key-pair \
  --key-name devpath-key \
  --query 'KeyMaterial' \
  --output text \
  --region ap-south-1 > devpath-key.pem
chmod 400 devpath-key.pem

# Create security group
aws ec2 create-security-group \
  --group-name devpath-sg \
  --description "DevPath AI" \
  --region ap-south-1

# Open ports
aws ec2 authorize-security-group-ingress \
  --group-name devpath-sg \
  --protocol tcp --port 22 --cidr 0.0.0.0/0 \
  --region ap-south-1

aws ec2 authorize-security-group-ingress \
  --group-name devpath-sg \
  --protocol tcp --port 3000 --cidr 0.0.0.0/0 \
  --region ap-south-1

# Launch instance
aws ec2 run-instances \
  --image-id ami-0f58b397bc5c1f2e8 \
  --instance-type t3.micro \
  --key-name devpath-key \
  --security-groups devpath-sg \
  --region ap-south-1 \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=devpath-backend}]'
```

### Step 4 — Deploy Backend to EC2

```bash
# SSH into your instance
ssh -i devpath-key.pem ubuntu@YOUR_EC2_IP

# Inside EC2
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs git
sudo npm install -g pm2

git clone https://github.com/Adarsh73111/devpath-ai.git
cd devpath-ai
npm install

# Create .env with your values
nano .env

npm run build
pm2 start npm --name "devpath-api" -- start
pm2 save
```

### Step 5 — Deploy Frontend to S3

```bash
# Update the API URL in client/src/api.ts to your EC2 IP
# Then build and deploy

cd client && npm run build && cd ..

aws s3 mb s3://your-unique-bucket-name --region ap-south-1
aws s3api delete-public-access-block --bucket your-unique-bucket-name
aws s3api put-bucket-policy --bucket your-unique-bucket-name --policy '{
  "Version": "2012-10-17",
  "Statement": [{"Effect":"Allow","Principal":"*","Action":"s3:GetObject","Resource":"arn:aws:s3:::your-unique-bucket-name/*"}]
}'
aws s3 website s3://your-unique-bucket-name \
  --index-document index.html \
  --error-document index.html
aws s3 sync client/dist/ s3://your-unique-bucket-name --region ap-south-1
```

Your app is live at:
```
http://your-unique-bucket-name.s3-website.ap-south-1.amazonaws.com
```

---

## 📁 Project Structure

```
devpath-ai/
├── src/                        # Backend (Express + TypeScript)
│   ├── config/
│   │   └── database.ts         # DynamoDB connection
│   ├── controllers/
│   │   ├── auth.ts             # Signup/login logic
│   │   └── learn.ts            # AI features logic
│   ├── middleware/
│   │   └── auth.ts             # JWT authentication
│   ├── models/
│   │   └── types.ts            # TypeScript interfaces
│   ├── routes/
│   │   ├── auth.ts             # Auth routes
│   │   └── learn.ts            # Learn routes
│   ├── services/
│   │   ├── ai.ts               # Groq AI integration
│   │   └── auth.ts             # Auth business logic
│   ├── utils/
│   │   └── response.ts         # API response helpers
│   └── index.ts                # Express server entry point
│
├── client/                     # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth.tsx        # Login/Signup page
│   │   │   ├── Learn.tsx       # Main learning page
│   │   │   ├── Quiz.tsx        # Quiz page
│   │   │   └── Progress.tsx    # Progress dashboard
│   │   ├── api.ts              # Axios API client
│   │   ├── App.tsx             # Router setup
│   │   └── index.css           # Global styles
│   └── vite.config.ts
│
├── .env.example                # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔌 API Reference

### Auth Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/signup` | Create a new account |
| `POST` | `/api/auth/login` | Login and get JWT token |

**Signup:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"you@example.com","password":"yourpassword"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"yourpassword"}'
```

### Learn Endpoints

> All learn endpoints accept an optional `Authorization: Bearer <token>` header for progress tracking.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/learn/topic` | Get AI explanation for a topic |
| `POST` | `/api/learn/quiz` | Generate a quiz on a topic |
| `POST` | `/api/learn/suggest` | Get AI topic suggestions |
| `GET` | `/api/learn/progress` | Get your learning progress |

**Explain a topic:**
```bash
curl -X POST http://localhost:3000/api/learn/topic \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"topic":"TypeScript Generics","difficulty":"beginner"}'
```

**Generate a quiz:**
```bash
curl -X POST http://localhost:3000/api/learn/quiz \
  -H "Content-Type: application/json" \
  -d '{"topic":"React Hooks"}'
```

**Get suggestions:**
```bash
curl -X POST http://localhost:3000/api/learn/suggest \
  -H "Content-Type: application/json" \
  -d '{"studiedTopics":["TypeScript","React","Node.js"]}'
```

---

## 🔑 Environment Variables

Create a `.env` file based on `.env.example`:

| Variable | Description | Required |
|---|---|---|
| `PORT` | Server port (default: 3000) | No |
| `NODE_ENV` | `development` or `production` | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `AWS_REGION` | AWS region (e.g. `ap-south-1`) | Yes |
| `AWS_ACCESS_KEY_ID` | AWS IAM access key | Yes |
| `AWS_SECRET_ACCESS_KEY` | AWS IAM secret key | Yes |
| `GROQ_API_KEY` | Groq API key (free at console.groq.com) | Yes |

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/devpath-ai.git`
3. **Create** a branch: `git checkout -b feature/your-feature-name`
4. **Make** your changes
5. **Commit**: `git commit -m "feat: add your feature"`
6. **Push**: `git push origin feature/your-feature-name`
7. **Open** a Pull Request

### Ideas for contributions
- 🌙 Dark/Light mode toggle
- 📧 Weekly learning summary emails (AWS SES)
- 🏆 Leaderboard and streak system
- 📱 Mobile app (React Native)
- 🔖 Save favourite explanations
- 🌍 Multi-language support

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for personal or commercial use.

---

## 👨‍💻 Author

**Adarsh Misra**

- GitHub: [@Adarsh73111](https://github.com/Adarsh73111)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/adarsh-misra-57025b344/)

---

## ⭐ Show Your Support

If this project helped you learn something new, please consider giving it a **star** ⭐ on GitHub — it means a lot and helps others discover it!

---

<div align="center">

Built with ❤️ by a B.E. student, for every developer on their learning journey.

**[⬆ Back to top](#-devpath-ai)**

</div>
