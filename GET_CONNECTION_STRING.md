# How to Get Your MongoDB Atlas Connection String

## Step-by-Step Instructions

### Step 1: Log in to MongoDB Atlas
1. Go to https://cloud.mongodb.com
2. Log in with your account

### Step 2: Create or Select Your Cluster
1. If you haven't created a cluster yet:
   - Click **"Build a Database"** or **"Create"**
   - Choose **"M0 FREE"** (Free tier)
   - Choose a cloud provider and region (closest to you)
   - Click **"Create"**
   - Wait 1-3 minutes for the cluster to be created

2. If you already have a cluster, select it from the dashboard

### Step 3: Set Up Database User
1. In the left sidebar, click **"Database Access"**
2. If you don't have a user yet, click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Enter:
   - **Username**: Create a username (e.g., `admin`, `bmuuser`, etc.)
   - **Password**: Create a strong password (save it somewhere safe!)
5. Set user privileges to **"Atlas admin"** or **"Read and write to any database"**
6. Click **"Add User"**

### Step 4: Set Up Network Access
1. In the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"**
   - This adds `0.0.0.0/0` to the whitelist
   - Click **"Confirm"**
4. ⚠️ **Note**: For production, use specific IP addresses for security

### Step 5: Get Your Connection String
1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** as the driver (version doesn't matter)
5. You'll see a connection string like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. **Copy this connection string**

### Step 6: Update Your .env File

**Important:** You need to:
1. Replace `<username>` with your actual database username
2. Replace `<password>` with your actual database password
3. Add your database name (`bmu-clubs`) before the `?` symbol

**Example:**
If your connection string from Atlas is:
```
mongodb+srv://myuser:mypass@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority
```

Your `.env` file should be:
```
PORT=3000
MONGODB_URI=mongodb+srv://myuser:mypass@cluster0.abc123.mongodb.net/bmu-clubs?retryWrites=true&w=majority
```

**Notice:** 
- Username: `myuser` (no `<` and `>`)
- Password: `mypass` (no `<` and `>`)
- Cluster: `cluster0.abc123` (your actual cluster name, NOT `xxxxx`)
- Added `/bmu-clubs` before the `?` (this is the database name)

### Step 7: URL Encode Your Password (If Needed)

If your password contains special characters, you MUST encode them:

| Character | Encoded |
|-----------|---------|
| `@` | `%40` |
| `#` | `%23` |
| `$` | `%24` |
| `%` | `%25` |
| `&` | `%26` |
| `:` | `%3A` |
| `/` | `%2F` |
| `?` | `%3F` |
| `=` | `%3D` |

**Example:**
- Password: `MyP@ss#123`
- Encoded: `MyP%40ss%23123`
- Connection string: `mongodb+srv://myuser:MyP%40ss%23123@cluster0.abc123.mongodb.net/bmu-clubs?retryWrites=true&w=majority`

### Step 8: Restart Your Server

After updating your `.env` file:
1. Stop your server (Ctrl+C in terminal)
2. Start it again:
   ```bash
   npm run dev
   ```

### Step 9: Verify Connection

You should see:
```
MongoDB Connected
```

If you still see an error, check:
- ✅ Your cluster is fully deployed (not still creating)
- ✅ Your username and password are correct
- ✅ Your IP address is whitelisted in Network Access
- ✅ Special characters in password are URL encoded
- ✅ You added `/bmu-clubs` before the `?` in the connection string
- ✅ There are no extra spaces in your `.env` file

## Quick Checklist

- [ ] Cluster created and deployed
- [ ] Database user created (username and password saved)
- [ ] Network Access set to allow from anywhere (0.0.0.0/0)
- [ ] Connection string copied from Atlas
- [ ] Username and password replaced (no `<` and `>`)
- [ ] Database name `/bmu-clubs` added before `?`
- [ ] Special characters in password are URL encoded
- [ ] `.env` file saved correctly
- [ ] Server restarted

## Common Mistakes

1. ❌ Using placeholder `cluster0.xxxxx` - must use your actual cluster name
2. ❌ Leaving `<username>` and `<password>` as is - must replace with actual values
3. ❌ Forgetting to add database name `/bmu-clubs` before the `?`
4. ❌ Not URL encoding special characters in password
5. ❌ IP address not whitelisted in Network Access
6. ❌ Cluster still creating (wait until it's deployed)

