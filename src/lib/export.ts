import { marked } from "marked";

// CSS styles for export
const exportStyles = `
  * { box-sizing: border-box; }
  
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.75;
    color: #1a1a2e;
    background: #ffffff;
    max-width: 720px;
    margin: 0 auto;
    padding: 2rem;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.3;
    margin-top: 1.5em;
    margin-bottom: 0.5em;
  }
  
  h1 { font-size: 2rem; margin-top: 0; }
  h2 { font-size: 1.5rem; }
  h3 { font-size: 1.25rem; }
  
  p { margin: 1em 0; }
  
  a { color: #4f46e5; text-decoration: none; }
  
  code {
    font-family: 'Fira Code', monospace;
    font-size: 0.875em;
    background: #f3f4f6;
    padding: 0.2em 0.4em;
    border-radius: 4px;
  }
  
  pre {
    background: #f3f4f6;
    border-radius: 8px;
    padding: 1rem;
    overflow-x: auto;
  }
  
  pre code {
    background: transparent;
    padding: 0;
  }
  
  blockquote {
    border-left: 3px solid #4f46e5;
    padding-left: 1rem;
    margin: 1.5em 0;
    font-style: italic;
    color: #666;
  }
  
  hr {
    border: none;
    height: 1px;
    background: #e5e7eb;
    margin: 2em 0;
  }
  
  ul, ol {
    padding-left: 1.5em;
    margin: 1em 0;
  }
  
  li { margin: 0.5em 0; }
  
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.5em 0;
  }
  
  th, td {
    border: 1px solid #e5e7eb;
    padding: 0.75em 1em;
    text-align: left;
  }
  
  th { background: #f3f4f6; }
  
  img { max-width: 100%; border-radius: 8px; }
`;

// Export markdown as HTML file
export function exportToHTML(content: string): void {
  const htmlContent = marked.parse(content, { async: false }) as string;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Export</title>
  <style>${exportStyles}</style>
</head>
<body>
${htmlContent}
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "markdown-export.html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
