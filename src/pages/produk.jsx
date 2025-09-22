import React, { useState, useEffect } from "react";
import Card from "../components/Fragments/Card";
import Counter from "../components/Fragments/Counter";
import Dashbord from "../components/Fragments/Dashbord";
import Footer from "../components/Fragments/Footer";
import NavbarLayout from "../components/Layouts/NavbarLayout";
import { BackEnd } from "../services/api";


const Products = [
  {
    id: 1,
    title: "Produk",
    img: "image/react.jpg",
    Harga: 120000,
    deskripsi: `Ini deskripsi singkat tentang kartu. Gunakan teks ini untuk menjelaskan apa yang ditunjukkan oleh kartu.`,
  },
  {
    id: 1,
    title: "Produk",
    img: "image/react.jpg",
    Harga: 120000,
    deskripsi: `Ini deskripsi singkat tentang kartu. Gunakan teks ini untuk menjelaskan apa yang ditunjukkan oleh kartu.`,
  },
  {
    id: 1,
    title: "Produk",
    img: "image/react.jpg",
    Harga: 120000,
    deskripsi: `Ini deskripsi singkat tentang kartu. Gunakan teks ini untuk menjelaskan apa yang ditunjukkan oleh kartu.`,
  },
  {
    id: 1,
    title: "Produk",
    img: "image/react.jpg",
    Harga: 120000,
    deskripsi: `Ini deskripsi singkat tentang kartu. Gunakan teks ini untuk menjelaskan apa yang ditunjukkan oleh kartu.`,
  },
];


const ProductPage = () => {
  

}


function TypingText() {
  const text = "Halo, selamat datang di Tefalabs! 🚀";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    BackEnd((data) => {
      console.log(data);
    });
  }, []);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <h1 className="text-center text-2xl font-bold text-gray-800 mb-6">
      {displayText}
    </h1>
  );
}

// Komponen utama
export default function Produk() {
  const [cart, setCart] = useState([
    {
      name: "Sepati Lama",
      qty: 1
    }
  ])
  return (
    <>
      <NavbarLayout />
      <Dashbord />

      {/* Text Animate */}
      <TypingText />

      <div className="p-6 flex justify-center gap-4 ">
        <div className="w-3/4 flex flex-wrap">
        {Products.map((Product) => (
          <Card key={Product.id}>
            <Card.Header
              img={Product.img}
              title={Product.title}
              deskripsi={Product.deskripsi}
            />
            <Card.Footer Harga= {Product.Harga} />
          </Card>
        ))}
        </div>
        <div className="w-1/4 ">
          <h1 className="font-bold text-blue-600 ">Cart</h1>
          <ul>
            {cart.map((item) => ( 
            <li key={item.name}>{item.name}</li>
            ))}
          </ul>

        </div>
      </div>

      <div>
        <Counter />
      </div>

      <Footer />
    </>
  );
}
