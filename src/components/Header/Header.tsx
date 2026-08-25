'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PhoneCall } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const whatsappUrl = "https://wa.me/5577988256084?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Clínica%20Essencial.";

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo Completa em Imagem */}
        <Link href="/" className={styles.logoWrapper}>
          <Image
            src="/images/logo.png"
            alt="Logo Clínica Essencial"
            width={180}
            height={50}
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Navegação Principal */}
        <nav className={styles.nav}>
          <Link href="#especialidades" className={styles.navLink}>
            Especialidades
          </Link>
          <Link href="#corpo-clinico" className={styles.navLink}>
            Corpo Médico
          </Link>
          <Link href="#exames" className={styles.navLink}>
            Exames
          </Link>
          <Link href="#convenios" className={styles.navLink}>
            Convênios
          </Link>
          <Link href="#unidades" className={styles.navLink}>
            Unidades
          </Link>
        </nav>

        {/* Botão de Agendamento */}
        <div className={styles.headerActions}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            <PhoneCall size={18} />
            <span>Agendar Consulta</span>
          </a>
        </div>
      </div>
    </header>
  );
}