'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ChatRequestOptions, CreateMessage, Message } from 'ai';
import { memo } from 'react';

interface SuggestedActionsProps {
  chatId: string;
  append: (
    message: Message | CreateMessage,
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
}

function PureSuggestedActions({ chatId, append }: SuggestedActionsProps) {
  const suggestedActions = [
    {
      title: 'What is the current price',
      label: 'of Bitcoin?',
      mobileTitle: 'Current price',
      mobileLabel: 'of BTC today',
      action: 'What is the current price of Bitcoin?',
    },
    {
      title: 'Compare the price',
      label: 'of Ethereum to that of Solana',
      mobileTitle: 'Ethereum price ',
      mobileLabel: 'overview',
      action: 'Compare the price of Ethereum to that of Solana',
    },
    {
      title: 'How has Bitcoin\'s price',
      label: 'changed over the past year?',
      mobileTitle: 'Price history',
      mobileLabel: 'of BTC over the last year',
      action: 'How has Bitcoin\'s price changed over the past year?',
    },
    {
      title: 'Perform some technical analysis',
      label: 'on Bitcoin',
      mobileTitle: 'Technical Analysis',
      mobileLabel: 'on Bitcoin',
      action: 'Perform some technical analysis on Bitcoin',
    },
  ];

  return (
    <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 w-full ">
      {suggestedActions.map((suggestedAction, index) => (
        <motion.div
          exit={{ opacity: 0, y: 20 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03, rotateZ: 0.5 }}
          whileTap={{ scale: 0.98 }}
          transition={{ delay: 0.05 * index }}
          key={`suggested-action-${suggestedAction.title}-${index}`}
          className="block  hover:scale-105 hover:border-zinc-400 transition-all duration-500 ease-in-out hover:mx-2 cursor-pointer"
        >
          <Button
            variant="ghost"
            onClick={async () => {
              window.history.replaceState({}, '', `/chat/${chatId}`);
              append({
                role: 'user',
                content: suggestedAction.action,
              });
            }}
            className="text-left border rounded-xl px-4 py-3.5 text-sm flex-1 gap-1 sm:flex-col w-full max-w-[calc(100vw-2rem)] h-auto justify-start items-start break-words"
          >
            <span className="font-medium break-words">
              <span className="hidden sm:inline">{suggestedAction.title}</span>
              <span className="sm:hidden">{suggestedAction.mobileTitle}</span>
            </span>
            <span className="text-muted-foreground break-words">
              <span className="hidden sm:inline">{suggestedAction.label}</span>
              <span className="sm:hidden">{suggestedAction.mobileLabel}</span>
            </span>
          </Button>
        </motion.div>
      ))}
    </div>
  );
}

export const SuggestedActions = memo(PureSuggestedActions, () => true);
