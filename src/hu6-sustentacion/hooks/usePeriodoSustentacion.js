import { useDatos } from '../../shared/context/DatosContext.jsx';
import { VENTANA } from '../data/datosSemilla.js';

/**
 * Semestre, texto del nav y ventana de sustentaciones tomados del API (GET /api/periodo, etapa de sustentaciones).
 * Mientras carga, usa la ventana por defecto de la HU-6.
 */
export default function usePeriodoSustentacion() {
  const { periodo, textoNav } = useDatos();
  const etapa = periodo.etapas.find((e) => /sustentaci/i.test(e.nombre)) ?? periodo.etapas.at(-1);
  return {
    semestre: periodo.semestre,
    textoNav,
    ventana: etapa ? { inicio: etapa.inicio, fin: etapa.fin } : VENTANA,
  };
}
