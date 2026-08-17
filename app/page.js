import Image from 'next/image';
import PredictionForm from '../components/PredictionForm';
import { IconSparkle } from '../components/Icons';

export default function Home() {
  return (
    <>
      <div className="hero">
        <Image
          src="/banner-analitica.jpg"
          alt="Programación para Analítica de Datos, IA y Machine Learning"
          width={1825}
          height={576}
          priority
          sizes="100vw"
          className="hero-imagen"
        />
      </div>

      <main className="contenedor">
        <section className="encabezado">
          <span className="hero-etiqueta">
            <span className="punto" />
            Modelo en producción
          </span>
          <h1>Predicción de precio de vivienda</h1>
          <p>
            Estimación generada por un modelo de machine learning entrenado con datos de la
            Región Metropolitana, servido en tiempo real mediante una API propia.
          </p>
          <div className="chips-stack">
            <span className="chip-stack">FastAPI · Render</span>
            <span className="chip-stack">scikit-learn</span>
            <span className="chip-stack">Next.js 15</span>
            <span className="chip-stack">51 municipios · Región Metropolitana</span>
          </div>
        </section>

        <PredictionForm />

        <footer className="pie">
          <p className="pie-marca">
            <IconSparkle className="icono-chispa" width="16" height="16" />
            Analítica de Datos &amp; Inteligencia Artificial
          </p>
          <p>
            Estimación generada automáticamente por un modelo predictivo. No constituye un avalúo
            ni una tasación oficial — úsala como referencia comparativa, no como valor definitivo.
          </p>
        </footer>
      </main>
    </>
  );
}
