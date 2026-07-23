# 📸 AWS Serverless Image Upload Application

This project is a simple serverless image upload application built using AWS. Users can upload images through a web interface, and the images are stored in Amazon S3. Image details such as the image ID and upload time are stored in Amazon DynamoDB. The backend is powered by AWS Lambda and accessed through Amazon API Gateway.

---

## 🚀 Features

- Upload images from a web browser
- Store images securely in Amazon S3
- Save image metadata in Amazon DynamoDB
- Serverless backend using AWS Lambda
- REST API with Amazon API Gateway
- Simple and responsive user interface

---

## 🛠️ Technologies Used

- AWS Lambda
- Amazon API Gateway
- Amazon S3
- Amazon DynamoDB
- IAM
- JavaScript (Node.js)
- HTML
- CSS

---

## 📂 Project Structure

```text
aws-serverless-image-upload/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

---

## 🏗️ Project Workflow

1. The user selects an image from the web page.
2. The image is converted into Base64 format.
3. The request is sent to Amazon API Gateway.
4. AWS Lambda processes the request.
5. The image is uploaded to Amazon S3.
6. Image information is stored in Amazon DynamoDB.
7. A success message is displayed to the user.

---


## ⚙️ How to Run

### Clone the repository

```bash
git clone https://github.com/Sudarshanneel/aws-serverless-image-upload.git
```

### Install backend dependencies

```bash
cd backend
npm install
```

### Deploy the backend

- Create an AWS Lambda function.
- Connect it with Amazon API Gateway.
- Create an S3 bucket and DynamoDB table.
- Configure the required IAM permissions.

### Run the frontend

Open the `frontend/index.html` file using Live Server in VS Code.

---

## 📌 AWS Services Used

- Amazon S3
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- IAM

---

## 👨‍💻 Author

**Sudarshan Neel**

GitHub:https://github.com/Sudarshanneel


---

⭐ If you found this project useful, consider giving it a star!
