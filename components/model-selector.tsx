'use client';

import { startTransition, useMemo, useOptimistic, useState } from 'react';

import { saveModelId } from '@/actions/chat'; 
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { models } from '@/lib/ai/models';
import { cn } from '@/lib/utils';

import { CheckCircleFillIcon, ChevronDownIcon } from './icons';
import {Badge} from '@/components/ui/badge'
import { useGlobalContext } from '@/hooks/useGlobalContext';
import { ZapIcon } from 'lucide-react';

const ModelShimmerLoader = () => {
  const rows = Array.from({ length: 4 });

  return (
    <div className="flex flex-col gap-1">
      {rows.map((_, index) => (
        <div
          key={index}
          className={cn(
            "gap-4 flex flex-row justify-between items-center p-2 rounded-md",
            "bg-gray-100 dark:bg-gray-800 animate-pulse"
          )}
        >
          <div className="flex flex-col gap-1 items-start">
            <div className="flex flex-row items-start gap-2">
              <div className="h-5 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
              {index % 2 === 0 && (
                <div className="h-5 w-10 bg-gray-300 dark:bg-gray-600 rounded-full" />
              )}
            </div>
            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded" />
          </div>

          <div className="h-5 w-5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
      ))}
    </div>
  );
};

  
export function ModelSelector({
  selectedModelId,
  className,
}: {
  selectedModelId: string;
} & React.ComponentProps<typeof Button>) {
  const [open, setOpen] = useState(false);
  const [optimisticModelId, setOptimisticModelId] =
    useOptimistic(selectedModelId);

    const {isDataLoaded, userSubscriptionPlan} = useGlobalContext()

  const selectedModel = useMemo(
    () => models.find((model) => model.id === optimisticModelId),
    [optimisticModelId],
  );

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        asChild
        className={cn(
          'w-fit data-[state=open]:bg-accent data-[state=open]:text-accent-foreground',
          className,
        )}
      >
        <Button variant="outline" className="md:px-2 md:h-[34px]">
          {selectedModel?.label}
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[300px] gap-10">
        {
            !isDataLoaded.subscription ? (
                <>
                    <ModelShimmerLoader />
                </>
            ):(
                <>
                  <span className='text-xs mx-2'>Select your preferred language model</span>
                        {models.filter((model) => model.isPlatfornmActivated).map((model) => (
                            <DropdownMenuItem
                                key={model.id}
                                onSelect={() => {
                                setOpen(false);

                                startTransition(() => {
                                    setOptimisticModelId(model.id);
                                    saveModelId(model.id);
                                });
                                }}
                                disabled={model.isPro && !userSubscriptionPlan}
                                className="gap-4 group/item flex flex-row justify-between items-center"
                                data-active={model.id === optimisticModelId}
                            >
                                <div className="flex flex-col gap-1 items-start">
                                <div className='flex flex-row items-center justify-start gap-2'>
                                    {model.label} 
                                    {model.isPro && !userSubscriptionPlan &&(
                                    <>
                                     <Badge className="flex flex-row items-center justify-start bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600 text-xs text-white font-semibold">
                                      <ZapIcon className='size-4'/>
                                        Pro
                                      </Badge>
                                        
                                    </>
                                    )
                                    }
                                </div>
                                {model.description && (
                                    <div className="text-xs text-muted-foreground">
                                    {model.description}
                                    </div>
                                )}
                                </div>
                                <div className="text-foreground dark:text-foreground opacity-0 group-data-[active=true]/item:opacity-100">
                                <CheckCircleFillIcon />
                                </div>
                            </DropdownMenuItem>
        ))}
                </>
            )
        }

      </DropdownMenuContent>
    </DropdownMenu>
  );
}
