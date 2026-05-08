

import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";



const PoppinsFont = Poppins({
     variable:"--font-poppins",
     subsets:["latin"],
     weight:["100","200","300","400","500"]
});


export const MonSeerat = Montserrat({
  variable:"--font-montserrat",
  subsets:["latin"],
  weight:["100","200","300","400","500"]
});

export const metadata = {
  title: 'BST Dragon news portal in bangladesh',
  description: 'dragon news',
}



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`h-full antialiased`}
    >
      <body className={`${PoppinsFont.className} min-h-full flex flex-col`}>
     
        {children}
        
        </body>
    </html>
  );
}
