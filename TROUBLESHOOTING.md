# Troubleshooting Guide

## Signup Not Saving to MongoDB

If you're experiencing issues where signup doesn't save data to MongoDB, follow these steps:

### 1. Check MongoDB Connection

First, verify your MongoDB connection is working:

**In your terminal/console, you should see:**
```
MongoDB Connected
```

**If you see an error instead:**
- Check your `.env` file has the correct connection string
- Verify your MongoDB Atlas cluster is running
- Check your IP address is whitelisted in MongoDB Atlas Network Access
- Make sure your username and password are correct

### 2. Check Server Logs

When you submit the signup form, check your server console for:

**Success messages:**
```
Attempting to create student: { email: '...', studentId: '...' }
Student created successfully: <student_id>
```

**Error messages:**
- If you see "Database connection unavailable", MongoDB is not connected
- If you see "MongoDB connection state: 0", MongoDB connection failed
- If you see validation errors, check your form data

### 3. Check Browser Console

Open browser Developer Tools (F12) and check the Console tab:

**After clicking "Create Account":**
- You should see: `Student saved to localStorage: {...}`
- If you see errors, check the error message

**Check Network tab:**
- Go to Network tab in Developer Tools
- Submit the signup form
- Find the request to `/api/students/signup`
- Check the Response:
  - Status should be `201` (success)
  - Response should contain `{ "message": "Student created successfully", "student": {...} }`
  - If status is `503`, MongoDB is not connected
  - If status is `400`, check the error message in the response

### 4. Verify Data in MongoDB Atlas

1. Log in to MongoDB Atlas
2. Click "Browse Collections"
3. Select your cluster and database (`bmu-clubs`)
4. You should see a `students` collection
5. Click on it to see all saved students

If you don't see any data:
- Check the connection string in your `.env` file
- Verify the database name matches (`bmu-clubs`)
- Make sure the signup was successful (check server logs)

### 5. Common Issues and Solutions

#### Issue: "Database connection unavailable"
**Solution:**
- Check your `.env` file has the correct `MONGODB_URI`
- Verify MongoDB Atlas cluster is running
- Check Network Access in Atlas (allow 0.0.0.0/0 for development)

#### Issue: Page refreshes but no data saved
**Possible causes:**
1. MongoDB connection failed (check server console)
2. Form validation failed (check browser console for errors)
3. Duplicate email/studentId (check error message)

**Solution:**
- Check server console for errors
- Check browser console for errors
- Try with a different email/studentId

#### Issue: Profile button doesn't appear
**Solution:**
- Check browser localStorage:
  - Open Developer Tools (F12)
  - Go to Application tab (Chrome) or Storage tab (Firefox)
  - Check Local Storage
  - Look for `currentStudent` key
- If it's not there, signup may have failed
- Try refreshing the page or logging out and signing up again

#### Issue: Profile page shows "No profile found"
**Solution:**
- Check localStorage has `currentStudent` data
- If not, try signing up again
- Clear browser cache and localStorage, then try again

### 6. Testing Steps

1. **Clear browser data:**
   - Open Developer Tools
   - Go to Application tab → Clear Storage
   - Clear all data

2. **Restart server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

3. **Check MongoDB connection:**
   - Should see "MongoDB Connected" in console

4. **Try signup:**
   - Fill out the form
   - Click "Create Account"
   - Check server console for success/error messages
   - Check browser console for any errors
   - Check Network tab for API response

5. **Verify in MongoDB Atlas:**
   - Log in to Atlas
   - Browse Collections
   - Check if student data appears

### 7. Getting Help

If you're still having issues:

1. **Check server console output:**
   - Copy the full error message
   - Look for "MongoDB Connection Error" or similar

2. **Check browser console:**
   - Copy any error messages
   - Check Network tab for failed requests

3. **Verify .env file:**
   - Make sure it's in the project root
   - Make sure it has correct `MONGODB_URI`
   - Don't commit it to git (it's in .gitignore)

4. **Check MongoDB Atlas:**
   - Cluster is deployed and running
   - Database user exists and has correct permissions
   - Network Access allows your IP (0.0.0.0/0 for development)

