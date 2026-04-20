import { MOSS } from 'node-moss';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

(async () => {
  const mossUserId = process.env.MOSS_USER_ID;
  if (!mossUserId) {
    console.error("❌ Error: MOSS_USER_ID is not defined in the environment variables. Please check your .env file.");
    process.exit(1);
  }

  // 1. Initialize with your MOSS User ID
  const client = new MOSS(mossUserId);

  // 2. Configure Analysis Settings
  client.setLanguage("c");      // Set language to C++
  client.setResultLimit(10);     // Limit report to top 10 matches
  client.setComment("Assignment #1: Data Structures"); // Add a label

  try {

    // 4. Load Submissions
    // Option A: Add specific files
    await client.addFile("./folder1/main.c");
    await client.addFile("./folder2/main.c");

    // 5. Submit to MOSS Server
    console.log("🚀 Uploading files to MOSS server...");
    const reportUrl = await client.send();

    console.log(`✅ Report generated successfully: ${reportUrl}`);

  } catch (error) {
    console.error("❌ An error occurred:", error);
  }
})();
