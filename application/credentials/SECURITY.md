## Purpose
This file outlines procedures for securely connecting to instance via SSH, connecting to the PostgreSQL database, connecting/using any API keys, and other sensitive information within the project.


****NOTE******
---

### 0. MileStone 2 Specific Instructions
To test VP and see the VP, the instance website won't work since it crashed due to overusage of resources:
To see VP turn on both frontend (Next js) and backend (fastApi) server. 

1) cd into application/Documents/grocery_genie folder
2) Type: npm install
    If facing any errors, type npm install react-day-picker@9.6.4 date-fns@^2.28.0 --legacy-peer-deps
    or u can type npm install --force
3) Again type npm install and now the frontend is ready to run.
4) Type npm run dev and frontend aka the website will start running on localhost:3000

5) now cd into application folder
6) type: source venv/bin/activate
    if missing: type python3 -m venv venv 
    Install: pip install fastapi uvicorn passlib pydantic sqlalchemy pyjwt python-jose
7) To start server type: uvicron main:app --reload and the server will start running on port 8000 

8) Now u can test the website by signing up, logging in, or simply checking get, put, head, and other request/responses. (***NOTE***: TO see the table value or if they populated, follow step 2 below)

### 1. SSH Access
- **Key Management**  
  - Keep private keys on your local machine, never within the repository.  
  - Use `.gitignore` so key files don't get pushed to the github.

- **Establishing SSH Connections**  
    This google drive link, is the pem key. Please download it, and from the directory
    it's downloaded pls enter the commannd below

    Pem Key:
    https://drive.google.com/file/d/1mfkTY-lCQgWTTz_Mi6oUI-vrVWfJPdyh/view?usp=sharing

  - In your command terminal type:
    ```
    ssh -i team6pemkey.pem ubuntu@54.67.24.78
    ```

    Note if issues with permission arise enter this command and then try the command above again:
    ```
    chmod 400 team6pemkey.pem
    ```

    Note this is not required for you to know to connect to instance(additional information)
      1)  ssh is set on port 22, so the teamlead must have inbound rules set at port 22
      2)  the team6pemkey.pem is a secret pem key that allows the connection to the instance
      3)  ubuntu is the os the team decided for the project
      4)  everything after the @ is the ipV4 DNS
    
    After typing this command into terminal, type: Yes (and you instance is connected)    
    
    *Note to work on project, git clone the repo in the ubuntu box, and use terminal for necessary changes*

- **Troubleshooting**  
  - Verify settings, file permissions, and user credentials.

---

### 2. Database Connection
- **SSH Database Connection Method**

Database URL: postgresql://grocery_user:12341234@ec2-54.67.24.78.us-west-1.compute.amazonaws.com/grocery_genie_db

1) Make sure you have the key file named:
    team6pemkey.pem

2) Use this command to connect to the EC2 instance:
    ssh -i team6pemkey.pem ubuntu@54.67.24.78

(The path is where your key.pem is saved).

3) Use this command to connect to the Database:
    psql -h localhost -U your_username -d grocery_genie_db
    Enter password: 12341234

- **Pgadmin4 Database Connection Method**

1) Create a New Server
    Right-click "Servers" → Click "Create" > "Server"
2) Enter Connection Info
    General Tab:
      Name: GroceryGenie db
    Connection Tab:
      Host name/address: ec2-54.67.24.78.us-west-1.compute.amazonaws.com
      Port: 5432
      Username: grocery_user
      Password: 12341234
3) Check Save Password
4) Click Save
    You should now see the server in the left panel.
    Expand it → Databases → grocery_genie_db → Schemas → Tables
---


### 4. API Keys and Secrets Management
- **Environment Variables**  
  - Not required at this point of the project (Only About us Page for now)
  - Define secrets in `.env` files, which MUST never be committed to github.  
  - For example:
    ```
    API_KEY="KEY_HERE"
    openai="OpenAI API Key"
    google_batch_api_key="Google Batch API Key"
    ```


---

### 5. Security Policies

#### Access Control
- **Roles and Permissions**  
  - **Developer**: Read-only permissions pre production.  
  - **Admin/CTO**: Authority to modify, create, and delete secrets in production environment.

#### Key Rotation

- **API Keys**  
  - Replace any compromised or exposed keys immediately and rotate keys as needed.

- **Database Credentials**  
  - Update passwords and record changes.

#### Incident Reporting
- **Detection**  
  - Employ monitoring tools to log detections.

- **Immediate Response**  
  - Inform `rpandit@sfsu.edu` or the CTO as soon as a breach is suspected.  
  - Immediately change compromised credentials.
