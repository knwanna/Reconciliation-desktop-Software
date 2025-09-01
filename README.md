Quick Tutorial: Building and Distributing a Windows Executable for Universal Reconciliation Service
This tutorial guides you through building a Windows executable for the Universal Reconciliation Service desktop application and distributing it on a Windows 10 or 11 environment. Follow these steps to set up your development environment, build the app, and share it with users.
Prerequisites

Operating System: Windows 10 or 11 (64-bit recommended).
Node.js: Version 18.x or later. Download from nodejs.org.
Git: Install from git-scm.com to clone the repository.
Code Signing Certificate (optional): For signed executables, obtain a .p12 certificate from a Certificate Authority (e.g., DigiCert).
Internet Connection: Required for npm installs and GitHub Actions.

Step 1: Set Up the Development Environment

Install Node.js and npm:

Download and install Node.js from nodejs.org.
Verify installation by opening Command Prompt and running:node -v
npm -v


Expected output should show versions (e.g., v18.17.0 for Node.js and 9.6.7 for npm).


Clone the Repository:

Open Command Prompt and navigate to your desired directory:cd C:\Projects


Clone the project:git clone https://github.com/your-username/universal-reconciliation-service.git
cd universal-reconciliation-service




Install Dependencies:

Run the following command to install all required packages:npm install


This installs Electron, Vite, React, and other dependencies listed in package.json.



Step 2: Configure for Windows Build

Prepare Assets:

Ensure public/favicon.ico is a multi-resolution ICO file (16x16, 32x32, 64x64). Create one using favicon.io if needed.
Verify public/app-logo.png is a 24x24 PNG with transparency.


Set Up Code Signing (Optional):

If you have a .p12 certificate:
Place it in the project root (e.g., certificate.p12).
Set environment variables in Command Prompt:set WINDOWS_CERT_FILE=C:\Projects\universal-reconciliation-service\certificate.p12
set WINDOWS_CERT_PASSWORD=your_password




These are used by Electron Forge for signed executables.


Update Environment Variables:

Create or edit .env.production in the project root:API_URL=https://your-site.netlify.app/.netlify/functions/reconcile


Replace the URL with your Netlify function endpoint or local API URL.



Step 3: Build the Windows Executable

Build the Application:

Compile the React app for production:npm run build


This generates the dist/ folder with optimized assets.


Package the Executable:

Use Electron Forge to create the Windows executable:npm run package


This creates a out/ folder with a squirrel.windows directory containing the unsigned .exe file.


Create a Signed Executable (Optional):

If using a certificate, run:npm run make


This generates a signed .exe in out/make/squirrel.windows/x64/, named UniversalReconciliationService-x.x.x Setup.exe (where x.x.x is the version from package.json).



Step 4: Test the Executable

Run the Executable:

Navigate to out/make/squirrel.windows/x64/ and double-click UniversalReconciliationService-x.x.x Setup.exe.
Follow the installer prompts to install the app.
Launch the app from the Start menu and verify the UI (e.g., "Reconciliation Service" title, sidebar navigation).


Verify Functionality:

Upload a sample file in the "File & Reconcile" panel.
Test API connectivity by updating the API URL in the header (e.g., http://localhost:8888 or your Netlify URL).
Check logs in the "Operational Journal" panel.



Step 5: Distribute the Executable

Manual Distribution:

Share the .exe file (e.g., via email, Google Drive, or a website).
Include a README.txt with instructions:1. Download UniversalReconciliationService-x.x.x Setup.exe.
2. Double-click to install.
3. Launch from the Start menu.




GitHub Release:

Push your code to the main branch on GitHub:git add .
git commit -m "Prepare for Windows build"
git push origin main


The .github/workflows/build.yml will automatically build and upload the .exe to a GitHub Release.
Access the release at https://github.com/your-username/universal-reconciliation-service/releases.


Signed Distribution (Optional):

Ensure the .exe is signed (visible in file properties under "Digital Signatures").
Users will see a "Verified Publisher" message during installation, improving trust.



Troubleshooting

Build Errors: Ensure all dependencies are installed (npm install). Check Node.js version compatibility.
Signing Issues: Verify WINDOWS_CERT_FILE and WINDOWS_CERT_PASSWORD are correctly set.
API Failures: Confirm the API URL in .env.production is accessible.
UI Issues: Test on a 1920x1080 resolution; adjust Tailwind classes if needed.

Additional Notes

Versioning: Update the version in package.json (e.g., "1.0.1") before building to track releases.
Security: Avoid hardcoding API keys; use environment variables.
Updates: The Squirrel.Windows maker supports auto-updates; configure a release server for production use.

This tutorial ensures you can quickly build and distribute a Windows executable for the Universal Reconciliation Service on August 29, 2025, at 04:16 AM WAT. For further assistance, refer to the Electron Forge docs or open an issue on the GitHub repository.