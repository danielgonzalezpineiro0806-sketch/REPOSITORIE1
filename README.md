# Mi Agenda

Agenda personal de disciplina, fe y enfoque. Los objetivos se añaden **tocando botones**, casi sin escribir. Estilo oscuro y sobrio, con un versículo bíblico cada día.

## Cómo se usa

Abre `index.html` en el navegador (móvil u ordenador). En el móvil, con «Añadir a pantalla de inicio» queda como una app.

### Añadir objetivos

- **Rutinas completas:** pulsa **Nuevo** y elige una rutina (Mañana de guerrero, Base del hombre firme, Día de enfoque, Cuerpo fuerte, Dominio propio, Noche en orden). Añade varios objetivos de una vez.
- **Un solo objetivo:** elige un área (Fe, Cuerpo, Enfoque, Disciplina, Misión, Finanzas, Familia) y luego el objetivo. Entra con un momento del día y una repetición ya puestos; solo hay que pulsar **Me comprometo**.
- **Objetivo propio:** en «Otro» escribes un nombre corto y eliges icono y, si quieres, una unidad para apuntar cifras.

### Día a día

- Toca un objetivo para marcarlo. Si tiene varias veces al día, cada toque suma una.
- Los objetivos con cifra (flexiones, correr, horas de sueño, ahorro…) abren un contador con botones − y +.
- El botón ▶ arranca el **temporizador de enfoque** (15, 25, 50 o 90 minutos). Al terminar suma el bloque.
- El botón ⋯ permite editar, subir o bajar, saltar un día, dejar de hacerlo (conserva el historial) o borrarlo.
- **Propósito de la semana:** una sola cosa para toda la semana. El domingo se revisa si se cumplió.
- **Planes de lectura:** el Nuevo Testamento entero (de Mateo a Apocalipsis) y los cuatro Evangelios, con el capítulo que toca: avanza uno cada día que lo marcas. Todos los versículos de la app son del Nuevo Testamento.

### El soldado

Arriba a la derecha hay un soldado que evoluciona con tus puntos. Tiene doce formas y en cada rango recibe una pieza de la armadura de Efesios 6: cinturón de la verdad, calzado de la paz, coraza de justicia, escudo de la fe, yelmo de la salvación y espada del Espíritu; después manto, cresta, armas de la luz, estandarte y corona de la vida.

- Cada día suma hasta 100 puntos según lo cumplido, 50 más si se cumple todo y hasta 50 extra por racha. Cada día limpio en Libertad suma 30 más (hasta dos luchas por día).
- Cada rango tiene tres galones intermedios.
- El último rango, Vencedor, pide 72.000 puntos: un año entero de días ganados.

### Libertad

Pestaña para dejar adicciones (pornografía, alcohol, tabaco, redes, videojuegos, apuestas…):

- Contador en vivo de días, horas y minutos libre, mejor racha y metas (1, 3, 7, 14, 30, 90 días…).
- Botón **Tengo ganas**: 10 minutos con respiración guiada, ideas de qué hacer, tus motivos y un versículo.
- Botón **He caído**: registra qué lo provocó y vuelve a empezar sin perder la mejor racha.
- Disparadores más frecuentes, calendario de las últimas 4 semanas y consejos prácticos.
- Modo discreto para ocultar el nombre de la lucha.
- Un personaje que evoluciona con los días libre en 8 etapas: de encerrado en un cuarto oscuro con el móvil (día 0) a ejecutivo trajeado junto a un deportivo (día 60).

### Progreso

La pestaña **Progreso** muestra el soldado con su rango y las doce formas, la racha actual y la mejor, los días ganados, un mapa de las últimas 15 semanas, el porcentaje de cada hábito en 30 días, las marcas registradas y el historial de propósitos.

## Copia de seguridad

En **Progreso → Copia de seguridad**: «Guardar copia» descarga un archivo con todos tus datos y «Recuperar copia» los carga desde ese archivo (o pegando su texto). Sirve para cambiar de móvil o pasar los datos entre el enlace de Claude y la versión instalada.

## Sin internet

Instalada en la pantalla de inicio desde GitHub Pages, la app funciona sin conexión (`sw.js` guarda una copia de la página, los iconos y las tipografías).

## Datos

Todo se guarda en el propio navegador (`localStorage`); no hace falta cuenta ni internet, salvo para cargar las tipografías. No hay avisos ni notificaciones.

---

# Guerrero (`guerrero/`)

Segunda app, independiente de Mi Agenda: entrenamiento diario para volver al kickboxing o MMA y vida cristiana con disciplina. Estilo de cartel de pelea: negro, rojo sangre, malla de jaula y cruces. Se abre con `guerrero/index.html`.

- **Hoy:** octógono que se llena con lo cumplido del día, racha, días limpio, minutos de sombra, cuenta atrás para volver al gimnasio y la lista de todo lo de hoy.
- **Combate:** plan semanal (técnica y derribos, reflejos y pies, combos, lucha, velocidad, asalto MMA y descanso activo), mínimo diario de 3 minutos de sombra, sombra guiada por voz (kickboxing o MMA, tres niveles, ataque, defensa o mixto), temporizador de asaltos con campana, test de reacción, test de esquiva y finta, y biblioteca de 23 ejercicios con pasos y claves (rodilla al suelo, doble pierna, sprawl, levantada técnica…).
- **Vuelta en marzo:** con la fecha de vuelta puesta, la preparación va en tres fases (Cimientos, Volumen, Afilado) que suben el nivel de la sombra, y hay objetivos para la vuelta: reflejos (bajar un 15 % tu primera media), esquiva y finta al 90 %, 16 sesiones de cuello, nudillos y muñecas, y 200 asaltos de sombra.
- **Rodilla (LCA y menisco):** con la fecha de la operación, la app cuenta los meses y lleva la vuelta por etapas: 1 Protección (hasta los 6 meses), 2 Agilidad (de 6 a 8: saltos, frenadas, cambios de dirección, comba, agilidad reactiva con voz, patadas subiendo la potencia, cambios de nivel hasta media sentadilla y fuerza a una pierna), 3 Contacto (de 8 a 10: rodilla al suelo, doble pierna y sprawl al 50 % sobre colchoneta) y Alta (plan completo con prevención dos días por semana). Cada etapa tiene su plan semanal, filtra lo que canta la voz y avisa en cada ejercicio. Incluye un test de salto a una pierna (objetivo: 90 % de la pierna sana) y la lista «¿Listo para volver?» con los criterios para el alta. Siempre con el visto bueno del fisio.
- **Blindaje:** rutinas guiadas con temporizador para fortalecer cuello (11 ejercicios), nudillos (7) y muñecas (9), con niveles que alargan los tiempos cada 8 sesiones. Muñecas lunes y jueves, cuello martes y viernes, nudillos miércoles y sábado; la del día sale en Hoy. Incluye el puño perfecto, la progresión de las flexiones sobre puños y normas de seguridad.
- **Fe:** contador de días limpio con cinturones (blanco a negro) y galones, botón de emergencia «Tengo ganas» (respiración, 10 minutos, un asalto de sombra, versículo, tus motivos y oración), «He caído» con disparadores, un capítulo del Nuevo Testamento al día (de Mateo a Apocalipsis, 260 capítulos, con resumen, enlace y la opción de elegir por dónde vas), oración guiada de mañana y de noche, hábitos de disciplina editables y versículos por temas; todos los textos son del Nuevo Testamento (Reina-Valera 1960).
- **Progreso:** días ganados, rachas, mapa de 15 semanas, minutos por semana, evolución de reflejos, pureza y disparadores, hábitos en 30 días y copia de seguridad.

### Instalar y usar sin conexión

Publicada en GitHub Pages (`…github.io/REPOSITORIE1/guerrero/`), se instala como una app: en el iPhone, en Safari, Compartir → «Añadir a pantalla de inicio»; en Android, menú → «Instalar aplicación». Se abre a pantalla completa con su icono y funciona sin internet: `guerrero/sw.js` guarda la página, los iconos y las tipografías (que van dentro de `guerrero/fonts/`, licencia SIL OFL). Cuando hay conexión, la app se actualiza sola al abrirla.

### Datos

Todo se guarda al momento en el propio móvil (`localStorage`), también sin conexión, y la app pide al navegador que no borre esos datos. Abierta desde Claude, además se guardan en tu cuenta. En **Progreso → Copia de seguridad**, «Guardar copia en un archivo» descarga (o comparte en el iPhone) un `.json` con todo, y «Abrir un archivo de copia» lo recupera; antes de sustituir los datos se guarda la versión anterior para poder deshacer. Si pasan 14 días sin copia, Hoy lo recuerda. Así se pasan los datos del enlace de Claude a la app instalada o a otro móvil.
