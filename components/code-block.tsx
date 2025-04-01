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

  // Theme-specific styles for SyntaxHighlighter
  const baseStyle = isDark ? oneDark : oneLight;
  const customStyle = {
    ...baseStyle,
    'code[class*="language-"]': {
      ...baseStyle['code[class*="language-"]'],
      background: 'transparent',
      fontFamily: 'monospace',
      fontSize: '14px',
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
        <div className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-900 dark:to-gray-800 border border-gray-500 dark:border-gray-700/50 rounded-t-xl">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 text-center text-xs text-gray-700 dark:text-gray-400">
            {language.toUpperCase()}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setTab('code')}
              className={`px-2 py-1 text-xs rounded-md transition-colors ${
                tab === 'code'
                  ? 'bg-blue-600/20 text-blue-700 dark:text-blue-400'
                  : 'text-gray-600 hover:text-gray-800 dark:hover:text-gray-300'
              }`}
            >
              Code
            </button>
            {isPython && (
              <button
                onClick={() => setTab('run')}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  tab === 'run'
                    ? 'bg-blue-600/20 text-blue-700 dark:text-blue-400'
                    : 'text-gray-600 hover:text-gray-800 dark:hover:text-gray-300'
              }`}
              >
                Output
              </button>
            )}
          </div>
        </div>

        {/* Code Area */}
        {tab === 'code' && (
          <div className="relative text-sm w-full overflow-x-auto bg-gray-100 dark:bg-gray-900/95 p-4 border border-gray-500 dark:border-gray-700/50 rounded-b-xl text-gray-900 dark:text-gray-100 shadow-lg hover:shadow-blue-600/30 transition-shadow duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 to-purple-500/25 dark:from-blue-500/5 dark:to-purple-500/5 pointer-events-none" />
            <SyntaxHighlighter
              language={language}
              style={customStyle}
              customStyle={{ background: 'transparent' }}
              wrapLines={true}
              showLineNumbers={true}
              lineNumberStyle={{
                color: isDark ? 'rgba(156, 163, 175, 0.5)' : 'rgba(75, 85, 99, 0.5)',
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
          <div className="text-sm w-full overflow-x-auto bg-gray-200 dark:bg-gray-950/90 p-4 border border-gray-500 dark:border-gray-700/50 rounded-b-xl text-gray-800 dark:text-gray-200 shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/25 to-teal-500/25 dark:from-green-500/5 dark:to-teal-500/5 pointer-events-none" />
            <code className="relative z-10">{output}</code>
          </div>
        )}
      </div>
    );
  } else {
    return (
      <code
        className={`${className} text-sm bg-gray-300 dark:bg-gray-800/80 py-0.5 px-1.5 rounded-md text-gray-900 dark:text-gray-200 border border-gray-400 dark:border-gray-700/30 shadow-sm hover:shadow-blue-600/20 transition-shadow`}
        {...props}
      >
        {children}
      </code>
    );
  }
}