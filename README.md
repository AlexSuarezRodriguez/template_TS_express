# 🚀 Backend Project with Docker, Express, and TypeScript

<div align="center">

![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

<p align="center">
  <a href="https://github.com/yourusername">
    <img src="https://img.shields.io/badge/Developed%20by-Alexander%20Suarez%20Rodriguez-blue?style=for-the-badge" alt="Developer">
  </a>
</p>

</div>

This project is a backend with a base template that uses modern technologies such as **Docker**, **Express**, **TypeScript**, and **Node.js**.

## 🛠️ Technologies Used

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg" width="40" height="40" alt="Docker"/>
        <br>Docker
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" width="40" height="40" alt="Express.js"/>
        <br>Express.js
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" width="40" height="40" alt="TypeScript"/>
        <br>TypeScript
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="40" height="40" alt="Node.js"/>
        <br>Node.js
      </td>
    </tr>
  </table>
</div>

- 🐳 **Docker**: Simplifies container creation and management
- 🚂 **Express.js**: Minimalist web framework for Node.js
- 📘 **TypeScript**: JavaScript superset with static typing
- 💚 **Node.js**: JavaScript runtime environment
- 🔐 **dotenv**: Secure environment variable management
- 🎯 **Docker Compose**: Container orchestration
- 🌐 **REST API**: Structure for message management

## 🚀 Environment Setup

### 1. Clone the Repository

```bash
git clone <Host of Project GITLAB or GITHUB>
cd <NAME_project>
```

### 2. Create `.env` File

Create a `.env` file in the project root:

```plaintext
PORT=3005
```

### 3. Configure Docker

Verify Docker installation:

```bash
docker -v
docker-compose -v
```

### 4. Build and Start Containers

```bash
# Start containers
docker-compose up --build

# Stop containers
docker-compose down

# For local development (recommended)
# 1. Access the container
docker exec -it <container_name> bash

# 2. Start in development mode with hot-reload
pnpm dev
```

> 💡 **Note**: For local development, it is recommended to access the container and run the application in development mode. This enables features like hot-reload and better debug messages.

## 📁 Project Structure

```
/app
├── src
│   ├── api
│   │   ├── ping
│   │   │   ├── ping.controller.ts
│   │   └── index.ts
│   ├── constants
│   ├── routes
│   └── types
│   ├── app.ts              # Main configuration
│   ├── index.ts            # Entry point
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
└── tsconfig.json
```

## 🤝 Contributions

Want to contribute? Awesome!
- 🐛 Open an issue to report bugs
- 💡 Suggest new features
- 🔀 Create a pull request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.

---