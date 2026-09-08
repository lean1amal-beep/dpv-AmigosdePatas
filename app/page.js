"use client";

import React from "react";
import { Header } from "../components/site/Header.jsx";
import { Hero } from "../components/site/Hero.jsx";
import { StoryBlock } from "../components/site/StoryBlock.jsx";
import { Services } from "../components/site/Services.jsx";
import { Testimonials } from "../components/site/Testimonials.jsx";
import { Instagram } from "../components/site/Instagram.jsx";
import { ClosingCta } from "../components/site/ClosingCta.jsx";
import { MapSection } from "../components/site/MapSection.jsx";
import { Faq } from "../components/site/Faq.jsx";
import { Footer } from "../components/site/Footer.jsx";
import { QuoteModal } from "../components/site/QuoteModal.jsx";
import { WhatsappFab } from "../components/site/WhatsappFab.jsx";
import { useGsapAnimations } from "../lib/animations.js";

export default function Home() {
  const [quote, setQuote] = React.useState(false);
  const open = () => setQuote(true);

  useGsapAnimations();

  return (
    <>
      <Header onQuote={open} overlay />
      <Hero onQuote={open} />
      <StoryBlock
        id="sobre"
        tone="tint"
        paws
        title="Você não confia o cuidado do seu pet a qualquer um."
        paragraphs={[
          "Quem ama seu pet sabe: não basta encontrar um lugar que faça banho e tosa.",
          "Você quer saber que seu pet vai ser tratado com carinho, quer ter a certeza que vão ter paciência com o jeito dele e que o serviço vai ser feito da forma correta.",
          "E é por isso que estamos aqui!",
        ]}
        punch="Seu pet é sua família. E merece ser cuidado do jeito certo."
        photoLabel="Tutor entregando o pet para uma profissional, transmitindo confiança e tranquilidade"
        flip
      />
      <Services onQuote={open} />
      <StoryBlock
        tone="navy"
        paws
        long
        kicker="Nossa história"
        title="UMA HISTÓRIA QUE COMEÇOU COM UM SONHO"
        paragraphs={[
          "A Amigos de Patas começou de um jeito simples: com a Carol, seu amor pelos animais e a vontade de transformar essa paixão em profissão.",
          "No início, ela começou oferecendo banhos para conquistar seus primeiros clientes. Cada pet que chegava era uma oportunidade de mostrar, na prática, o jeito que ela acreditava que um animal deveria ser tratado: com carinho, paciência e muito capricho.",
          "Aos poucos, os clientes foram chegando.",
          "O que começou pequeno foi crescendo, e a Amigos de Patas se tornou parte da rotina de muitas famílias em Queimados.",
          "Mas crescer nunca significou abrir mão do que trouxe a Carol até aqui.",
          { strong: true, text: "Cuidar bem continua sendo o mais importante." },
          "Hoje, existem clientes que confiam na Amigos de Patas há cerca de 10 anos.",
          "Alguns pets cresceram, envelheceram e fizeram parte de histórias que ficaram para sempre. E quando essas famílias receberam um novo companheiro de quatro patas, muitas delas voltaram.",
          "É assim que uma empresa deixa de ser apenas um lugar onde seu pet toma banho.",
          { strong: true, text: "Ela se torna um lugar em que você confia." },
          "E é essa confiança que a Amigos de Patas quer conquistar a cada novo pet que chega.",
          "Porque, para a Carol, cada atendimento também carrega o nome que ela construiu ao longo desses anos.",
        ]}
        photoSrc="/images/carol-equipe.png"
        photoAlt="Carol, fundadora da Amigos de Patas, com um pet no colo"
        photoLabel="Carol atendendo um pet, ou uma montagem com a história da marca"
      />
      <Testimonials />
      <Instagram />
      <ClosingCta onQuote={open} />
      <MapSection onQuote={open} />
      <Faq />
      <Footer />
      <QuoteModal open={quote} onClose={() => setQuote(false)} />
      <WhatsappFab onQuote={open} />
    </>
  );
}
