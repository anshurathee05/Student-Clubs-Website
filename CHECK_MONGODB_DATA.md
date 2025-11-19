# How to Check Your Data in MongoDB Atlas

Since your server shows "Student created successfully" but you don't see it in MongoDB Atlas, follow these steps:

## Step-by-Step Instructions

### 1. Verify You're Looking in the Right Place

1. **Log in to MongoDB Atlas** (https://cloud.mongodb.com)
2. **Click "Browse Collections"** (on the left sidebar)
3. **Select your cluster** (the one you're using for the connection)
4. **Check the database name:**
   - Your connection string should have `/bmu-clubs` in it
   - Look for a database called `bmu-clubs`
   - If you see a different database name, that's where your data is

### 2. Check Database Name in Connection String

Your `.env` file should have:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bmu-clubs?retryWrites=true&w=majority
```

**Important:** The `/bmu-clubs` part is the database name.

If your connection string doesn't have a database name (ends with `/` or `?`), MongoDB will use a default database. Check:
- Default database (usually `test`)
- Or create the database by using a collection name

### 3. Look for the `students` Collection

Once you're in the correct database:
1. You should see a collection called `students`
2. If you don't see it:
   - Click the refresh button
   - Or click "Add My Own Data" and create a collection
   - MongoDB Atlas might not show empty collections, but if you see the ObjectId in logs, data exists

### 4. Verify Data Using Atlas Search

1. In MongoDB Atlas, go to **"Browse Collections"**
2. Select your cluster
3. If you see `bmu-clubs` database, click on it
4. Look for `students` collection
5. Click on `students` to see all documents
6. You should see your student document with:
   - `_id`: `691da626d84d42bee93f64ad` (or similar)
   - `firstName`, `lastName`, `email`, `studentId`, etc.

### 5. Check All Databases

Sometimes data might be saved to a different database:

1. In Atlas, click "Browse Collections"
2. Click on the database dropdown (shows current database)
3. Check ALL databases listed:
   - `bmu-clubs` (your intended database)
   - `test` (default database)
   - Any other databases

### 6. Use MongoDB Shell/Compass to Verify

If you have MongoDB Compass installed:
1. Connect using your Atlas connection string
2. Browse all databases
3. Check each database for `students` collection

Or use MongoDB Shell:
```bash
mongosh "your-connection-string"
use bmu-clubs
db.students.find()
```

### 7. Common Issues

#### Issue: Database name mismatch
**Solution:**
- Your connection string might have the database name wrong
- Check your `.env` file
- Make sure it has `/bmu-clubs` before the `?`

#### Issue: Looking at wrong cluster
**Solution:**
- Make sure you're looking at the same cluster used in your connection string
- Connection string has: `cluster0.xxxxx.mongodb.net`
- Check that the `xxxxx` matches your cluster name

#### Issue: Collection not showing
**Solution:**
- Refresh the page in Atlas
- Collections might not show until there's data
- Since you have an ObjectId, data exists - try refreshing

#### Issue: Data in different database
**Solution:**
- If your connection string doesn't specify a database name
- Data might be in `test` database
- Check all databases in your cluster

## Quick Test

After creating a student, check your server console. You should now see:
```
Student saved to database: bmu-clubs
Student data: { _id: ..., firstName: ..., email: ... }
```

This tells you exactly which database the data was saved to.

## Still Can't Find It?

1. **Copy the exact connection string** from your `.env` file (hide password)
2. **Check server console** for the database name it's using
3. **List all databases** in MongoDB Atlas and check each one
4. **Check MongoDB Atlas logs** for any errors

The fact that you're getting an ObjectId means the data IS being saved. You just need to find where it's being saved!

