import React, { useState, useEffect, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { generateStyledImage } from './services/geminiService';
import { GeneratedImage } from './types';
import { Header } from './components/Header';
import { GenerateButton } from './components/GenerateButton';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<File | null>(null);
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('imageHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to parse history from localStorage", e);
      localStorage.removeItem('imageHistory');
    }
  }, []);

  const updateHistory = (newImage: GeneratedImage) => {
    const newHistory = [newImage, ...history].slice(0, 10); // Keep last 10
    setHistory(newHistory);
    localStorage.setItem('imageHistory', JSON.stringify(newHistory));
  };

  const handleGenerate = useCallback(async () => {
    if (!productImage || !referenceImage) {
      setError('Please upload both a product and a reference image.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const { imageUrl, prompt } = await generateStyledImage(productImage, referenceImage);
      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        url: imageUrl,
        prompt: prompt,
        productImageName: productImage.name,
        referenceImageName: referenceImage.name,
      };
      setGeneratedImage(newImage);
      updateHistory(newImage);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  }, [productImage, referenceImage, history]);

  const handleRegenerate = () => {
    // A simple re-trigger of the generation process
    handleGenerate();
  }

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage.url;
    link.download = `styled-product-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSelectHistory = (image: GeneratedImage) => {
    setGeneratedImage(image);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('imageHistory');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-white to-yellow-50 -z-10"
      />
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Input Section */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <ImageUploader
              title="Product Image"
              onImageUpload={setProductImage}
            />
            <ImageUploader
              title="Reference Style"
              onImageUpload={setReferenceImage}
            />
          </div>

          {/* Result Section */}
          <div className="lg:col-span-1 row-start-1 lg:row-start-auto">
             <ResultDisplay
              generatedImage={generatedImage}
              isLoading={isLoading}
              error={error}
              onDownload={handleDownload}
              onRegenerate={handleRegenerate}
            />
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <GenerateButton
            onClick={handleGenerate}
            isLoading={isLoading}
            disabled={!productImage || !referenceImage}
          />
        </div>

        <HistoryPanel
          history={history}
          onSelect={handleSelectHistory}
          onClear={handleClearHistory}
        />
      </main>
    </div>
  );
};

export default App;
