import { useState, useEffect } from 'react';
import React from 'react';

const Footer = () => {


  return (
    <footer className="bg-slate-800 text-slate-100 text-center py-10 mt-auto ">
      <p className="text-sm">
        &copy; 2025 Nando Coy. Dibuat dengan ❤ menggunakan React & Tailwind CSS.
      </p>
      <div className="mt-2 space-x-4">
        <a
          href="#"
          className="text-sky-400 hover:text-sky-300 transition-colors"
        >
          Tentang
        </a>
        <a
          href="#"
          className="text-sky-400 hover:text-sky-300 transition-colors"
        >
          Kontak
        </a>
        <a
          href="#"
          className="text-sky-400 hover:text-sky-300 transition-colors"
        >
          Kebijakan Privasi
        </a>
      </div>
    </footer>
  );
};

export default Footer;
