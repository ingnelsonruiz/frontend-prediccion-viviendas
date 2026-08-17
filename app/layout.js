import './globals.css';

export const metadata = {
  title: 'Predicción de precio de vivienda | Analítica de Datos & IA',
  description:
    'Estima el precio de una vivienda en la Región Metropolitana a partir de sus características, usando un modelo de machine learning (scikit-learn) servido con FastAPI.',
};

export const viewport = {
  themeColor: '#060a17',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <div className="pagina">{children}</div>
      </body>
    </html>
  );
}
