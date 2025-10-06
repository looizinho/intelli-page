'use client'
import { useState } from 'react'
import Modal from '@/components/Modal'



export default function Home() {
  const [open, setOpen] = useState(false)
  return (
    <main className="text-gray-100 antialiased">
      {/* Header */}
      <header className="p-4 md:px-8 bg-gray-900 shadow-lg sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-indigo-400">looizinho</a>
          <nav className="hidden md:flex space-x-6">
            <a href="#recursos" className="text-gray-300 hover:text-indigo-400 transition">Recursos</a>
            <a href="#depoimentos" className="text-gray-300 hover:text-indigo-400 transition">Depoimentos</a>
            <a href="#contato" className="text-gray-300 hover:text-indigo-400 transition">Contato</a>
          </nav>
          <a href="#contato"
            className="hidden sm:block px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition duration-300">
            Iniciar Projeto
          </a>
          <button className="md:hidden text-gray-300 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 md:py-32 text-center bg-gray-950">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="bg-gradient-to-r from-indigo-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Transforme Sua Presença
            </span>{" "}
            Digital.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Estratégias inovadoras, design de ponta e tecnologia para o crescimento acelerado do seu negócio online.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#contato"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold rounded-xl shadow-xl transform transition duration-300 hover:scale-105">
              Comece Seu Projeto Agora
            </a>
            <a href="#recursos"
              className="px-8 py-4 bg-gray-700 hover:bg-gray-600 text-gray-200 text-lg font-bold rounded-xl shadow-md transform transition duration-300 hover:scale-105">
              Ver Nossos Serviços
            </a>
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16">
            O Que Nos Torna <span className="text-indigo-400">Únicos</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Design Responsivo",
                desc: "Sites modernos e otimizados que se adaptam a qualquer dispositivo: celular, tablet ou desktop.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M9.75 17L9 20l-1 1h8l-1-1v-3.25M7 7h10a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2z" />
                )
              },
              {
                title: "SEO e Performance",
                desc: "Implementamos as melhores práticas para que seu site apareça no topo das buscas.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                )
              },
              {
                title: "Suporte 24/7",
                desc: "Equipe pronta para oferecer o suporte contínuo que você precisa.",
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M18.364 5.636l-3.536 3.536m0 0l-3.536 3.536m3.536-3.536a5 5 0 110 7.072 5 5 0 010-7.072zm-3.536 3.536L5.636 18.364" />
                )
              }
            ].map((f, i) => (
              <div key={i}
                className="p-8 bg-gray-900 rounded-xl shadow-2xl hover:shadow-indigo-500/50 transform hover:scale-[1.02] transition">
                <div className="text-indigo-400 mb-4 inline-block p-3 rounded-full bg-indigo-900/50">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {f.icon}
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
                <p className="text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">
            O que nossos <span className="text-indigo-400">Clientes Dizem</span>
          </h2>
          <div className="bg-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl border border-indigo-700/50">
            <blockquote className="italic text-2xl text-gray-300 leading-relaxed">
              “Desde que reformulamos nosso site com a looizinho, nossas conversões dobraram. Design impecável e suporte ágil.”
            </blockquote>
            <div className="mt-8">
              <p className="font-bold text-indigo-400 text-lg">Ana Paula Guedes</p>
              <p className="text-sm text-gray-500">CEO, TechInova Soluções</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contato" className="py-20 bg-indigo-600 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Pronto para Elevar Seu Negócio?
          </h2>
          <p className="text-xl text-indigo-200 mb-10">
            Entre em contato hoje e descubra como a looizinho pode transformar sua presença online.
          </p>

          {/* Em algum lugar do hero/CTA */}
<button
  onClick={() => setOpen(true)}
  className="px-10 py-5 bg-white text-indigo-600 text-xl font-bold rounded-xl shadow-2xl transition hover:bg-gray-100 hover:shadow-none transform hover:scale-105"
>
  Abrir Modal
</button>

{/* Mais para o fim do JSX, fora de grids malucos */}
<Modal open={open} onClose={() => setOpen(false)} title="Prévia do Projeto">
  <p>Esta é uma janela modal de teste. Em breve entra o preview do hotsite aqui dentro.</p>
</Modal>
        </div>


        
      </section>

      

      {/* Footer */}
      <footer className="py-10 bg-gray-900 text-center text-gray-500">
        <p>© 2025 looizinho. Todos os direitos reservados.</p>
      </footer>
    </main>
  )
}