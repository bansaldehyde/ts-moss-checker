# Node.js MOSS Checker

A TypeScript-based utility to run code similarity analysis via Stanford's MOSS service.

---

## Prerequisites

Before running the checker, make sure you have:
1. **Node.js** (v16 or higher recommended)
2. **MOSS User ID**: Your registered MOSS User ID is **440061335**.
   - (If you ever need to register a new one, send an email to `moss@moss.stanford.edu` with the body `registeruser` / `mail username@domain.edu`).

---

## Installation & Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-private-repo-url>
   cd MOSS_CHECKER
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   - Copy the `.env.example` template to a new `.env` file:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and replace `your_moss_user_id_here` with your actual 9-digit MOSS User ID:
     ```env
     MOSS_USER_ID=440061335
     ```

---

## Usage

### 1. Add Code Files to Scan
In [moss.ts](file:///Users/bansaldehyde/Desktop/MOSS_CHECKER/moss.ts), specify the paths of the code files you want to check for similarity. For example:
```typescript
await client.addFile("./folder1/main.c");
await client.addFile("./folder2/main.c");
```
You can also set the programming language being analyzed (e.g., `c`, `cc`, `java`, `python`, `javascript`, etc.):
```typescript
client.setLanguage("c");
```

### 2. Run the Checker
Execute the checker using the start script:
```bash
npm start
```

Upon successful run, the script will output a MOSS report URL where you can view the detailed similarity analysis:
```text
🚀 Uploading files to MOSS server...
✅ Report generated successfully: http://moss.stanford.edu/results/123456789/
```

---

## File Structure

- [moss.ts](file:///Users/bansaldehyde/Desktop/MOSS_CHECKER/moss.ts): The main entry point script that configures and submits code to MOSS.
- [.gitignore](file:///Users/bansaldehyde/Desktop/MOSS_CHECKER/.gitignore): Standard git ignore file configuration to prevent pushing `node_modules` or `.env`.
- [.env.example](file:///Users/bansaldehyde/Desktop/MOSS_CHECKER/.env.example): Template for local environment configuration.
- [package.json](file:///Users/bansaldehyde/Desktop/MOSS_CHECKER/package.json): Package metadata and dependencies.
