/* ===== CONFIGURACIÓN: edite solo este archivo (config.js) ===== */
const CONFIG = {
  titulo: "Municipios Declarados en desastre - Estado de carpetas",
  subtitulo: "Gobierno Autónomo Departamental de Santa Cruz - DGR",
  corte: "dd/mm/aaaa",                  // solo se usa si la hoja no trae FECHA_REPORTE_EDAN
  /* Decretos departamentales: agregue un bloque más por cada decreto nuevo */
  decretos: [
    {
      numero: "Decreto Departamental N° 548/2026",
      fecha: "Promulgación 28 / sep / 2026",
      vigencia: "30 / dic / 2026",
      venceISO: "2026-12-30",           // para calcular los días restantes
      objeto: "Declaratoria de Emergencia Departamental por Variaciones Climáticas y Múltiples Eventos Adversos.",
      norma: "Carpetas revisadas en base a la Ley N° 602 de Gestión de Riesgos y DS N° 2342, art. 63 (documentación de respaldo)"
    }
  ],
  geojson: "municipios.geojson",
  csv_url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ229IdUFma2bmK9ZFE3cYbs8skgZCK0da4uOrU-addgA7jIeYMVOE55D-JkmRj_A/pub?gid=1470171797&single=true&output=csv",                          // PEGUE AQUÍ el enlace CSV publicado de la hoja "Declaratorias"
  csv_local: "declaratorias.csv",       // copia de respaldo
  alertaDias: 30,                       // días antes del vencimiento para mostrar la alerta
  /* Grupos de evento: "re" se compara con el valor de GRUPO_EVENTO de la hoja */
  grupos: [
    {k: "lluvias",    t: "Lluvias y derivados",              re: "lluvia"},
    {k: "sequia",     t: "Sequía",                           re: "sequ"},
    {k: "incendios",  t: "Incendios forestales",             re: "incend"},
    {k: "nevadas",    t: "Nevadas, heladas y granizadas",    re: "nevad|helad|granizad"}
  ],
  notas: [
    "Municipios declarados: municipios con al menos una declaratoria. Carpetas: una por declaratoria. Un municipio con dos declaratorias cuenta una vez como municipio y dos veces como carpeta.",
    "Estados de carpeta. En orden: verificada y aprobada. En proceso: ingresó a la gobernación y está en verificación. Observada: verificada, con observaciones pendientes de subsanar. No ingresada: la declaratoria es conocida, pero la carpeta aún no fue recibida. Sin declaratoria: el municipio no tiene declaratoria registrada.",
    "Color de un municipio en el mapa: el de su carpeta más atrasada, en este orden (de menor a mayor avance): No ingresada, Observada, En proceso, En orden. La ficha del municipio detalla cada carpeta.",
    "Las cifras de comunidades y familias afectadas y damnificadas provienen de los reportes del Área EDAN - DGR, según su criterio de definición. Las celdas vacías no suman.",
    "Los totales dentro de cada grupo de evento son confiables. El total general suma afectaciones por evento y puede incluir doble conteo cuando una misma comunidad o familia fue afectada por más de un evento.",
    "El corte de información corresponde a la fecha del reporte EDAN más reciente registrado. Las alertas de vigencia se calculan con la fecha de vencimiento de cada declaratoria."
  ]
};
