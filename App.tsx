
import React, { useState, useCallback } from 'react';
import { generateMockup } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import LogoUploader from './components/LogoUploader';
import PromptControls from './components/PromptControls';
import MockupDisplay from './components/MockupDisplay';
import Header from './components/Header';
import { AppError, GeneratedImage } from './types';
import { ArrowDownIcon, SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('A white t-shirt on a mannequin');
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<AppError | null>(null);

  const handleLogoChange = (file: File | null) => {
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setLogoFile(null);
      setLogoPreview('');
    }
  };

  const handleGenerateClick = useCallback(async () => {
    if (!logoFile || !prompt) {
      setError({ message: 'Please upload a logo and enter a prompt.' });
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const { base64, mimeType } = await fileToBase64(logoFile);
      const result = await generateMockup(base64, mimeType, prompt);
      setGeneratedImage({
        src: `data:image/png;base64,${result}`,
        filename: 'mockup.png'
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError({ message: err.message });
      } else {
        setError({ message: 'An unknown error occurred.' });
      }
    } finally {
      setIsLoading(false);
    }
  }, [logoFile, prompt]);

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Controls */}
          <div className="flex flex-col space-y-8">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
              <h2 className="text-xl font-bold text-cyan-400 mb-1">Step 1: Upload Your Logo</h2>
              <p className="text-gray-400 mb-4">PNG with a transparent background works best.</p>
              <LogoUploader onLogoChange={handleLogoChange} logoPreview={logoPreview} />
            </div>
            
            <div className="hidden lg:flex justify-center items-center text-gray-500">
                <ArrowDownIcon />
            </div>

            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
                <h2 className="text-xl font-bold text-cyan-400 mb-1">Step 2: Describe the Mockup</h2>
                <p className="text-gray-400 mb-4">Be descriptive! For example, "a black hoodie" or "a ceramic coffee mug".</p>
                <PromptControls
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onGenerate={handleGenerateClick}
                    isLoading={isLoading}
                    isLogoUploaded={!!logoFile}
                />
            </div>
          </div>

          {/* Right Column: Display */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 flex flex-col">
             <h2 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
                <SparklesIcon />
                Your AI-Generated Mockup
             </h2>
            <MockupDisplay
              generatedImage={generatedImage}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
