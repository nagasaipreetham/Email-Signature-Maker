# HTML Email Signature Coding Guidelines & Rules

Creating HTML email signatures is significantly different from modern web development. Unlike modern web browsers, email clients (such as Outlook, Gmail, Apple Mail, and Yahoo) use outdated rendering engines. Designing signatures for this environment requires adhering to strict coding rules and limitations to prevent layouts from breaking.

This document outlines the complete rules, limitations, and best practices for developing responsive and cross-client compatible HTML email signatures.

---

## 1. Core Layout Structure: Tables Only
Modern CSS layout modules like **Flexbox** and **Grid** are not supported by the vast majority of email clients. Outlook (Windows) uses Microsoft Word's rendering engine, which has zero support for flex or grid layouts.

### Rules:
*   **Use HTML Tables (`<table>`):** All layouts, columns, and structural positioning must be constructed using tables, rows (`<tr>`), and cells (`<td>`).
*   **Reset Attributes:** Always include these attributes on your table tag to remove default spacing, borders, and margins:
    ```html
    <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; width: 100%;">
    ```
*   **Enforce Layout Width:** Keep the maximum width of the outer table between **500px and 600px**. This ensures the signature fits inside the standard preview panes of email applications.
*   **Multi-Column Layouts:** If you need side-by-side content (e.g., profile image on the left, details in the middle, social icons on the right), place nested tables inside your parent table cells:
    ```html
    <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; max-width: 580px;">
      <tr>
        <!-- Left Column: Avatar -->
        <td valign="middle" style="padding: 10px; width: 100px;">
          <img src="https://example.com/avatar.png" width="80" height="80" style="display: block; border-radius: 50%;" alt="Avatar">
        </td>
        <!-- Right Column: Details -->
        <td valign="middle" style="padding: 10px; text-align: left;">
          <div style="font-family: Arial, sans-serif; font-size: 16px; font-weight: bold; color: #333333;">John Doe</div>
          <div style="font-family: Arial, sans-serif; font-size: 12px; color: #666666;">Software Engineer</div>
        </td>
      </tr>
    </table>
    ```

---

## 2. CSS & Styling Rules: Inline Style Attributes
Most email clients strip out `<style>` tags in the `<head>` or body. Any class names, IDs, or external stylesheets will be completely ignored.

### Rules:
*   **Inline CSS:** Every style rule must be declared directly on the element using the `style="..."` attribute.
*   **Avoid Shorthand Properties:** Some email clients (especially Outlook) struggle to parse shorthand CSS properties.
    *   **Bad:** `border: 1px solid #e2e8f0;`
    *   **Good:** `border-width: 1px; border-style: solid; border-color: #e2e8f0;`
*   **Margin vs. Padding:**
    *   **Margins:** Highly unreliable and often ignored in Outlook. **Do not use margins** for positioning or spacing.
    *   **Padding:** Much safer and better supported. Use padding exclusively on `<td>` elements to control margins and spacing around items.
*   **Line-Height:** Always define `line-height` as an absolute unit (e.g., `line-height: 18px;`) or percentage to prevent Outlook from scaling text line spacing unpredictably.
*   **Border Collapse:** Always add `border-collapse: collapse;` to your table inline styles to ensure borders render correctly.

---

## 3. Typography & Font Rules
Using custom web fonts (like Google Fonts) is possible, but they are not universally supported.

### Client Compatibility for Custom Web Fonts:
*   **Supported:** Apple Mail, iOS Mail, Outlook for Mac, Thunderbird, Samsung Mail.
*   **Stripped/Not Supported:** Gmail, Outlook for Windows, Yahoo Mail, webmail interfaces.

### Rules:
*   **Always Use Font Stacks:** When styling text with a custom font, always provide a stack of fallback system fonts:
    ```html
    font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    ```
*   **System Safe Fonts:** The safest fonts that will render identically on almost all machines are:
    *   **Sans-Serif:** Arial, Helvetica, Verdana, Tahoma, Trebuchet MS, Segoe UI, Calibri.
    *   **Serif:** Times New Roman, Georgia.
    *   **Monospace:** Courier New, Courier.
*   **Importing Web Fonts:** If using Google Fonts, import them in a style block at the top for supporting clients:
    ```html
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');
    </style>
    ```

---

## 4. Image Formatting & Hosting
Images are a critical component of email signatures (logos, avatars, icons) but are subject to strict limitations.

### Rules:
*   **Host Externally:** Images must be hosted on a public, secure (HTTPS) server or a reliable Content Delivery Network (CDN). Do not use local paths or embed images as base64 strings (these are flagged as spam or blocked).
*   **Absolute URLs Only:** Always use the full URL of the image:
    ```html
    <!-- Correct -->
    <img src="https://example.com/assets/github-dark.png" width="16" height="16" alt="GitHub">
    ```
*   **Explicit Width & Height:** Always define both `width` and `height` attributes on the `<img>` tag as standard HTML attributes. Outlook ignores width/height specified solely in inline CSS styles.
    ```html
    <img src="https://example.com/logo.png" width="120" height="40" style="display: block;" alt="Company Logo">
    ```
*   **Prevent "Phantom" Gaps (Gmail):** Gmail adds a small, unwanted gap below images by default. To fix this, always add `display: block;` to your image inline styles:
    ```html
    style="display: block; border: 0;"
    ```
*   **Alt Text:** Always provide descriptive `alt="..."` text for screen readers and as a fallback in case the recipient's client blocks image loading by default.

---

## 5. Dark Mode Adaptations
Modern email clients often invert colors automatically to fit Dark Mode preferences. This can cause text to become invisible or logos to disappear.

### Rules:
*   **Avoid Pure White/Black Assets:** Use transparent PNGs for logos. Do not use SVG as it is blocked by Outlook and other clients.
*   **Logo Glow/Borders:** Add a subtle white outline or glow around dark-colored logo images so they remain visible on dark email backgrounds.
*   **Contrast Safeguards:** Ensure your backgrounds are specified, or keep them transparent. Don't rely on the user having a light-colored background.

---

## 6. HTML Footprint & Size Limits
Gmail automatically clips emails that exceed **102 KB**, hiding everything after that limit behind a "[Message clipped] View entire message" link.

### Rules:
*   **Keep Signature Size Small:** An email signature should have a footprint of **less than 10 KB** (ideally 3 KB - 5 KB).
*   **Clean Code:** Do not include redundant tags, empty elements, or comments in the final output code.
*   **Minimize CSS Rules:** Remove unused styling attributes and combine table structures where possible.

---

## 7. Absolute Restrictions (Strictly Prohibited)
*   **No JavaScript:** Scripts are universally blocked by email clients for security.
*   **No Forms/Inputs:** Forms, checkmarks, inputs, or textareas will not work and will flag the email as spam.
*   **No Embeds:** Do not use `<iframe>`, `<embed>`, `<object>`, `<video>`, or `<audio>` tags.
*   **No Web Forms / CSS Animations:** Animations (CSS `@keyframes`, transitions) are not supported. Only basic animated GIFs are supported (but should be used sparingly as they increase file size).
