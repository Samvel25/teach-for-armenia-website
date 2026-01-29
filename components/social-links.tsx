import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"

interface SocialLinksProps {
  className?: string
  iconClassName?: string
  variant?: "default" | "muted"
}

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/teachforarmenia",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/teachforarmenia",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/teach-for-armenia",
    icon: Linkedin,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/Aborigenanush",
    icon: Twitter,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@teachforarmenia",
    icon: Youtube,
  },
]

export function SocialLinks({ className, iconClassName, variant = "default" }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialLinks.map((social) => (
        <Link
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "transition-colors",
            variant === "default" && "text-muted-foreground hover:text-foreground",
            variant === "muted" && "text-muted-foreground/70 hover:text-muted-foreground",
          )}
          aria-label={`Follow us on ${social.name}`}
        >
          <social.icon className={cn("h-5 w-5", iconClassName)} />
        </Link>
      ))}
    </div>
  )
}
