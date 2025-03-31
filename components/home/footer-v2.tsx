"use client"

import Link from "next/link"
import { Twitter, Github, Linkedin } from "lucide-react"
import images from '@/lib/shared/images';
import Image from "next/image";
import { useTheme } from "next-themes";

export default function Footer() {
  const {theme} = useTheme()

  return (
    <footer className={`border-t bg-background/50 backdrop-blur-sm ${theme === 'light' ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]':''}`}>
      <div className="w-[90%] sm:max-w-5xl mx-auto py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">
            <span className="font-extrabold text-lg text-orange-500">Tai<span className="text-purple-600">AI</span></span>
            </h3>
            <p className="text-muted-foreground">AI-powered crypto trading and market analysis platform.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#features" className="text-muted-foreground hover:text-foreground">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-muted-foreground hover:text-foreground">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/#agents" className="text-muted-foreground hover:text-foreground">
                  AI Agents
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-foreground">
                  About
                </Link>
              </li>
              <li>
                <Link href="#blog" className="text-muted-foreground hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#careers" className="text-muted-foreground hover:text-foreground">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://twitter.com/ajiraPayDefi" target="_blank" className="text-muted-foreground hover:text-foreground">
                <Image src={images.XLogo} className="w-6 h-6" alt="xLogo"/>
              </a>
              <a href="https://discord.com/invite/Ts7CEYp8ss" target="_blank" className="text-muted-foreground hover:text-foreground">
                <Image src={images.DisordLogo} className="w-6 h-6" alt="githubLogo" />
              </a>
              <a href="https://github.com/Tujiajiri-Africa" target="_blank" className="text-muted-foreground hover:text-foreground">
                <Image src={images.GithubLogo} className="w-6 h-6" alt="githubLogo" />
              </a>
              <a href="https://docs.ajirapay.finance" target="_blank" className="text-muted-foreground hover:text-foreground">
                <Image src={images.GitBookLogo} className="w-6 h-6" alt="githubLogo" />
              </a>
              <a href="#" target="_blank" className="text-muted-foreground hover:text-foreground">
                <Image src={images.TelegramLogo} className="w-6 h-6" alt="githubLogo" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TaiAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

