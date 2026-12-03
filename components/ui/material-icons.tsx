"use client"

import AllInclusive from "@mui/icons-material/AllInclusive"
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined"
import PersonOutlined from "@mui/icons-material/PersonOutlined"
import Android from "@mui/icons-material/Android"
import Apple from "@mui/icons-material/Apple"
import ArrowBack from "@mui/icons-material/ArrowBack"
import Autorenew from "@mui/icons-material/Autorenew"
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined"
import DesignServicesOutlined from "@mui/icons-material/DesignServicesOutlined"
import Download from "@mui/icons-material/Download"
import GitHub from "@mui/icons-material/GitHub"
import Language from "@mui/icons-material/Language"
import LightModeOutlined from "@mui/icons-material/LightModeOutlined"
import LinkedIn from "@mui/icons-material/LinkedIn"
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined"
import MailOutlined from "@mui/icons-material/MailOutlined"
import NorthEast from "@mui/icons-material/NorthEast"
import PhoneOutlined from "@mui/icons-material/PhoneOutlined"
import Schedule from "@mui/icons-material/Schedule"
import Shop from "@mui/icons-material/Shop"
import Translate from "@mui/icons-material/Translate"
import WorkOutlined from "@mui/icons-material/WorkOutlined"
import YouTube from "@mui/icons-material/YouTube"
import { type ComponentProps, type ElementType, forwardRef } from "react"

type IconProps = Omit<ComponentProps<"svg">, "size"> & {
  size?: number | string
}

function resolveTailwindSize(className?: string): string | undefined {
  if (!className) return undefined
  const match = className.match(/(?:^|\s)(?:size|w|h)-(\d+(?:\.\d+)?)(?=\s|$)/)
  if (!match) return undefined
  const value = Number.parseFloat(match[1])
  if (Number.isNaN(value)) return undefined
  return `${value * 0.25}rem`
}

function materialIcon(Glyph: ElementType) {
  return forwardRef<SVGSVGElement, IconProps>(function MaterialIcon(
    { size, style, color, fontSize, className, ...props },
    ref
  ) {
    const resolvedSize = size ?? resolveTailwindSize(className) ?? "1rem"
    return (
      <Glyph
        ref={ref}
        className={className}
        {...props}
        style={{
          color,
          fontSize: fontSize ?? resolvedSize,
          width: resolvedSize,
          height: resolvedSize,
          flexShrink: 0,
          ...style,
        }}
      />
    )
  })
}

export const IconArrowBackUp = materialIcon(ArrowBack)
export const IconCalendar = materialIcon(CalendarMonthOutlined)
export const IconUser = materialIcon(PersonOutlined)
export const IconArrowUpRight = materialIcon(NorthEast)
export const IconBrandAndroid = materialIcon(Android)
export const IconBrandApple = materialIcon(Apple)
export const IconBrandFigma = materialIcon(DesignServicesOutlined)
export const IconBrandGithub = materialIcon(GitHub)
export const IconBrandGooglePlay = materialIcon(Shop)
export const IconBrandLinkedin = materialIcon(LinkedIn)
export const IconBrandYoutube = materialIcon(YouTube)
export const IconBriefcase = materialIcon(WorkOutlined)
export const IconClock = materialIcon(Schedule)
export const IconDownload = materialIcon(Download)
export const IconInfinity = materialIcon(AllInclusive)
export const IconLanguage = materialIcon(Translate)
export const IconLoader2 = materialIcon(Autorenew)
export const IconMail = materialIcon(MailOutlined)
export const IconMapPin = materialIcon(LocationOnOutlined)
export const IconMoon = materialIcon(DarkModeOutlined)
export const IconPhone = materialIcon(PhoneOutlined)
export const IconSun = materialIcon(LightModeOutlined)
export const IconWorld = materialIcon(Language)
