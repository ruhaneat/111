import { defineStackbitConfig } from "@stackbit/types";
import { GitContentSource } from "@stackbit/cms-git";

export default defineStackbitConfig({
  stackbitVersion: "~0.6.0",
  ssgName: "custom",
  nodeVersion: "24",
  devCommand: "npm run dev -- --port {PORT}",
  contentSources: [
    new GitContentSource({
      rootPath: __dirname,
      contentDirs: ["content/pages"],
      models: [
        {
          name: "Page",
          type: "page",
          urlPath: "/",
          filePath: "content/pages/home.json",
          fields: [
            { name: "title", type: "string", required: true },
            { name: "metaTitle", type: "string" },
            { name: "description", type: "text" },
            { name: "brandTitle", type: "string" },
            { name: "loginLabel", type: "string" },
            { name: "signupLabel", type: "string" },
            { name: "whatsappPhone", type: "string" },
            { name: "backgroundImage", type: "string" },
            { name: "favicon", type: "string" },
            { name: "shareImage", type: "string" },
            {
              name: "images",
              type: "list",
              items: {
                type: "object",
                fields: [
                  { name: "src", type: "string", required: true },
                  { name: "alt", type: "string" }
                ]
              }
            },
            { name: "footerText", type: "string" }
          ]
        }
      ]
    })
  ],
  pagesDir: "content/pages"
});
