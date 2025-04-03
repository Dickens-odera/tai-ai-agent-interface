'use client';

import { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  node?: any;
  inline?: boolean;
  className?: string | undefined | null;
  children?: any;
}

export function CodeBlock({
  node,
  inline,
  className,
  children,
  ...props
}: CodeBlockProps) {
  const [output, setOutput] = useState<string | null>(null);
  const [pyodide, setPyodide] = useState<any>(null);
  const [isDark, setIsDark] = useState<boolean>(true); // Default to dark
  const [copied, setCopied] = useState<boolean>(false); // State for copy feedback
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'text';
  const isPython = language === 'python';
  const codeContent = String(children).replace(/\n$/, '');
  const [tab, setTab] = useState<'code' | 'run'>('code');

  // Detect system theme preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Function to handle copying code to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(codeContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset "Copied!" state after 2 seconds
    });
  };

  // Theme-specific styles for SyntaxHighlighter
  const baseStyle = isDark ? oneDark : oneLight;
  const customStyle = {
    ...baseStyle,
    'code[class*="language-"]': {
      ...baseStyle['code[class*="language-"]'],
      background: 'transparent',
      fontFamily: 'monospace',
      fontSize: '14px',
      color: isDark ? '#e5e7eb' : '#1f2937', // Lighter in dark, darker in light
      textShadow: isDark ? '0 0 2px rgba(59, 130, 246, 0.3)' : 'none',
    },
    'pre[class*="language-"]': {
      ...baseStyle['pre[class*="language-"]'],
      background: 'transparent',
      padding: '0',
      margin: '0',
      border: 'none',
    },
  };

  if (!inline) {
    return (
      <div className="not-prose flex flex-col font-mono">
        {/* Header Bar */}
        <div className={`flex items-center px-4 py-2 border border-gray-500 dark:border-gray-700/50 rounded-t-xl ${
          isDark
            ? 'bg-gradient-to-r from-gray-900 to-gray-800'
            : 'bg-gradient-to-r from-gray-200 to-gray-300'
        }`}>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className={`flex-1 text-center text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {language.toUpperCase()}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setTab('code')}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                tab === 'code'
                  ? isDark
                    ? 'bg-blue-600/20 text-blue-400'
                    : 'bg-blue-500/20 text-blue-600'
                  : isDark
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Code
            </button>
            {isPython && (
              <button
                onClick={() => setTab('run')}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  tab === 'run'
                    ? isDark
                      ? 'bg-blue-600/20 text-blue-400'
                      : 'bg-blue-500/20 text-blue-600'
                    : isDark
                      ? 'text-gray-400 hover:text-gray-300'
                      : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Output
              </button>
            )}
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                copied
                  ? isDark
                    ? 'bg-green-600/20 text-green-400'
                    : 'bg-green-500/20 text-green-600'
                  : isDark
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Code Area */}
        {tab === 'code' && (
          <div className={`relative text-sm w-full overflow-x-auto p-4 border border-gray-500 dark:border-gray-700/50 rounded-b-xl shadow-lg hover:shadow-blue-600/30 transition-shadow duration-300 ${
            isDark
              ? 'bg-gray-900/95 text-gray-100'
              : 'bg-gray-50 text-gray-900'
          }`}>
            <div className={`absolute inset-0 pointer-events-none ${
              isDark
                ? 'bg-gradient-to-br from-blue-500/5 to-purple-500/5'
                : 'bg-gradient-to-br from-blue-400/10 to-purple-400/10'
            }`} />
            <SyntaxHighlighter
              language={language}
              style={customStyle}
              customStyle={{ background: 'transparent' }}
              wrapLines={true}
              showLineNumbers={true}
              lineNumberStyle={{
                color: isDark ? 'rgba(156, 163, 175, 0.5)' : 'rgba(75, 85, 99, 0.7)',
                paddingRight: '1rem',
                fontSize: '12px',
              }}
            >
              {codeContent}
            </SyntaxHighlighter>
          </div>
        )}

        {/* Output Area */}
        {tab === 'run' && output && (
          <div className={`text-sm w-full overflow-x-auto p-4 border border-gray-500 dark:border-gray-700/50 rounded-b-xl shadow-inner ${
            isDark
              ? 'bg-gray-950/90 text-gray-200'
              : 'bg-gray-100 text-gray-800'
          }`}>
            <div className={`absolute inset-0 pointer-events-none ${
              isDark
                ? 'bg-gradient-to-br from-green-500/5 to-teal-500/5'
                : 'bg-gradient-to-br from-green-400/10 to-teal-400/10'
            }`} />
            <code className="relative z-10">{output}</code>
          </div>
        )}
      </div>
    );
  } else {
    return (
      <code
        className={`${className} text-sm py-0.5 px-1.5 rounded-md border shadow-sm hover:shadow-blue-600/20 transition-shadow ${
          isDark
            ? 'bg-gray-800/80 text-gray-200 border-gray-700/30'
            : 'bg-gray-200 text-gray-900 border-gray-300/50'
        }`}
        {...props}
      >
        {children}
      </code>
    );
  }
}