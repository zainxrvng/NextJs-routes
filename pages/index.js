import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Products from "@/components/Products";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export async function getStaticProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();

  if (data) {
    return {
      props: { data },
    };
  }
}



export default function Home( {data} ) {
  return (
    <div>
      <Products productsdata = {data}/>
    </div>
  );
}
