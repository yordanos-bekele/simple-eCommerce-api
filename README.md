# 🛒 Simple E-Commerce API

A backend API built with [NestJS](https://nestjs.com/) and [TypeORM](https://typeorm.io/) for managing products, users, and transactions. 

---

## 🚀 Tech Stack
- [NestJS](https://nestjs.com/) (TypeScript)
- [TypeORM](https://typeorm.io/) (PostgreSQL)
- [Jest](https://jestjs.io/) (Testing)
- [Swagger](https://swagger.io/) (API Documentation)
- [Docker] (https://docs.docker.com/) (containerization)

---

## ⚙️ Setup & Run

1. Clone repo
```bash
git clone https://github.com/yordanosbekele/simple-ecommerce-api.git
cd simple-ecommerce-api
```

2. Build and start containers (first time or after changes to Dockerfile):
```bash
sudo docker-compose up --build
```
3. Start containers without rebuilding:
```bash
sudo docker-compose up
```

4. setup environment
create .env file and i have created .env.example to reference environment variables

5. Run migration
I make the synchronize: true so no need to migrate manually

6. Stop and remove containers:
```bash
sudo docker-compose down
```

## Testing 
```bash
npm run start
npm run test
```
for testing their is a mocked db so no need to start the docker to test
based on the test product service and product controller will pass the test as i want to show you the testing in this to classes

## Api Docs
swagger available at:
http://localhost:3000/api/docs

example endpoints

products
- POST /api/products  #add a product
- PUT /api/products/adjust #update a product
- GET /api/products/status/1 #get a product how much is in the stock

users
- POST /api/users #add a user

transactions
- GET /transactions




