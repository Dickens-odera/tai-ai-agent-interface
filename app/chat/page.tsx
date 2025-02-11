"use client"

import { useChat } from "ai/react"
import { AppSidebar } from "@/components/gen-ui-v2/Sidebar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { WeatherCard } from "@/components/ui/dashboard/ui/tools/Weathercard"
import { TemperatureConversionCard } from "@/components/ui/dashboard/ui/tools/TemperatureConversionCard"
import { useState, useRef, useEffect } from "react"
import PriceResultComponent from "@/components/prebuilt/tai-responses/price-fetcher/price-result"
import { Comment, ThreeDots } from "react-loader-spinner"
import { Avatar } from "@/components/common/message"
import { AIMessageText, HumanMessageText } from "@/components/prebuilt/message"
import CryptoCard from "@/components/prebuilt/tai-responses/price-fetcher/CryptoCard"
import { INITIAL_QUESTIONS } from "@/components/ui/dashboard/agents"
import BgGradient from "@/components/common/bg-gradient"
import {SendIcon} from "lucide-react"

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, stop , error, reload, setInput} = useChat({
    api: "/api/chat",
    maxSteps: 5, //5
  })

  const [textareaHeight, setTextareaHeight] = useState("auto")
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const formRef = useRef<HTMLFormElement>(null);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    handleInputChange(e)
    adjustTextareaHeight()
  }

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
      setTextareaHeight(`${textareaRef.current.scrollHeight}px`)
    }
  }

  useEffect(() => {
    adjustTextareaHeight()
  }, [input, textareaRef])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as any)
    }
  }

  const onClickQuestion = (value: string) => {
    setInput(value);
    setTimeout(() => {
      formRef.current?.dispatchEvent(
        new Event("submit", {
          cancelable: true,
          bubbles: true,
        }),
      );
    }, 1);
  };

  return (
    <SidebarProvider className="bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="flex h-screen  w-full sm:w-[90%] mx-auto ">
        
        <AppSidebar />
        <SidebarInset className="flex-1 overflow-hidden flex flex-col mt-4">
          <Card className="flex-1 overflow-hidden flex flex-col bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <CardHeader>
              {
                messages.length > 0 ? (
                  <>
                    <CardTitle></CardTitle>
                  </>
                ):

                (
                  <>
                    <CardTitle>Start a conversation with Tai</CardTitle>
                  </>
                )
              }
            </CardHeader>
            <CardContent className="flex-1 overflow-scroll h-full scrollbar-hide pb-4">
              
              {messages.map((m, index) => (
                <div key={m.content} className="mb-4 flex flex-row items-start gap-2 justify-start"> 
                  {m.role === "assistant" && m.toolInvocations ? (
                    m.toolInvocations.map((tool:any, index) => {
                      const { toolName, toolCallId, state } = tool;
                      
                      if(state === "result"){
                        if (toolName === "weather") {
                          const { location, temperature } = tool.result as { location: string; temperature: number }
                          return <WeatherCard key={index} location={location} temperature={temperature} />
                        }else if (toolName === "convertFahrenheitToCelsius") {
                          const { celsius } = tool.result as { celsius: number }
                          return (
                            <TemperatureConversionCard
                              key={index}
                              fahrenheit={tool.parameters.temperature}
                              celsius={celsius}
                            />
                          )
                        }else if(toolName === "tokenPriceTool"){
                          const {symbol, price, name, change24h} = tool.result as { symbol: string, price: number, change24h: number, name: string }
                          return <CryptoCard change24h={change24h} price={price} name={name} symbol={symbol} />
                        }
                      }
                      
                      return null
                    })
                  ) : (
                    <>
                      {
                        m.role === "user" ? (
                          <>
                                <HumanMessageText content={m.content} />
                          </>
                        ):(
                          <>
                            <AIMessageText content={m.content} />
                          </>
                        )
                      }
                    </>
                  )}
                </div>
              ))}

                      {messages.length === 0 && (
                        <div className="mt-4 md:mt-6 grid md:grid-cols-2 gap-2 md:gap-4">
                          {INITIAL_QUESTIONS.map((message, idx) => {
                            return (
                              <button
                                key={idx}
                                type="button"
                                className="cursor-pointer select-none text-left bg-white font-normal
                                border border-gray-200 rounded-xl p-3 md:px-4 md:py-3
                                hover:bg-zinc-50 hover:scale-105 hover:border-zinc-400 transition-all duration-500 ease-in-out hover:mx-2"
                                onClick={() => onClickQuestion(message.content)}
                              >
                                {message.content}
                              </button>
                            );
                          })}
                        </div>
                      )}

            {isLoading && (
                   <div className="flex flex-row gap-1 items-center justify-start">
                      <Avatar isUser={false} />
                      <p>Thinking</p>
                      <ThreeDots
                        visible={true}
                        height="20"
                        width="20"
                        color="purple"
                        radius="9"
                        ariaLabel="three-dots-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                        />
                   </div>
                  )}

                {error && (
                        <>
                          <div className="mb-1">Something went wrong.</div>
                          <Button type="button" onClick={() => reload()}>
                            Try again
                          </Button>
                        </>
                      )}
            </CardContent>
          </Card>
          <div className="p-4 bg-background border-t bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <form ref={formRef} onSubmit={handleSubmit} className="flex space-x-2 bottom-2 left-0 right-0 items-center justify-center">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={handleTextareaChange}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about the crypto markets..."
                className="flex-grow resize-none overflow-hidden"
                style={{ height: textareaHeight }}
                rows={1}
                readOnly={isLoading}
              />
              <Button disabled={isLoading} type="submit" className="bg-gradient-to-r from-orange-600 to-purple-600 hover:from-purple-600 hover:to-orange-600"><SendIcon/></Button>
            </form>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

