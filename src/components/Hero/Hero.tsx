'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { CalendarCheck } from 'lucide-react';
import styles from './Hero.module.css';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function Hero() {
  const whatsappUrl = "https://wa.me/5577988256084?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Clínica%20Essencial.";

  // Imagens temporárias de alta qualidade para testar
  const slides = [
    { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200', alt: 'Estrutura da Clínica' },
    { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200', alt: 'Recepção' },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>Vitória da Conquista - BA</span>
          <h1 className={styles.title}>
            Saúde digestiva, hormonal e bem-estar em um só lugar.
          </h1>
          <p className={styles.description}>
            Especialistas em Endocrinologia, Gastroenterologia e Coloproctologia. 
            Diagnósticos precisos e estrutura moderna para o seu atendimento.
          </p>
          <div className={styles.actions}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              <CalendarCheck size={20} />
              Agende sua Consulta
            </a>
          </div>
        </div>

        <div className={styles.carouselWrapper}>
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            effect="fade"
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            style={{ width: '100%', height: '100%' }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.slideImage}
                  priority={index === 0}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}