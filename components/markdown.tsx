'use client';

import Link from 'next/link';
import React, { memo, useMemo, useState, useEffect } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math'; // For parsing LaTeX in markdown
import rehypeKatex from 'rehype-katex'; // For rendering LaTeX
import { InlineMath, BlockMath } from 'react-katex';
import { CodeBlock } from './code-block';

// Simple heuristic to detect mathematical expressions
const detectMath = (text: string): string => {
  const mathPatterns = [
    /\b\d+\s*[\+\-\*\/]\s*\d+\b/, // Basic arithmetic (e.g., 2 + 3)
    /\b[a-zA-Z]\^\d+\b/, // Exponents (e.g., x^2)
    /\b\d+[a-zA-Z]\b/, // Coefficients (e.g., 2x)
    /=|≤|≥|≈|∫|∑|√/, // Common math symbols
  ];

  // If already wrapped in $ or $$, return as-is
  if ((text.startsWith('$') && text.endsWith('$')) || (text.startsWith('$$') && text.endsWith('$$'))) {
    return text;
  }

  // Split text into lines and check each
  const lines = text.split('\n');
  const processedLines = lines.map((line) => {
    if (mathPatterns.some((pattern) => pattern.test(line))) {
      // Wrap standalone math lines in $$...$$, inline in $...$
      if (line.trim().length < 50 && !line.includes(' ')) {
        return `$${line}$`; // Inline for short, single-term expressions
      }
      return `$$${line}$$`; // Block for longer or complex expressions
    }
    return line;
  });

  return processedLines.join('\n');
};

const components: Partial<Components> = {
  // @ts-expect-error
  code: ({ node, inline, className, children, ...props }) => {
    const content = String(children).replace(/\n$/, '');
    if (inline && className === 'language-math') {
      return <InlineMath math={content} />;
    }
    
    return <CodeBlock inline={inline} className={className} {...props}>{children}</CodeBlock>;
  },
  pre: ({ children }) => <>{children}</>,
  ol: ({ node, children, ...props }) => (
    <ol className="list-decimal list-outside ml-4" {...props}>
      {children}
    </ol>
  ),
  li: ({ node, children, ...props }) => (
    <li className="py-1" {...props}>
      {children}
    </li>
  ),
  ul: ({ node, children, ...props }) => (
    <ul className="list-disc list-outside ml-4" {...props}>
      {children}
    </ul>
  ),
  strong: ({ node, children, ...props }) => (
    <span className="font-semibold" {...props}>
      {children}
    </span>
  ),
  a: ({ node, children, ...props }) => (
    // @ts-expect-error
    <Link
      className="text-purple-500 hover:underline dark:text-purple-400"
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children}
    </Link>
  ),
  h1: ({ node, children, ...props }) => (
    <h1 className="text-3xl font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h1>
  ),
  h2: ({ node, children, ...props }) => (
    <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h2>
  ),
  h3: ({ node, children, ...props }) => (
    <h3 className="text-xl font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h3>
  ),
  h4: ({ node, children, ...props }) => (
    <h4 className="text-lg font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h4>
  ),
  h5: ({ node, children, ...props }) => (
    <h5 className="text-base font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h5>
  ),
  h6: ({ node, children, ...props }) => (
    <h6 className="text-sm font-semibold mt-6 mb-2 text-gray-900 dark:text-gray-100" {...props}>
      {children}
    </h6>
  ),
  // Block math (e.g., $$x^2 + y^2 = z^2$$)
  p: ({ node, children, ...props }) => {
    const childString = String(children);
    if (childString.startsWith('$$') && childString.endsWith('$$')) {
      const mathContent = childString.slice(2, -2).trim();
      return (
        <div className="relative my-4 font-mono text-sm w-full bg-gray-100 dark:bg-gray-900/95 p-4 border border-gray-500 dark:border-gray-700/50 rounded-xl shadow-lg hover:shadow-blue-600/30 transition-shadow duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 to-purple-500/25 dark:from-blue-500/5 dark:to-purple-500/5 pointer-events-none" />
          {/* Header Bar */}
          <div className="absolute -top-6 left-0 right-0 flex items-center px-4 py-2 bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-900 dark:to-gray-800 border border-gray-500 dark:border-gray-700/50 rounded-t-xl">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 text-center text-xs text-gray-700 dark:text-gray-400">
              MATH
            </div>
          </div>
          <BlockMath math={mathContent} />
        </div>
      );
    }
    return <p className="my-2 text-gray-800 dark:text-gray-200" {...props}>{children}</p>;
  },
};

const remarkPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [rehypeKatex];

const NonMemoizedMarkdown = ({ children }: { children: string }) => {
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Process the LLM response to detect and wrap math
  const processedContent = useMemo(() => detectMath(children), [children]);

  return (
    <ReactMarkdown
      remarkPlugins={remarkPlugins}
      rehypePlugins={rehypePlugins}
      components={components}
    >
      {processedContent}
    </ReactMarkdown>
  );
};

export const Markdown = memo(
  NonMemoizedMarkdown,
  (prevProps, nextProps) => prevProps.children === nextProps.children,
);