# MongoDB Atlas Setup Instructions

## Getting Your MongoDB Connection String

1. **Log in to MongoDB Atlas** (https://cloud.mongodb.com)

2. **Create or Select Your Cluster**
   - If you haven't created a cluster, click "Build a Database" and create a free cluster
   - Wait for the cluster to be created (usually takes 1-3 minutes)

3. **Set Up Database Access**
   - Click "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter a username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Set Up Network Access**
   - Click "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Or add your specific IP address
   - Click "Confirm"

5. **Get Your Connection String**
   - Click "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (it will look like):
     ```
     mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

6. **Update Your .env File**
   - Create a `.env` file in your project root (if you haven't already)
   - Add your MongoDB connection string:
     ```
     PORT=3000
     MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/bmu-clubs?retryWrites=true&w=majority
     ```
   - Replace:
     - `your-username` with your database username
     - `your-password` with your database password (URL encode special characters like @, #, etc.)
     - `cluster0.xxxxx` with your actual cluster name
     - `bmu-clubs` is the database name (you can change this)

7. **URL Encoding Special Characters**
   If your password has special characters, encode them:
   - `@` becomes `%40`
   - `#` becomes `%23`
   - `%` becomes `%25`
   - `:` becomes `%3A`
   - `/` becomes `%2F`
   - `?` becomes `%3F`
   - `=` becomes `%3D`
   - `&` becomes `%26`

   Example:
   - Password: `MyP@ss#123`
   - Encoded: `MyP%40ss%23123`

8. **Restart Your Server**
   ```bash
   npm run dev
   ```

## Verifying Connection

Once you restart the server, you should see:
```
MongoDB Connected
```

If you see an error, check:
- Your username and password are correct
- Your IP address is allowed in Network Access
- Your connection string is properly formatted in the `.env` file
- The cluster is fully deployed (not still creating)

## Testing

1. Start your server:
   ```bash
   npm run dev
   ```

2. Navigate to http://localhost:3000

3. Click "Join Now - Sign Up" or go to http://localhost:3000/signup

4. Fill out the signup form and submit

5. Your profile should appear on the home page in the "Our Students" section!

