export interface Doctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  crm?: string;
  rqe?: string;
  image: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
}

export interface Insurance {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface Unit {
  id: string;
  name: string;
  building: string;
  address: string;
  rooms: string;
  cep: string;
  phones: string[];
  whatsapp: string;
}