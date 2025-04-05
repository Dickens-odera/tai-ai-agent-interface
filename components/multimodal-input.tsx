'use client';

import type {
  Attachment,
  ChatRequestOptions,
  CreateMessage,
  Message,
} from 'ai';
import cx from 'classnames';
import type React from 'react';
import {
  useRef,
  useEffect,
  useState,
  useCallback,
  type Dispatch,
  type SetStateAction,
  type ChangeEvent,
  memo,
} from 'react';
import { toast } from 'sonner';
import { useLocalStorage, useWindowSize } from 'usehooks-ts';
import { motion, AnimatePresence } from "framer-motion"
import { sanitizeUIMessages } from '@/lib/utils';

import { ArrowUpIcon, PaperclipIcon, StopIcon } from './icons';
import { PreviewAttachment } from './preview-attachment';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { SuggestedActions } from '@/components/suggested-actions';
import equal from 'fast-deep-equal';
import { TickerSuggestions } from '@/components/ticker-suggestions';
import { useQueryLoading } from '@/hooks/use-query-loading';
import { useTheme } from 'next-themes';
import { Sparkles } from 'lucide-react';

const TICKER_SUGGESTIONS = ['BTC', 'SOL', 'ETH', 'DOGE', 'TRUMP', 'LINK', 'XRP', 'BNB'];

function PureMultimodalInput({
  chatId,
  input,
  setInput,
  isLoading,
  stop,
  attachments,
  setAttachments,
  messages,
  setMessages,
  append,
  handleSubmit,
  className,
}: {
  chatId: string;
  input: string;
  setInput: (value: string) => void;
  isLoading: boolean;
  stop: () => void;
  attachments: Array<Attachment>;
  setAttachments: Dispatch<SetStateAction<Array<Attachment>>>;
  messages: Array<Message>;
  setMessages: Dispatch<SetStateAction<Array<Message>>>;
  append: (
    message: Message | CreateMessage,
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
  handleSubmit: (
    event?: {
      preventDefault?: () => void;
    },
    chatRequestOptions?: ChatRequestOptions,
  ) => void;
  className?: string;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { width } = useWindowSize();
  const {theme} = useTheme()

  useEffect(() => {
    if (textareaRef.current) {
      adjustHeight();
    }
  }, []);

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight + 2}px`;
    }
  };

  const [localStorageInput, setLocalStorageInput] = useLocalStorage(
    'input',
    '',
  );

  useEffect(() => {
    if (textareaRef.current) {
      const domValue = textareaRef.current.value;
      // Prefer DOM value over localStorage to handle hydration
      const finalValue = domValue || localStorageInput || '';
      setInput(finalValue);
      adjustHeight();
    }
    // Only run once after hydration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setLocalStorageInput(input);
  }, [input, setLocalStorageInput]);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = event.target.value;
    setInput(newValue);
    adjustHeight();

    // Handle ticker suggestions
    const lastAtIndex = newValue.lastIndexOf('@');
    if (lastAtIndex !== -1) {
      const textAfterAt = newValue.slice(lastAtIndex + 1);
      const match = textAfterAt.match(/^[A-Za-z]*$/);
      
      if (match) {
        setShowTickerSuggestions(true);
        setTickerFilter(textAfterAt);
        setSelectedIndex(0); // Reset selection when filter changes
        
        // Calculate menu position
        const textarea = textareaRef.current;
        if (textarea) {
          const textBeforeCursor = newValue.slice(0, textarea.selectionStart);
          const span = document.createElement('span');
          span.style.font = window.getComputedStyle(textarea).font;
          span.style.visibility = 'hidden';
          span.style.position = 'absolute';
          span.textContent = textBeforeCursor;
          document.body.appendChild(span);
          
          const rect = textarea.getBoundingClientRect();
          const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight);
          const lines = textBeforeCursor.split('\n');
          const currentLineNumber = lines.length - 1;
          
          setMenuPosition({
            // Position the menu above the cursor
            top: rect.top + window.scrollY + (currentLineNumber * lineHeight) - 8,
            left: rect.left + span.offsetWidth - textBeforeCursor.length * 2,
          });
          
          document.body.removeChild(span);
        }
      } else {
        setShowTickerSuggestions(false);
      }
    } else {
      setShowTickerSuggestions(false);
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadQueue, setUploadQueue] = useState<Array<string>>([]);

  const submitForm = useCallback(() => {
    window.history.replaceState({}, '', `/chat/${chatId}`);

    handleSubmit(undefined, {
      experimental_attachments: attachments,
    });

    setAttachments([]);
    setLocalStorageInput('');

    if (width && width > 768) {
      textareaRef.current?.focus();
    }
  }, [
    attachments,
    handleSubmit,
    setAttachments,
    setLocalStorageInput,
    width,
    chatId,
  ]);

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/files/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const { url, pathname, contentType } = data;

        return {
          url,
          name: pathname,
          contentType: contentType,
        };
      }
      const { error } = await response.json();
      toast.error(error, {
        className: "bg-red-500 text-white"
      });
    } catch (error) {
      toast.error('Failed to upload file, please try again!', {
        className: "bg-red-500 text-white"
      });
    }
  };

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files || []);

      setUploadQueue(files.map((file) => file.name));

      try {
        const uploadPromises = files.map((file) => uploadFile(file));
        const uploadedAttachments = await Promise.all(uploadPromises);
        const successfullyUploadedAttachments = uploadedAttachments.filter(
          (attachment) => attachment !== undefined,
        );

        setAttachments((currentAttachments) => [
          ...currentAttachments,
          ...successfullyUploadedAttachments,
        ]);
      } catch (error) {
        console.error('Error uploading files!', error);
      } finally {
        setUploadQueue([]);
      }
    },
    [setAttachments],
  );

  const [showTickerSuggestions, setShowTickerSuggestions] = useState(false);
  const [tickerFilter, setTickerFilter] = useState('');
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);

  const handleTickerSelect = (ticker: string) => {
    const parts = input.split('@');
    const newInput = parts.slice(0, -1).join('@') + ticker + ' ';
    setInput(newInput);
    setShowTickerSuggestions(false);
    setTickerFilter('');
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const filteredSuggestions = TICKER_SUGGESTIONS.filter(ticker => 
    ticker.toLowerCase().startsWith(tickerFilter.toLowerCase())
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showTickerSuggestions && filteredSuggestions.length > 0) {
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          setSelectedIndex((prev) => 
            prev > 0 ? prev - 1 : filteredSuggestions.length - 1
          );
          break;
        case 'ArrowDown':
          event.preventDefault();
          setSelectedIndex((prev) => 
            prev < filteredSuggestions.length - 1 ? prev + 1 : 0
          );
          break;
        case 'Enter':
          if (!event.shiftKey) {
            event.preventDefault();
            handleTickerSelect(filteredSuggestions[selectedIndex]);
          }
          break;
        case 'Escape':
          event.preventDefault();
          setShowTickerSuggestions(false);
          break;
      }
    } else if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (isLoading) {
        toast.error('Please wait for the model to finish its response!', {
          className: "bg-red-500 text-white"
        });
      } else {
        submitForm();
      }
    }
  };

  return (
    <div className={`relative w-full flex flex-col gap-4 ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`}>

      {messages.length === 0 &&
        attachments.length === 0 &&
        uploadQueue.length === 0 && (
          <div className="text-center mb-8 mt-8">
              <motion.div
                className="inline-flex items-center gap-2 mb-2"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                  >
                    <h1 className="text-4xl font-bold tracking-tight">
                        Hey Champ <span className="inline-block animate-wave origin-bottom-right">👋</span>
                    </h1>
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    >
                    <Sparkles className="h-6 w-6 text-yellow-400" />
                    </motion.div>
              </motion.div>

                <h1 className="text-4xl font-bold tracking-tight mb-4">
                    I am{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500">
                        Tai
                    </span>
              </h1>

              <p className="text-muted-foreground max-w-2xl text-center mx-auto">
                  My main goal is to provide you with detailed, clear, and actionable insights about
                  cryptocurrencies. Whether you're looking for technical analysis, market trends, or specific
                  price information, I'm here to help!
              </p>
            </div>
        )}

      {messages.length === 0 &&
        attachments.length === 0 &&
        uploadQueue.length === 0 && (
          <SuggestedActions append={append} chatId={chatId} />
        )}

      <input
        type="file"
        className="fixed -top-4 -left-4 size-0.5 opacity-0 pointer-events-none"
        ref={fileInputRef}
        multiple
        onChange={handleFileChange}
        tabIndex={-1}
      />

      {(attachments.length > 0 || uploadQueue.length > 0) && (
        <div className="flex flex-row gap-2 overflow-x-scroll scrollbar-hide items-end">
          {attachments.map((attachment) => (
            <PreviewAttachment key={attachment.url} attachment={attachment} />
          ))}

          {uploadQueue.map((filename) => (
            <PreviewAttachment
              key={filename}
              attachment={{
                url: '',
                name: filename,
                contentType: '',
              }}
              isUploading={true}
            />
          ))}
        </div>
      )}

      {showTickerSuggestions && (
        <TickerSuggestions
          suggestions={filteredSuggestions}
          onSelect={handleTickerSelect}
          position={menuPosition}
          selectedIndex={selectedIndex}
        />
      )}

      <Textarea
        ref={textareaRef}
        placeholder="Ask me anything about crypto... type @ to include asset tickers for current prices"
        value={input}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        className={cx(
          'min-h-[24px] max-h-[calc(75dvh)] overflow-hidden resize-none rounded-2xl !text-base pb-10 dark:bg-inherit dark:border-zinc-700',
          className,
        )}
        rows={2}
        autoFocus
      />

      <div className="absolute bottom-0 p-2 w-fit flex flex-row justify-start">
        <AttachmentsButton fileInputRef={fileInputRef} isLoading={isLoading} />
      </div>

      <div className="absolute bottom-0 right-0 p-2 w-fit flex flex-row justify-end">
        {isLoading ? (
          <StopButton stop={stop} setMessages={setMessages} />
        ) : (
          <SendButton
            input={input}
            submitForm={submitForm}
            uploadQueue={uploadQueue}
          />
        )}
      </div>
    </div>
  );
}

export const MultimodalInput = memo(
  PureMultimodalInput,
  (prevProps, nextProps) => {
    if (prevProps.input !== nextProps.input) return false;
    if (prevProps.isLoading !== nextProps.isLoading) return false;
    if (!equal(prevProps.attachments, nextProps.attachments)) return false;

    return true;
  },
);

function PureAttachmentsButton({
  fileInputRef,
  isLoading,
}: {
  fileInputRef: React.MutableRefObject<HTMLInputElement | null>;
  isLoading: boolean;
}) {
  return (
    <Button
      className="rounded-md rounded-bl-lg p-[7px] bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 h-fit text-white dark:border-zinc-700 hover:dark:bg-zinc-900 hover:bg-zinc-200 hover:text-white"
      onClick={(event) => {
        event.preventDefault();
        fileInputRef.current?.click();
      }}
      disabled={isLoading}
      variant="ghost"
    >
      <PaperclipIcon size={14} />
    </Button>
  );
}

const AttachmentsButton = memo(PureAttachmentsButton);

function PureStopButton({
  stop,
  setMessages,
}: {
  stop: () => void;
  setMessages: Dispatch<SetStateAction<Array<Message>>>;
}) {
  const { setQueryLoading } = useQueryLoading();

  return (
    <Button
      className="rounded-full p-1.5 h-fit bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 border dark:border-zinc-600"
      onClick={(event) => {
        event.preventDefault();
        stop();
        setQueryLoading(false, []);
        setMessages((messages) => sanitizeUIMessages(messages));
      }}
    >
      <StopIcon size={14} />
    </Button>
  );
}

const StopButton = memo(PureStopButton);

function PureSendButton({
  submitForm,
  input,
  uploadQueue,
}: {
  submitForm: () => void;
  input: string;
  uploadQueue: Array<string>;
}) {
  return (
    <Button
      className="rounded-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 p-1.5 h-fit border dark:border-zinc-600"
      onClick={(event) => {
        event.preventDefault();
        submitForm();
      }}
      disabled={input.length === 0 || uploadQueue.length > 0}
    >
      <ArrowUpIcon size={14}  />
    </Button>
  );
}

const SendButton = memo(PureSendButton, (prevProps, nextProps) => {
  if (prevProps.uploadQueue.length !== nextProps.uploadQueue.length)
    return false;
  if (prevProps.input !== nextProps.input) return false;
  return true;
});
