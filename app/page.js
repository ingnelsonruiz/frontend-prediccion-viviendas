import PredictionForm from '../components/PredictionForm';

export default function Home() {
  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1>Predicción de precio de vivienda</h1>
        <p>
          Ingresa las características del inmueble y obtén una estimación de precio generada
          por un modelo de machine learning entrenado con datos de la Región Metropolitana.
        </p>
      </header>

      <PredictionForm />

      <footer className="pie">
        <p>
          Estimación generada automáticamente por un modelo predictivo. No constituye un avalúo
          ni una tasación oficial.
        </p>
      </footer>
    </main>
  );
}
