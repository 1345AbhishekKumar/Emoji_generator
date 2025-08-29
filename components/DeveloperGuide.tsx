
import React, { useEffect } from 'react';
import { XMarkIcon, CodeBracketIcon } from './Icons';

interface DeveloperGuideProps {
  onClose: () => void;
}

export const DeveloperGuide = ({ onClose }: DeveloperGuideProps): JSX.Element => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const codeSnippet = `
// --- How to use a similar service in your app ---

// Ensure you have the Gemini API client installed if using it directly:
// npm install @google/genai
// or via CDN/import map as used in this project.

// --- How to call your service and display the emoji ---
async function displayCustomEmoji(description: string) {
  console.log(\`Requesting emoji for: "\${description}"\`);
  
  // Replace this with a call to your actual image generation service.
  // This service should return a base64 encoded PNG string.
  // const base64ImageString = await yourImageGenerationService(description); 

  // Simulation for the guide:
  const simulateApiCall = async (promptText: string): Promise<string | null> => {
    alert(\`This is a simulation for the guide. In a real app, you would call your image generation service here with the prompt: "\${promptText}"\`);
    // This would be the base64 string returned by the API or your service
    // Example: A tiny transparent PNG
    return "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
  };
  const base64ImageString = await simulateApiCall(description);

  if (base64ImageString) {
    const imageUrl = \`data:image/png;base64,\${base64ImageString}\`;

    // Example: Display in an <img> tag
    // Ensure you have an <img id="customEmojiDisplayOutput"> in your HTML
    const imgElement = document.getElementById('customEmojiDisplayOutput');
    if (imgElement instanceof HTMLImageElement) {
      imgElement.src = imageUrl;
      imgElement.alt = \`Emoji for: \${description}\`;
      imgElement.style.width = "100px"; // Example size
      imgElement.style.height = "100px";
      imgElement.style.border = "1px solid #ccc"; // Optional: to see transparent bg
      imgElement.style.backgroundColor = "#f0f0f0"; // Optional: to see transparent bg
    } else {
      console.warn("Image element 'customEmojiDisplayOutput' not found. Creating one dynamically.");
      const newImg = document.createElement('img');
      newImg.src = imageUrl;
      newImg.alt = \`Emoji for: \${description}\`;
      newImg.style.width = "100px";
      newImg.style.height = "100px";
      newImg.style.border = "1px solid #ccc";
      newImg.style.backgroundColor = "#f0f0f0";
      document.body.appendChild(newImg); // Append to body or a specific container
    }
    console.log("Emoji should be displayed now. Image URL:", imageUrl);
  } else {
    console.error("Emoji generation failed: No base64 image data received.");
  }
}

// --- To test the displayCustomEmoji function (e.g., in browser console) ---
// 1. (Optional) Add an image tag to your HTML: 
//    <img id="customEmojiDisplayOutput" alt="Your custom emoji will appear here">
// 2. Call the function:
//    displayCustomEmoji("a playful winking star emoji");
`;

  return (
    <div 
      id="developer-guide-modal"
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="developer-guide-title"
    >
      <div 
        className="bg-slate-800 text-slate-200 p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()} // Prevent click inside modal from closing it
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full p-1"
          aria-label="Close developer guide"
        >
          <XMarkIcon className="w-7 h-7" />
        </button>

        <h2 id="developer-guide-title" className="text-2xl sm:text-3xl font-bold text-teal-400 mb-6 flex items-center">
          <CodeBracketIcon className="w-8 h-8 mr-3 text-teal-500" />
          Integrate AI Emoji Generation
        </h2>

        <div className="space-y-6 text-sm sm:text-base">
          <p>
            You can integrate similar AI-powered emoji generation into your own applications. 
            This guide provides a conceptual overview and a sample code snippet.
          </p>

          <div className="p-4 bg-slate-900/70 rounded-lg">
            <h3 className="text-lg font-semibold text-sky-400 mb-2">Key Steps:</h3>
            <ol className="list-decimal list-inside space-y-2 text-slate-300">
              <li>
                <strong>Set up API Access:</strong>
                Obtain an API key from Google AI Studio for the Gemini API. Securely manage this key.
                This application uses an environment variable (<code>process.env.API_KEY</code>) which is assumed to be set in its deployment environment. For your app, use a secure method appropriate for your architecture (e.g., backend server environment variables, a secure proxy).
                <strong className="block text-red-400 mt-1">Never hardcode API keys directly into client-side code that will be shipped to users.</strong>
              </li>
              <li>
                <strong>API Client:</strong>
                Use the <code>@google/genai</code> SDK (or a direct HTTP client) to interact with the Gemini API's image generation models (like 'imagen-3.0-generate-002').
              </li>
              <li>
                <strong>Construct Prompt:</strong>
                Create a detailed prompt specifying you want an emoji, its characteristics, "transparent background", "PNG format", and desired resolution (e.g., 1024x1024). Refer to <code>services/geminiService.ts</code> in this project for a detailed example prompt.
              </li>
              <li>
                <strong>API Call:</strong>
                Make the API call to generate the image. The API will typically return image data, often as a base64 encoded string if you request a PNG.
              </li>
              <li>
                <strong>Display Image:</strong>
                Prepend <code>data:image/png;base64,</code> to the base64 string and use it as the <code>src</code> for an <code>&lt;img&gt;</code> tag.
              </li>
            </ol>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-sky-400 mb-2">Sample Code Snippet (Conceptual):</h3>
            <p className="text-xs text-slate-400 mb-2">
              This JavaScript example illustrates the client-side logic for calling a service and displaying the image. The actual call to an image generation service (like Gemini API) would need to be implemented securely.
            </p>
            <pre className="bg-slate-900 p-3 sm:p-4 rounded-lg overflow-x-auto text-xs sm:text-sm leading-relaxed">
              <code className="language-javascript whitespace-pre-wrap break-all">
                {codeSnippet.trim()}
              </code>
            </pre>
            <p className="mt-2 text-xs text-slate-400">
                You can try running the <code>displayCustomEmoji("your prompt")</code> function in your browser's developer console (after ensuring an element with ID <code>customEmojiDisplayOutput</code> exists, or by observing dynamic creation).
            </p>
          </div>
          
          <p className="text-slate-400 text-xs pt-4 border-t border-slate-700">
            Remember to handle errors gracefully and manage API usage according to your Gemini plan.
            The actual implementation in this application (<code>services/geminiService.ts</code>) provides a more concrete example of interacting with the <code>@google/genai</code> SDK.
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full sm:w-auto flex items-center justify-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-500 sm:float-right"
        >
          Got it, Close
        </button>
      </div>
    </div>
  );
};
