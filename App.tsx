
import React, { useState } from 'react';
import Converter from './components/Converter';

const App: React.FC = () => {
    const [showPrivacy, setShowPrivacy] = useState(false);

    const PrivacyStatement = () => (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-lg p-8 max-w-2xl w-full border border-slate-700 shadow-2xl relative">
                <h2 className="text-2xl font-bold text-white mb-4">Privacy Statement</h2>
                <p className="text-slate-300 mb-6">
                    Your privacy is our top priority. All uploaded files are processed securely and are automatically and permanently deleted from our servers 30 minutes after conversion. We never access, share, or use your file contents for model training or any other purpose.
                </p>
                <button
                    onClick={() => setShowPrivacy(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                    aria-label="Close privacy statement"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <button
                    onClick={() => setShowPrivacy(false)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition-all w-full"
                >
                    Got it
                </button>
            </div>
        </div>
    );


    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center justify-center p-4">
            <header className="text-center mb-8">
                <h1 className="text-5xl font-extrabold tracking-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">QuickFlip</span>
                </h1>
                <p className="text-slate-400 mt-2 text-lg">Instant PDF ⇄ Word Conversion</p>
            </header>

            <main className="w-full max-w-2xl">
                <Converter />
            </main>

            <footer className="text-center mt-8 text-slate-500">
                <p>&copy; {new Date().getFullYear()} QuickFlip. All rights reserved.</p>
                <button onClick={() => setShowPrivacy(true)} className="underline hover:text-indigo-400 transition-colors">
                    Privacy Statement
                </button>
            </footer>
            {showPrivacy && <PrivacyStatement />}
        </div>
    );
};

export default App;
