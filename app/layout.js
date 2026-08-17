import './globals.css';

export const metadata = {
  title: 'Predicción de precios de vivienda',
  description:
    'Estima el precio de una vivienda en la Región Metropolitana a partir de sus características, usando un modelo de machine learning desplegado en FastAPI.',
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
