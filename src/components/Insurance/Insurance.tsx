'use client';

import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { INSURANCE_DATA } from '@/data/insurance';
import FadeIn from '@/components/ui/FadeIn/FadeIn';
import styles from './Insurance.module.css';

export default function Insurance() {
  // Dividir a lista em 2 metades
  const halfLength = Math.ceil(INSURANCE_DATA.length / 2);
  const row1 = INSURANCE_DATA.slice(0, halfLength);
  const row2 = INSURANCE_DATA.slice(halfLength);

  // Duplicando para garantir preenchimento total
  const duplicatedRow1 = [...row1, ...row1, ...row1, ...row1];
  const duplicatedRow2 = [...row2, ...row2, ...row2, ...row2];

  // Mensagem personalizada do WhatsApp
  const whatsappNumber = '5577999999999'; // Substitua pelo número da clínica
  const message = encodeURIComponent('Olá! Gostaria de tirar dúvidas sobre a cobertura dos planos de saúde e convênios na clínica.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section id="convenios" className={styles.section}>
      <div className={styles.container}>
        <FadeIn direction="up">
          <div className={styles.headerText}>
            <span className={styles.subtitle}>Facilidade e Acesso</span>
            <h2 className={styles.title}>Convênios Atendidos</h2>
          </div>
        </FadeIn>
      </div>

      {/* Carrossel Infinito */}
      <div className={styles.marqueeContainer}>
        {/* Linha 1 - Esquerda */}
        <div className={`${styles.track} ${styles.moveLeft}`}>
          {duplicatedRow1.map((item, index) => (
            <div
              key={`row1-${item.id}-${index}`}
              className={styles.logoCard}
              title={item.name}
            >
              {item.logoUrl ? (
                <Image
                  src={item.logoUrl}
                  alt={`Logo do convênio ${item.name}`}
                  fill
                  sizes="180px"
                  className={styles.logoImage}
                />
              ) : (
                <span className={styles.textFallback}>{item.name}</span>
              )}
            </div>
          ))}
        </div>

        {/* Linha 2 - Direita */}
        <div className={`${styles.track} ${styles.moveRight}`}>
          {duplicatedRow2.map((item, index) => (
            <div
              key={`row2-${item.id}-${index}`}
              className={styles.logoCard}
              title={item.name}
            >
              {item.logoUrl ? (
                <Image
                  src={item.logoUrl}
                  alt={`Logo do convênio ${item.name}`}
                  fill
                  sizes="180px"
                  className={styles.logoImage}
                />
              ) : (
                <span className={styles.textFallback}>{item.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Botão de Dúvidas / WhatsApp */}
      <FadeIn direction="up" delay={0.2}>
        <div className={styles.ctaContainer}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <MessageCircle className={styles.btnIcon} />
            <span>Tirar dúvidas sobre coberturas e planos</span>
          </a>
        </div>
      </FadeIn>
    </section>
  );
}