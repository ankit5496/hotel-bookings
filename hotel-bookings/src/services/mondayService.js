import FormData from "form-data";
import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const { itemId, filename } = req.query;

    const pdfBase64 = req.body; // expect raw base64 content

    const buffer = Buffer.from(pdfBase64, "base64");

    const form = new FormData();
    form.append(
      "query",
      `mutation ($file: File!) {
        add_file_to_column(
          item_id: ${itemId},
          column_id: "files",
          file: $file
        ) {
          id
        }
      }`
    );

    form.append("variables[file]", buffer, filename);

    const response = await fetch("https://api.monday.com/v2/file", {
      method: "POST",
      headers: {
        Authorization: process.env.MONDAY_API_KEY,
      },
      body: form,
    });

    const result = await response.json();
    res.status(200).json(result);

  } catch (error) {
    console.error("Server upload error:", error);
    res.status(500).json({ error: error.message });
  }
}
