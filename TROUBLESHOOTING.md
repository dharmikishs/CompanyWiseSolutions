# Troubleshooting Guide

## 🚨 Common Issues and Solutions

### 1. "Company not found" Error

**Problem**: When clicking on a company, you see "Company not found" error.

**Solution**:
1. **Start the Backend Server**: The backend must be running for company data to load
   ```bash
   # Option 1: Use batch file
   start-backend.bat
   
   # Option 2: Use PowerShell
   .\start-backend.ps1
   
   # Option 3: Manual start
   cd server
   npm run dev
   ```

2. **Check Backend Status**: Ensure backend is running on http://localhost:5000
3. **Clear Browser Cache**: Hard refresh the page (Ctrl+F5)
4. **Check Console**: Look for API errors in browser developer tools

### 2. Frontend Not Loading

**Problem**: Frontend shows blank page or errors.

**Solution**:
1. **Install Dependencies**: Ensure all dependencies are installed
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start Frontend**: Run the frontend server
   ```bash
   npm start
   ```

3. **Check Port**: Ensure port 3000 is available
4. **Clear Cache**: Clear browser cache and cookies

### 3. Backend Connection Issues

**Problem**: Frontend can't connect to backend API.

**Solution**:
1. **Verify Backend is Running**: Check if backend is on http://localhost:5000
2. **Check CORS**: Ensure CORS is properly configured
3. **Check Network**: Verify no firewall blocking the connection
4. **Restart Servers**: Stop and restart both frontend and backend

### 4. Dependency Installation Errors

**Problem**: npm install fails with peer dependency warnings.

**Solution**:
1. **Use Legacy Peer Deps**: Always use the --legacy-peer-deps flag
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Clear npm Cache**: Clear npm cache and retry
   ```bash
   npm cache clean --force
   npm install --legacy-peer-deps
   ```

3. **Delete node_modules**: Remove and reinstall
   ```bash
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   ```

### 5. TypeScript Version Conflicts

**Problem**: TypeScript version conflicts during installation.

**Solution**:
1. **Check package.json**: Ensure TypeScript version is 4.9.5
2. **Force Install**: Use force flag if needed
   ```bash
   npm install --legacy-peer-deps --force
   ```

### 6. Port Already in Use

**Problem**: Port 3000 or 5000 is already in use.

**Solution**:
1. **Find Process**: Find what's using the port
   ```bash
   # Windows
   netstat -ano | findstr :3000
   netstat -ano | findstr :5000
   
   # Kill process by PID
   taskkill /PID <PID> /F
   ```

2. **Use Different Port**: Start with different port
   ```bash
   # Frontend
   PORT=3001 npm start
   
   # Backend
   PORT=5001 npm run dev
   ```

### 7. IDE Not Loading

**Problem**: Monaco Editor or IDE features not working.

**Solution**:
1. **Check Monaco Editor**: Ensure Monaco Editor is properly installed
2. **Browser Compatibility**: Use modern browsers (Chrome, Firefox, Safari, Edge)
3. **JavaScript Enabled**: Ensure JavaScript is enabled in browser
4. **Clear Cache**: Clear browser cache and reload

### 8. Authentication Issues

**Problem**: Login/Register not working.

**Solution**:
1. **Check Backend**: Ensure auth routes are working
2. **Check JWT**: Verify JWT secret is configured
3. **Clear Storage**: Clear localStorage and sessionStorage
4. **Check Network**: Verify API calls are reaching backend

### 9. Real-time Features Not Working

**Problem**: Socket.IO features (collaboration) not working.

**Solution**:
1. **Check Socket.IO**: Ensure Socket.IO is properly configured
2. **Check CORS**: Verify CORS allows WebSocket connections
3. **Firewall**: Ensure firewall allows WebSocket connections
4. **Browser Support**: Use modern browsers with WebSocket support

### 10. Performance Issues

**Problem**: Application is slow or unresponsive.

**Solution**:
1. **Check Resources**: Monitor CPU and memory usage
2. **Optimize Code**: Check for memory leaks or infinite loops
3. **Browser Extensions**: Disable browser extensions that might interfere
4. **Hardware**: Ensure sufficient RAM and CPU resources

## 🔧 Debugging Steps

### 1. Check Backend Logs
```bash
cd server
npm run dev
```
Look for error messages in the terminal.

### 2. Check Frontend Console
1. Open browser developer tools (F12)
2. Go to Console tab
3. Look for error messages or failed API calls

### 3. Check Network Tab
1. Open browser developer tools (F12)
2. Go to Network tab
3. Check if API calls are successful (200 status)
4. Look for failed requests (4xx or 5xx status)

### 4. Test API Endpoints
```bash
# Test if backend is running
curl http://localhost:5000/api/companies

# Test specific endpoint
curl http://localhost:5000/api/companies/Amazon
```

## 🛠️ Development Tools

### 1. Browser Developer Tools
- **Chrome DevTools**: Press F12 or right-click → Inspect
- **Firefox Developer Tools**: Press F12 or right-click → Inspect Element
- **Edge DevTools**: Press F12 or right-click → Inspect

### 2. Network Monitoring
- Use Network tab to monitor API calls
- Check request/response headers
- Verify CORS headers

### 3. Console Logging
```javascript
// Add console.log statements for debugging
console.log('Company data:', companyData);
console.error('Error:', error);
```

## 📞 Getting Help

If you're still experiencing issues:

1. **Check this guide**: Review all troubleshooting steps
2. **Search Issues**: Look for similar issues in the repository
3. **Create Issue**: Create a detailed issue report with:
   - Error messages
   - Steps to reproduce
   - Browser and OS information
   - Console logs

## 🎯 Quick Fixes

### Most Common Quick Fixes:
1. **Restart both servers** (frontend and backend)
2. **Clear browser cache** (Ctrl+F5)
3. **Use --legacy-peer-deps** for npm install
4. **Check if ports are available**
5. **Verify backend is running on port 5000**

### Emergency Reset:
```bash
# Stop all processes
# Clear everything and start fresh
rm -rf node_modules package-lock.json
cd server && rm -rf node_modules package-lock.json && cd ..
npm install --legacy-peer-deps
cd server && npm install --legacy-peer-deps && cd ..
npm start  # In one terminal
cd server && npm run dev  # In another terminal
```

---

**Remember**: Most issues can be resolved by ensuring both frontend and backend are running properly! 🚀 