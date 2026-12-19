import "./globals.css";
export const viewport={width:"device-width",initialScale:1,viewportFit:"cover" as const,themeColor:"#000000"};
export const metadata={title:"24HOURS",appleWebApp:{capable:true,title:"24HOURS",statusBarStyle:"black-translucent" as const},description:"Global football & basketball hub"};
export default function Root({children}:{children:React.ReactNode}){return <html lang="ar"><head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Great+Vibes&family=Playfair+Display:wght@600;900&family=Montserrat:wght@500;700&family=Inter:wght@400;500;600&family=Tajawal:wght@400;500;700;900&display=swap"/>
</head><body>{children}</body></html>}
