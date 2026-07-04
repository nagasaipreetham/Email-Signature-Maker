# Project Roadmap & Implementation Plans (`userguides.md`)

This document is a living record of the product requirements, user decisions, and implementation plans agreed upon before development.

---

## 🗺️ Active Implementation Plan: Dynamic Social Media Logo Injection

### 1. Goal
Provide users with a selection of high-quality brand/social media logos (Instagram, LinkedIn, X, Discord, etc.) inside the editor dashboard. When selected, the signature should render these logos inline, but automatically map them to **external CDN URLs** rather than local application paths to ensure the recipient can download and view the images.

### 2. How it Works (The Demo vs. Production Flow)
Email signatures require absolute external URLs to render images for the recipient (e.g., `https://cdn.domain.com/logos/...`), but we want to load icons quickly from our local codebase for testing.

```mermaid
sequenceDiagram
    participant User as User (UI Dashboard)
    participant Editor as Dashboard Editor
    participant Preview as Preview Canvas (iframe/render)
    participant Clipboard as Output Compiler (HTML copy)
    
    User->>Editor: Selects "Instagram (Dark)" icon
    Editor->>Preview: Injects local path "/logos/instagram/instagram-dark.png"
    Preview-->>User: Renders high-speed local preview instantly
    User->>Clipboard: Clicks "Copy Signature" or "Copy HTML"
    Clipboard->>Clipboard: Maps "/logos/instagram/instagram-dark.png" ➔ "https://pub-d0fc8ba0ce20460c938251af1076a328.r2.dev/instagram-dark.png"
    Clipboard-->>User: Copies pure, CDN-ready HTML to Clipboard
```

### 3. Implementation Steps

#### Step A: Dynamic CDN URL Prefixes
Because the public development R2 bucket maintains the **exact same folder and filename structure** as our project's public folder, we do not need a manual mapping dictionary. 

Instead, we will use a base CDN URL prefix configured in our environment variables:
*   **CDN Root URL:** `https://pub-1537cef01295457fb8900491f6127fa4.r2.dev`

Whenever we export the signature or compile the raw HTML, we simply prepend this prefix to the local asset path:
```javascript
// Example local path selection
const localPath = "/logos/discord/discord-dark.png";

// Resulting production URL
const cdnUrl = `https://pub-1537cef01295457fb8900491f6127fa4.r2.dev${localPath}`;
```

#### Step B: UI Selector & Compilation
In the dashboard, we render a grid of icons. The user can click an icon to add it to their signature's list of links.
*   **Editor Preview:** Display the image using the local relative path: `<img src={selectedLogo.localPath} />` for fast, zero-network local UI rendering.
*   **Compile Step:** When exporting the final HTML string, we map the local path to the CDN prefix:
    ```javascript
    const compileSignature = (formData) => {
      let html = templateString;
      // Replace details (name, title, etc)
      html = html.replace('{{name}}', formData.name);
      
      // Replace logo src attributes with CDN URLs
      formData.selectedLogos.forEach(logo => {
        // e.g., converts "/logos/discord/discord-dark.png" to standard external URL
        const cdnUrl = `https://pub-1537cef01295457fb8900491f6127fa4.r2.dev${logo.localPath}`;
        html = html.replace(`{{logo_${logo.name}}}`, cdnUrl);
      });
      return html;
    };
    ```

---

## 📋 Future Project Guidelines & User Instructions
*(We will append incoming user instructions and design decisions to this log to preserve architectural direction).*

*   **Current Guideline:** Work is limited strictly to PNG formats for social media and secondary logos to enforce 100% email client rendering compatibility (Outlook support). No WebP or SVG format outputs will be injected.
