export type Psychologist = {
  id: number;
  name: string;
  role: string;
  tags: string[];
  price: string;
  rating: number;
  experience: string;
  sipp?: string;
  bio?: string;
};

export const psychologists: Psychologist[] = [
  { id: 1, name: 'Dra. Rina Situmorang, M.Psi', role: 'Psikolog Klinis Dewasa', tags: ['Kecemasan', 'Stress'], price: '150.000', rating: 4.9, experience: '8 Tahun', sipp: '123456789', bio: 'Dra. Rina adalah psikolog klinis yang berpengalaman menangani kasus kecemasan, depresi, dan trauma pada orang dewasa.' },
  { id: 2, name: 'Budi Santoso, M.Psi', role: 'Psikolog Pernikahan', tags: ['Hubungan', 'Keluarga'], price: '200.000', rating: 4.8, experience: '6 Tahun', sipp: '987654321', bio: 'Budi fokus pada konseling pernikahan dan keluarga.' },
  { id: 3, name: 'Siti Aminah, M.Psi', role: 'Psikolog Anak & Remaja', tags: ['Anak', 'Pendidikan'], price: '175.000', rating: 5.0, experience: '5 Tahun', sipp: '112233445', bio: 'Spesialis psikologi perkembangan anak dan remaja.' },
  { id: 4, name: 'Dr. Andi Pratama, M.Psi', role: 'Psikolog Industri', tags: ['Karir', 'Kepemimpinan'], price: '250.000', rating: 4.7, experience: '10 Tahun', sipp: '223344556', bio: 'Andi menangani isu karir, organisasi, dan pengembangan kepemimpinan.' },
  { id: 5, name: 'Sarah Wijaya, M.Psi', role: 'Psikolog Klinis', tags: ['Trauma', 'Depresi'], price: '180.000', rating: 4.9, experience: '7 Tahun', sipp: '334455667', bio: 'Sarah berfokus pada trauma dan intervensi klinis.' },
  { id: 6, name: 'Doni Kurniawan, M.Psi', role: 'Psikolog Pendidikan', tags: ['Belajar', 'Minat Bakat'], price: '160.000', rating: 4.8, experience: '4 Tahun', sipp: '445566778', bio: 'Doni membantu pengembangan minat dan strategi belajar.' },
];

export default psychologists;
