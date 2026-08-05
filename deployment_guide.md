# Deployment Guide - Sarmishtha Singh Chauhan Portfolio & CMS

This guide details the steps to deploy the Next.js Architectural Portfolio and CMS Dashboard application to production with a live MongoDB Atlas database.

---

## 1. Required Environment Variables

To run the application in a live production environment, create an `.env` file (or set these inside your hosting platform's dashboard, e.g., Vercel / Netlify):

```env
# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority

# JWT Token Secret (Choose any random secure string)
JWT_SECRET=super_secret_random_hash_key_change_me_in_production

# Optional: Cloudinary configurations for persistent media uploads
# (If omitted, uploads fall back to the public/uploads/ directory)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## 2. Setting Up MongoDB Atlas (Database)

1. **Sign Up / Log In**: Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. **Create a Database Cluster**: Select the **M0 Shared Free Tier** cluster, choose a cloud provider (e.g., AWS) and region nearest to your target audience.
3. **Configure Database Access**:
   * Create a new database user. Keep note of the **username** and **password**.
4. **Configure Network Access**:
   * Go to **Network Access** > **Add IP Address**.
   * Choose **Allow Access from Anywhere (0.0.0.0/0)** since serverless platforms like Vercel dynamically rotate execution IPs.
5. **Get Connection String**:
   * Go to the **Clusters** dashboard and click **Connect**.
   * Select **Drivers** (Node.js).
   * Copy the connection string and replace `<username>` and `<password>` with your created database credentials.

---

## 3. Deploying to Vercel (Recommended)

Vercel is the native serverless platform for Next.js and is the recommended option for zero-downtime deployments.

1. **Initialize Git Repository**:
   Make sure your local project is pushed to a git provider repository (GitHub, GitLab, or Bitbucket).
2. **Import to Vercel**:
   * Log into [Vercel](https://vercel.com).
   * Click **Add New** > **Project**.
   * Import your portfolio project repository.
3. **Configure Environment Variables**:
   * Expand the **Environment Variables** panel in Vercel.
   * Add the required variables:
     * `MONGODB_URI`
     * `JWT_SECRET`
     * (Optional) `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
4. **Deploy**:
   * Click **Deploy**. Vercel will automatically compile, optimize, and serve your application.

---

## 4. Alternate Option: Deploying to a Node.js VPS (Ubuntu/PM2)

If self-hosting the application on a Virtual Private Server (e.g., DigitalOcean, AWS EC2, Linode):

1. **Clone and Install Dependencies**:
   ```bash
   git clone <your-repo-url>
   cd Freelance
   npm install --production
   ```
2. **Configure Environment Variables**:
   Create a `.env` file at the project root containing your parameters.
3. **Build the Application**:
   ```bash
   npm run build
   ```
4. **Run using PM2 (Process Manager)**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "architect-portfolio" -- start
   pm2 save
   pm2 startup
   ```
5. **Setup Reverse Proxy (Nginx)**:
   Point port `3000` to port `80` (or `443` for SSL) to configure public access.

---

## 5. First-Time CMS Login

When the application boots for the first time on a fresh database, it automatically initializes with default homepage contents and seeds a default administrative account.

* **Admin Login Route**: Visit `/admin/login` (or click the subtle **Admin Panel** link in the public page footer).
* **Default Credentials**:
  * **Email**: `admin@architect.com`
  * **Password**: `admin123`

> [!IMPORTANT]
> Immediately upon logging in for the first time, navigate to the dashboard settings or account section and update your credentials to lock down authorization.
