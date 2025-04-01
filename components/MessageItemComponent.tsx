'use client';

import type { ChatRequestOptions, Message } from 'ai';
import cx from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import { memo, useState } from 'react';

import { PencilEditIcon, SparklesIcon } from './icons';
import { Markdown } from '@/components/markdown';
import { MessageActions } from '@/components/message-actions';
import { PreviewAttachment } from './preview-attachment';
import equal from 'fast-deep-equal';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { MessageEditor } from '@/components/message-editor';
import CryptoCard from './prebuilt/tai-responses/price-fetcher/CryptoCard';
import { WeatherCard } from './ui/dashboard/ui/tools/Weathercard';
import { TemperatureConversionCard } from './ui/dashboard/ui/tools/TemperatureConversionCard';
import { IVote } from '@/lib/shared/interfaces';
import { Avatar } from './common/message';
import { ThreeDots } from 'react-loader-spinner';
import TechnicalAnalysisCard from './prebuilt/tai-responses/technical_analysis/technical-card';

const PurePreviewMessage = ({
  chatId,
  message,
  vote,
  isLoading,
  setMessages,
  reload,
  isReadonly,
}: {
  chatId: string;
  message: Message;
  vote: IVote | undefined;
  isLoading: boolean;
  setMessages: (
    messages: Message[] | ((messages: Message[]) => Message[]),
  ) => void;
  reload: (
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
  isReadonly: boolean;
}) => {
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  return (
    <AnimatePresence>
      <motion.div
        className="w-full mx-auto max-w-5xl px-4 group/message"
        initial={{ y: 5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        data-role={message.role}
      >
        <div
          className={cn(
            'flex gap-4 w-full group-data-[role=user]/message:ml-auto group-data-[role=user]/message:max-w-2xl',
            {
              'w-full': mode === 'edit',
              'group-data-[role=user]/message:w-fit': mode !== 'edit',
            },
          )}
        >
          <div className="flex flex-col gap-2 w-full">
            {message.experimental_attachments && (
              <div className="flex flex-row justify-end gap-2">
                {message.experimental_attachments.map((attachment) => (
                  <PreviewAttachment
                    key={attachment.url}
                    attachment={attachment}
                  />
                ))}
              </div>
            )}

            {message.content && mode === 'view' && (
              <div className="flex flex-row gap-2 items-start">
                {message.role === 'user' && !isReadonly && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        className="px-2 h-fit rounded-full text-muted-foreground opacity-0 group-hover/message:opacity-100"
                        onClick={() => {
                          setMode('edit');
                        }}
                      >
                        <PencilEditIcon />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Edit message</TooltipContent>
                  </Tooltip>
                )}

                <div
                  className={cn('flex flex-col gap-4', {
                    'bg-primary text-primary-foreground px-3 py-2 rounded-xl':
                      message.role === 'user',
                  })}
                >
                  <Markdown>{message.content as string}</Markdown>
                </div>
              </div>
            )}

            {message.content && mode === 'edit' && (
              <div className="flex flex-row gap-2 items-start">
                <div className="size-8" />

                <MessageEditor
                  key={message.id}
                  message={message}
                  setMode={setMode}
                  setMessages={setMessages}
                  reload={reload}
                />
              </div>
            )}

            {message.toolInvocations && message.toolInvocations.length > 0 && (
              <div className="flex flex-col gap-4">
                {message.toolInvocations.map((toolInvocation) => {
                  const { toolName, toolCallId, state, args } = toolInvocation;

                  if (state === 'result') {
                    const { result } = toolInvocation;
                    return (
                      <div key={toolCallId}>
                        {
                         toolName === "technicalAnaLyzer" ? (
                          <TechnicalAnalysisCard 
                            cci={result?.cci}
                            obv={result?.obv}
                            atr={result?.atr}
                            ichimokuA={result?.ichimokuA}
                            ichimokuB={result?.ichimokuB}
                            macdDiff={result?.macdDiff}
                            stochD={result?.stochD}
                            stochK={result?.stochK}
                            timestamp={result?.timestamp}
                            trend={result?.trend}
                            bbLower={result?.bbLower} 
                            bbUpper={result?.bbUpper} 
                            bbMiddle={result?.bbMiddle} 
                            symbol={result?.symbol}
                            close={result?.close}
                            ema20={result?.ema20}
                            high={result?.high}
                            low={result?.low}
                            macd={result?.macd}
                            macdSignal={result?.macdSignal}
                            open={result?.open}
                            rsi={result?.rsi}
                            sma20={result?.sma20}
                            ticker={result?.ticker}
                          />
                        )
                        :
                        toolName === 'tokenPriceTool' ? (
                          <CryptoCard 
                                change24h={result.change24h} 
                                price={result.price} 
                                name={result.name} 
                                symbol={result.symbol} 
                            />
                        ) : toolName === 'weather' ? (
                          <WeatherCard 
                            location={result.location} 
                            temperature={result.temperature} 
                        />
                        ) : toolName === 'convertFahrenheitToCelsius' ? (
                           <TemperatureConversionCard
                                fahrenheit={toolInvocation.args.temperature}
                                celsius={result.celsius}
                            />
                        ) 
                        
                        :
                        (
                          <pre>{JSON.stringify("Data fetched", null, 2)}</pre>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div key={toolCallId} />
                  );
                })}
              </div>
            )}

            {!isReadonly && (
              <MessageActions
                key={`action-${message.id}`}
                chatId={chatId}
                message={message}
                vote={vote}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export const PreviewMessage = memo(
  PurePreviewMessage,
  (prevProps, nextProps) => {
    if (prevProps.isLoading !== nextProps.isLoading) return false;
    if (prevProps.message.content !== nextProps.message.content) return false;
    if (
      !equal(
        prevProps.message.toolInvocations,
        nextProps.message.toolInvocations,
      )
    )
      return false;
    if (!equal(prevProps.vote, nextProps.vote)) return false;

    return true;
  },
);

export const ThinkingMessage = () => {
  const role = 'assistant';

  return (
    <motion.div
      className="w-full mx-auto max-w-3xl px-4 group/message "
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 1 } }}
      data-role={role}
    >
      <div
        className={cx(
          'flex gap-4 group-data-[role=user]/message:px-3 w-full group-data-[role=user]/message:w-fit group-data-[role=user]/message:ml-auto group-data-[role=user]/message:max-w-2xl group-data-[role=user]/message:py-2 rounded-xl',
          {
            'group-data-[role=user]/message:bg-muted': true,
          },
        )}
      >
        <div className="size-8 flex items-center rounded-full justify-center ring-1 shrink-0 ring-border">
          <Avatar isUser={false}/>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <div className="flex flex-col gap-4 text-muted-foreground text-sm">
            
            <div className='flex flex-row items-center justify-start gap-1'>
              Thinking
              <ThreeDots
                  visible={true}
                  height="20"
                  width="20"
                  color="#ea580c"
                  radius="9"
                  ariaLabel="three-dots-loading"
                  wrapperStyle={{}}
                  wrapperClass=""
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const LoadingMessage = ({ loadingMessages }: { loadingMessages: string[] }) => {
  const role = 'assistant';

  return (
    <motion.div
      className="w-full mx-auto max-w-3xl px-4 group/message "
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 1 } }}
      data-role={role}
    >
      <div
        className={cx(
          'flex gap-4 group-data-[role=user]/message:px-3 w-full group-data-[role=user]/message:w-fit group-data-[role=user]/message:ml-auto group-data-[role=user]/message:max-w-2xl group-data-[role=user]/message:py-2 rounded-xl',
          {
            'group-data-[role=user]/message:bg-muted': true,
          },
        )}
      >
        <div className="flex flex-col gap-2 w-full">
          <div className="flex flex-col gap-4 text-muted-foreground">
            {loadingMessages.map((message, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent text-[#ea580c] align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
                <span className="text-sm text-foreground">{message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
