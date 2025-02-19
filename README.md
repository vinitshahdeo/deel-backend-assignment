![](https://upload.wikimedia.org/wikipedia/commons/6/6f/Deel_Logo.png)

# Deel Assignment Submission

This repository contains the Deel backend take-home assignment solution described in [TASK.md](./TASK.md).

## 📋 Prerequisite

This requires Node `v20.9.0` or above.

> **Note**: If you use `nvm`, you can easily switch to the required Node.js version by running:

```bash
nvm use
```

## 🏁 Getting Started

1. Install dependencies: `npm install`
2. Run `npm run seed` to seed the local SQLite database.
   - **Warning: This will drop the database if it exists**.
   - The database will be stored in a local file named `database.sqlite3`.
3. Run `npm start` - this will start the server at default port: `3001`

## 📬 Postman Collection

You can use the [provided link](https://restless-rocket-22186.postman.co/workspace/Deel~9c12acc4-a7c0-4a0c-b756-854325215876/collection/6178851-305be6be-2ab7-493e-817b-955e095378e9?action=share&creator=6178851) to import the Postman collection directly, or you can import it manually. The Postman collection file is available in the `.postman` directory. 

> Click on `Run In Postman` to import into Postman quickly.

[<img src="https://run.pstmn.io/button.svg" alt="Run In Postman" style="width: 128px; height: 32px;">](https://god.gw.postman.com/run-collection/6178851-305be6be-2ab7-493e-817b-955e095378e9?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D6178851-305be6be-2ab7-493e-817b-955e095378e9%26entityType%3Dcollection%26workspaceId%3D9c12acc4-a7c0-4a0c-b756-854325215876)

![Postman Collection Screenshot](assets/postman.png)

## 📁 Directory Structure

```bash
├──📁 src
│	├──📄 app.js
│	├──📄 server.js
│	├──📁 utils
│	│	├──📄 index.js
│	├──📁 services
│	│	├──📄 admin.service.js
│	│	├──📄 balances.service.js
│	│	├──📄 contracts.service.js
│	│	├──📄 jobs.service.js
│	├──📁 schemas
│	│	├──📄 admin.schema.js
│	│	├──📄 balances.schema.js
│	│	├──📄 contracts.schema.js
│	│	├──📄 jobs.schema.js
│	├──📁 routes
│	│	├──📄 admin.routes.js
│	│	├──📄 balances.routes.js
│	│	├──📄 contracts.routes.js
│	│	├──📄 jobs.routes.js
│	├──📁 models
│	│	├──📄 contract.js
│	│	├──📄 index.js
│	│	├──📄 job.js
│	│	├──📄 profile.js
│	├──📁 middleware
│	│	├──📄 errorHandler.js
│	│	├──📄 getProfile.js
│	│	├──📄 validateSchema.js
│	├──📁 errors
│	│	├──📄 base.error.js
│	│	├──📄 forbidden.error.js
│	│	├──📄 notFound.error.js
│	│	├──📄 unauthorized.error.js
│	│	├──📄 unprocessableEntity.error.js
│	│	├──📄 validation.error.js
│	├──📁 enums
│	│	├──📄 contract.js
│	│	├──📄 profile.js
│	├──📁 controllers
│	│	├──📄 admin.controller.js
│	│	├──📄 balances.controller.js
│	│	├──📄 contracts.controller.js
│	│	├──📄 jobs.controller.js
│	├──📁 constants
│	│	├──📄 index.js
│	├──📁 config
│	│	├──📄 db.js
```

## 📊 Data Models

All models are defined in `src/models` directory.

### Profile

- A profile can be either a `client` or a `contractor`.  
- Clients create contracts with contractors, while contractors perform jobs for clients and get paid.  
- Each profile has a balance property.

### Contract

- A contract exists between a client and a contractor.  
- Contracts have 3 statuses:
  - `new`, 
  - `in_progress`
  - `terminated`.  
- Contracts are considered active only when in the `in_progress` status.  
- Contracts group jobs within them.

### Job

- Contractors get paid for jobs performed under a certain contract by clients.

## 🧪 Testing

```bash
├──📁 test
│	├──📁 services
│	│	├──📄 admin.service.test.js
│	│	├──📄 balances.service.test.js
│	│	├──📄 contracts.service.test.js
│	│	├──📄 jobs.service.test.js
```

Tests are written using **Jest** and can be found inside `/tests` folder To run all tests, use the following command:

```bash
npm test
```

**Note**: To run tests with a coverage report, use the following command:

```bash
npm run test:cov
```

![Test Coverage](assets/coverage.png)

## 📡 API Endpoints

Below is a list of the implemented APIs:

1. **_GET_** `/contracts/:id` - Returns the contract only if it belongs to the profile making the request.

2. **_GET_** `/contracts` - Returns a list of contracts belonging to a user (client or contractor). The list should only contain non-terminated contracts.

3. **_GET_** `/jobs/unpaid` - Get all unpaid jobs for a user (**_either_** a client or contractor), but only for **_active contracts_**.

4. **_POST_** `/jobs/:job_id/pay` - Pay for a job. A client can only pay if their balance is greater than or equal to the amount due. The payment amount should be moved from the client's balance to the contractor's balance.

5. **_POST_** `/balances/deposit/:userId` - Deposit money into a client's balance. A client cannot deposit more than 25% of the total of jobs to pay at the time of deposit.

6. **_GET_** `/admin/best-profession?start=<date>&end=<date>` - Returns the profession that earned the most money (sum of jobs paid) for any contractor who worked within the specified time range.

7. **_GET_** `/admin/best-clients?start=<date>&end=<date>&limit=<integer>` - Returns the clients who paid the most for jobs within the specified time period. The `limit` query parameter should be applied, and the default limit is 2.

```json
[
    {
        "id": 1,
        "fullName": "Reece Moyer",
        "paid" : 100.3
    },
    {
        "id": 200,
        "fullName": "Debora Martin",
        "paid" : 99
    },
    {
        "id": 22,
        "fullName": "Debora Martin",
        "paid" : 21
    }
]
```

## 📝 Technical Notes

- The server is running with [nodemon](https://nodemon.io/), which will automatically restart whenever you modify and save a file.
- There are minor improvements made in the existing `getProfile` middleware.
- **ESLint** is used for code formatting. Run `npm run lint` to check for linting issues. The rules are configured in `.eslintrc.js` and extend **Airbnb's** rules.
- Used **Joi** for input validation due to its comprehensive features and ease of use. However, custom in-house validation could be implemented to reduce the build size if necessary.
- A [Postman collection](https://restless-rocket-22186.postman.co/workspace/Deel~9c12acc4-a7c0-4a0c-b756-854325215876/collection/6178851-305be6be-2ab7-493e-817b-955e095378e9?action=share&creator=6178851) has been added, which includes a list of APIs along with examples of various responses such as 403 (Forbidden), 404 (Not Found), 422 (Unprocessable Entity), and more.

## 🚀 Improvements

For a list of potential improvements that could be made if time permits, refer to the [TODO.md](./TODO.md) file.

## 👤 Author

[Vinit Shahdeo](https://github.com/vinitshahdeo)
