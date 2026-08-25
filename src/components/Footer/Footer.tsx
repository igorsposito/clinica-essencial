import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, MapPin } from 'lucide-react';
import { UNITS_DATA } from '@/data/units';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Coluna 1: Logo, Descrição e Redes Sociais */}
        <div className={styles.brandCol}>
          <Image
            src="/images/logo.png"
            alt="Logo Clínica Essencial"
            width={160}
            height={50}
            style={{ objectFit: 'contain' }}
          />
          <p className={styles.brandDesc}>
            Atendimento multidisciplinar e exames de alta precisão em Vitória da Conquista - BA.
            Sua saúde digestiva e hormonal em boas mãos.
          </p>

          {/* Redes Sociais */}
          <div className={styles.socialList}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              title="Instagram"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://wa.me/5577988256084"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              title="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href="#unidades"
              className={styles.socialIcon}
              title="Localização"
            >
              <MapPin size={20} />
            </a>
          </div>
        </div>

        {/* Coluna 2: Links Rápidos */}
        <div>
          <h4 className={styles.colTitle}>Navegação</h4>
          <ul className={styles.navList}>
            <li>
              <Link href="#especialidades" className={styles.navLink}>
                Especialidades
              </Link>
            </li>
            <li>
              <Link href="#corpo-clinico" className={styles.navLink}>
                Corpo Médico
              </Link>
            </li>
            <li>
              <Link href="#exames" className={styles.navLink}>
                Exames
              </Link>
            </li>
            <li>
              <Link href="#convenios" className={styles.navLink}>
                Convênios
              </Link>
            </li>
            <li>
              <Link href="#unidades" className={styles.navLink}>
                Unidades
              </Link>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Endereços das Unidades */}
        <div>
          <h4 className={styles.colTitle}>Atendimento</h4>
          <div className={styles.unitsList}>
            {UNITS_DATA.map((unit) => (
              <div key={unit.id} className={styles.unitItem}>
                <span className={styles.unitName}>{unit.building} ({unit.name})</span>
                <span>{unit.address} - {unit.rooms}</span>
                <span>{unit.phones[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar de Copyright & Agave Branding */}
      <div className={styles.bottomBar}>
        <p>© {currentYear} Clínica Essencial. Todos os direitos reservados.</p>
        
<div className={styles.poweredBy}>
  <span>Powered by</span>
  <a
    href="https://agave.com.br"
    target="_blank"
    rel="noopener noreferrer"
    className={styles.poweredLink}
    title="Agave"
  >
    <Image
      src="/images/agave-logo.png"
      alt="Logo Agave"
      width={80}
      height={24}
      style={{ objectFit: 'contain' }}
    />
  </a>
</div>
      </div>
    </footer>
  );
}