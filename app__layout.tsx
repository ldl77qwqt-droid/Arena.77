import "./globals.css";
export const metadata={title:"ARENA X",description:"Global football & basketball hub"};
export default function Root({children}:{children:React.ReactNode}){return <html lang="ar"><head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;900&family=Montserrat:wght@500;700&family=Inter:wght@400;500;600&family=Tajawal:wght@400;500;700;900&display=swap"/>
</head><body>{children}</body></html>}
