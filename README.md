# Premium Free Email Signature Maker 📧✨

A large-scale, professional, and free full-stack web application based on **React.js** and **Vite** that enables users to design, customize, preview, and export high-compatibility HTML email signatures.

---

## 🎨 Theme & Visual Identity

The project's design is inspired by modern, premium SaaS dashboards. It uses a **sleek dark mode** base with vivid gradients to provide a stunning developer and user experience. 

### Design System Variables (CSS Tokens)
As seen in our reference font comparator, the dashboard interface adheres to these visual tokens:
*   **Deep Dark Background:** `#0b0f19` (`--bg-dark`)
*   **Card Background:** `#151d30` (`--bg-card`)
*   **Input Background:** `#1e2942` (`--bg-input`)
*   **Primary Accent:** `#6366f1` (Indigo)
*   **Accent Gradient:** `linear-gradient(135deg, #6366f1 0%, #a855f7 100%)` (Indigo to Purple)
*   **Border Color:** `rgba(99, 102, 241, 0.15)`
*   **Dashboard Typography:** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`

*Note: For the actual generated email signatures, we do NOT use this styling dashboard system. Signatures themselves are coded using light, inline, retro-compatible table HTML as described in the [guidelines.md](file:///d:/my%20projects/email-signature-maker/guidelines.md).*

---

## 🗄️ Database Schema Design (Full-Stack Foundation)

To support scaling this project into a large-scale platform, we require a solid database schema design. Below is the proposed relational / document-based database structure (designed for MongoDB/Mongoose, but easily adaptable to PostgreSQL):

```mermaid
erDiagram
    USER ||--o{ SIGNATURE : creates
    USER ||--o{ ASSET : uploads
    TEMPLATE ||--o{ SIGNATURE : structures
    
    USER {
        ObjectId _id PK
        string username
        string email UK
        string passwordHash
        string role "user | admin"
        date createdAt
        date updatedAt
    }

    SIGNATURE {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId templateId FK
        string signatureName
        json formData "name, title, email, website, social links"
        string renderedHtml "compiled static inline HTML"
        date createdAt
        date updatedAt
    }

    TEMPLATE {
        ObjectId _id PK
        string title
        string slug UK
        string htmlStructure "raw table structure with placeholders"
        boolean isActive
        string category "minimalist | modern | corporate"
        date createdAt
    }

    ASSET {
        ObjectId _id PK
        ObjectId userId FK
        string url "CDN URL"
        string publicId "storage provider reference"
        number sizeBytes
        string mimeType
        date createdAt
    }
```

### Schema Models Specification

#### 1. User Model
Tracks accounts, authentication, and user metadata.
```json
{
  "username": { "type": "String", "required": true },
  "email": { "type": "String", "required": true, "unique": true },
  "password": { "type": "String", "required": true },
  "role": { "type": "String", "enum": ["user", "admin"], "default": "user" },
  "createdAt": { "type": "Date", "default": "Date.now" },
  "updatedAt": { "type": "Date", "default": "Date.now" }
}
```

#### 2. Signature Model
Saves user-specific signature designs. We store the raw state (`formData`) so users can edit their signatures later, along with a pre-compiled `renderedHtml` cache for quick clipboard copy.
```json
{
  "userId": { "type": "ObjectId", "ref": "User", "required": true },
  "templateId": { "type": "ObjectId", "ref": "Template", "required": true },
  "signatureName": { "type": "String", "required": true, "default": "My Email Signature" },
  "formData": {
    "fullName": "String",
    "jobTitle": "String",
    "email": "String",
    "website": "String",
    "avatarUrl": "String",
    "socialLinks": {
      "github": "String",
      "instagram": "String",
      "linkedin": "String",
      "twitter": "String",
      "discord": "String"
    }
  },
  "renderedHtml": { "type": "String", "required": true },
  "createdAt": { "type": "Date", "default": "Date.now" },
  "updatedAt": { "type": "Date", "default": "Date.now" }
}
```

#### 3. Template Model
Holds core layout definitions created by administrators. The code in `htmlStructure` contains HTML table code with templating syntax (e.g. `{{fullName}}`) for on-the-fly rendering.
```json
{
  "title": { "type": "String", "required": true },
  "slug": { "type": "String", "required": true, "unique": true },
  "htmlStructure": { "type": "String", "required": true },
  "isActive": { "type": "Boolean", "default": true },
  "category": { "type": "String", "default": "corporate" },
  "createdAt": { "type": "Date", "default": "Date.now" }
}
```

#### 4. Asset Model
Manages logo and avatar image uploads hosted on Cloudinary or Cloudflare R2.
```json
{
  "userId": { "type": "ObjectId", "ref": "User", "required": true },
  "url": { "type": "String", "required": true },
  "publicId": { "type": "String", "required": true },
  "sizeBytes": { "type": "Number" },
  "mimeType": { "type": "String" },
  "createdAt": { "type": "Date", "default": "Date.now" }
}
```

---

## 📁 Repository Structure

```bash
├── .github/                # GitHub pipelines (CI/CD)
├── .vscode/                # IDE configuration files (local rules)
├── public/                 # Static assets (favicons, system SVG icons)
├── reference/              # Design mockups and comparator templates
│   ├── signature.html      # Raw HTML/CSS signature markup reference
│   └── signature-fonts.html# 15-font dashboard live editor reference
├── src/                    # React frontend React project directory
│   ├── assets/             # Brand logos and client illustrations
│   ├── components/         # Modular dashboard components (Editor, Previews, Export)
│   ├── App.css             # Main workspace styling configurations
│   ├── App.jsx             # Root layout controller and routing node
│   ├── index.css           # Typography base and styling system tokens
│   └── main.jsx            # Core React renderer mounting node
├── .env                    # Local environment secrets and configuration values (gitignored)
├── .gitignore              # Files, test runs, and secrets excluded from tracking
├── eslint.config.js        # Strict code format linter rules
├── guidelines.md           # Master email client compatibility guidelines
├── package.json            # Script runs and project dependencies
├── README.md               # Developer documentation manual
└── vite.config.js          # Vite build runner configurations
```

---

## ⚡ Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed.

### 2. Installation
Clone the repository and install npm packages:
```bash
npm install
```

### 3. Setup Environment Variables
Configure the client settings by verifying your `.env` configuration file values:
```bash
# Verify file exists
ls -la .env
```

### 4. Running the Dev Server
Launch Vite's hot-reloading development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your web browser.

---

## ⚙️ Build and Export System

The signature creator works by capturing inputs dynamically, mapping them to the template model, and performing compile runs. Users can export their signature in three ways:
1.  **Copy Signature (Rich Format):** Pre-compiles the HTML and inserts it into the user's OS clipboard as `text/html`. Users can paste it directly into Gmail or Outlook settings.
2.  **Copy Source Code:** Copies the raw HTML structure (with inlined CSS styles) directly into the user's OS clipboard.
3.  **Download HTML:** Exports a standalone `.html` file containing the optimized signature table wrapper.

Refer to [guidelines.md](file:///d:/my%20projects/email-signature-maker/guidelines.md) for strict rules concerning rendering engines, font stacks, and image handling constraints.
