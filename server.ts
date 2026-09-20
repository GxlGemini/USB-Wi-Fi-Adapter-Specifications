import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import multer from "multer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure uploads directory exists in project root
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Pre-create product-specific directories inside uploads for each product model
  const productIds = ["AD081", "AD081S", "AD082", "AD083", "AD085", "AD085s", "AD086", "AD087", "AD089"];
  productIds.forEach((pid) => {
    const productSubdir = path.join(uploadsDir, pid);
    if (!fs.existsSync(productSubdir)) {
      fs.mkdirSync(productSubdir, { recursive: true });
    }
  });

  app.use(express.json());

  // Serve uploaded images statically
  app.use("/uploads", express.static(uploadsDir));

  // GET API to query product images by scanning relative product subfolders dynamically
  app.get("/api/images", (req, res) => {
    try {
      const mappings: Record<string, string> = {};
      
      productIds.forEach((pid) => {
        const productSubdir = path.join(uploadsDir, pid);
        if (fs.existsSync(productSubdir) && fs.statSync(productSubdir).isDirectory()) {
          const files = fs.readdirSync(productSubdir);
          // Find the first file that looks like an image
          const imageFile = files.find((file) => {
            const ext = path.extname(file).toLowerCase();
            return [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".svg"].includes(ext);
          });
          if (imageFile) {
            mappings[pid] = `/uploads/${pid}/${imageFile}`;
          }
        }
      });

      res.json(mappings);
    } catch (err) {
      console.error("Error scanning product uploads subfolders:", err);
      res.status(500).json({ error: "Failed to read product directories" });
    }
  });

  // Vite development middleware vs production static server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running internally on port ${PORT}`);
  });
}

startServer();
