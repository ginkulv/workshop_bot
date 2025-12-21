import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import os from "os";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Snippet CRUD
  app.get(api.snippets.list.path, async (req, res) => {
    const snippets = await storage.getSnippets();
    res.json(snippets);
  });

  app.get(api.snippets.get.path, async (req, res) => {
    const snippet = await storage.getSnippet(Number(req.params.id));
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }
    res.json(snippet);
  });

  app.post(api.snippets.create.path, async (req, res) => {
    try {
      const input = api.snippets.create.input.parse(req.body);
      const snippet = await storage.createSnippet(input);
      res.status(201).json(snippet);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.snippets.delete.path, async (req, res) => {
    await storage.deleteSnippet(Number(req.params.id));
    res.status(204).send();
  });

  // Python Execution Logic
  app.post(api.code.run.path, async (req, res) => {
    try {
      const input = api.code.run.input.parse(req.body);
      
      // Create a temporary file
      const tmpDir = os.tmpdir();
      const filename = `script-${Date.now()}.py`;
      const filepath = path.join(tmpDir, filename);
      
      await fs.writeFile(filepath, input.code);

      // Execute with timeout (5 seconds)
      exec(`python3 ${filepath}`, { timeout: 5000 }, async (error, stdout, stderr) => {
        // Cleanup temp file
        try {
          await fs.unlink(filepath);
        } catch (e) {
          console.error("Failed to delete temp file:", e);
        }

        if (error && error.killed) {
           return res.json({ output: "", error: "Execution timed out (5s limit)" });
        }

        // Return output (combine stdout and stderr if needed, or separate)
        // Here we'll favor stdout, but include stderr if there's an error and no stdout
        const output = stdout;
        const errOutput = stderr || (error ? error.message : undefined);

        res.json({
          output: output,
          error: errOutput
        });
      });

    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
