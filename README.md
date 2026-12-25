# RASTRO-ADS

Extensión de navegador para documentar indicios de monetización publicitaria y etiquetas de medición durante investigaciones OSINT. Analiza la pestaña elegida por el investigador, cruza identificadores con `ads.txt` y `sellers.json`, y genera informes y paquetes de evidencia con SHA-256.

Autor: **S3GAD3**  
Versión: **0.8.0**

## Capacidades

- Identifica cuentas Google `pub-…`, `ca-pub-…` y `host-pub-…`.
- Distingue identificadores observados, declaraciones `DIRECT` y relaciones `RESELLER`.
- Consulta `ads.txt`, `app-ads.txt` y el registro público `sellers.json` de Google.
- Localiza Google Analytics (GA4/UA), Google Tag Manager y Site Verification.
- Localiza Meta Pixel, TikTok Pixel, Microsoft/Bing UET, Hotjar y Yandex Metrica.
- Conserva la procedencia de los hallazgos: DOM, recurso, tráfico o `ads.txt`.
- Ordena las `pub-ID` según su utilidad para solicitar a Google quién figura como titular, beneficiario y receptor de pagos.
- Separa los identificadores de monetización de los pivotes de administración o medición: Analytics, GTM y los píxeles de Meta/TikTok no se presentan como IDs del beneficiario.
- Extrae contactos explícitos y candidatos por patrón, IBAN válidos y wallets como pivotes OSINT.
- Incluye una integración opcional con VirusTotal usando la clave del propio usuario.
- Exporta informes TXT/HTML y un ZIP de evidencia con manifiesto y hashes SHA-256.

Los resultados son indicios técnicos. No acreditan por sí solos identidad civil, control actual de un dominio, titularidad bancaria, cobro efectivo ni importe.

## Instalación manual

1. Extraiga el ZIP en una carpeta estable.
2. Abra `chrome://extensions` en Chrome, Brave, Edge u otro navegador Chromium compatible.
3. Active **Modo de desarrollador**.
4. Pulse **Cargar descomprimida**.
5. Seleccione la carpeta que contiene `manifest.json`.
6. Fije RASTRO-ADS en la barra del navegador.

**Actualizar.** Exporte antes el trabajo pendiente. Descargue el ZIP nuevo desde [Releases](https://github.com/S3GAD3/rastro-ads/releases), sustituya el contenido de la misma carpeta por los archivos nuevos y pulse **Recargar** (↻) en la tarjeta de la extensión, en `chrome://extensions` o `edge://extensions`. Si carga la versión nueva desde otra carpeta, el navegador la trata como una extensión distinta y no verá los datos guardados por la anterior.

**Desinstalar.** En `chrome://extensions` o `edge://extensions`, pulse **Quitar** en la tarjeta de la extensión. Al quitarla se borran también los datos que guarda en el navegador, así que exporte antes lo que necesite conservar.

## Flujo recomendado

1. Abra la URL que desea investigar.
2. Abra RASTRO-ADS y pulse **Recargar y capturar**.
3. Espere a que la insignia muestre `LISTO`.
4. Abra de nuevo la extensión y pulse **Analizar**.
5. Revise Resumen, Atribución, `ads.txt`, OSINT y la matriz por proveedor.
6. Exporte el informe o genere el paquete de evidencia.

**Analizar** también funciona sin recarga, pero solo examina el estado ya disponible y puede no recuperar peticiones que se produjeron antes de iniciar la captura.

## Privacidad y permisos

La captura se activa únicamente para la pestaña cuya recarga inicia expresamente el investigador. RASTRO-ADS no captura cabeceras HTTP, cookies ni contenidos de autenticación. No incorpora telemetría ni transmite investigaciones a un servidor del autor.

El permiso amplio de sitios es necesario para observar, desde la pestaña investigada, recursos publicitarios servidos por dominios de terceros y para consultar el archivo público `ads.txt` del objetivo. Consulte [PRIVACY.md](PRIVACY.md) para conocer el tratamiento detallado.

| Permiso | Para qué se usa |
|---|---|
| `activeTab` | Acceder a la pestaña investigada cuando el investigador abre la extensión. |
| `tabs` | Identificar la pestaña activa y recargarla para iniciar la captura. |
| `webRequest` | Registrar, solo en la pestaña investigada, las peticiones a dominios publicitarios y de analítica durante la captura. |
| `scripting` | Leer en la página los identificadores de publicidad y analítica que expone su propio código. |
| `storage` | Guardar en el navegador la captura en curso y los resultados. |
| Acceso a todos los sitios (`<all_urls>`) | Observar recursos servidos por dominios de terceros y descargar el `ads.txt` público del sitio investigado. |

## VirusTotal

La integración es opcional y no incluye ninguna clave. Cada usuario debe aportar una API key cuya licencia y modalidad permitan su caso de uso. La API pública de VirusTotal tiene límites y restricciones, entre ellas restricciones para productos comerciales y determinados flujos profesionales. RASTRO-ADS no concede derechos de uso sobre ese servicio.

## Informes y solicitudes oficiales

La pestaña **Oficial** y los informes ofrecen una ficha técnica para ayudar a identificar el recurso y las categorías que podrían valorarse en una solicitud al proveedor. No generan un requerimiento jurídico ni sustituyen la determinación de:

- base jurídica y autoridad competente;
- necesidad y proporcionalidad;
- periodo temporal;
- jurisdicción y cauce de cooperación;
- disponibilidad y conservación de los datos.

Las orientaciones emplean la fórmula «si existen, se conservan y existe habilitación legal». Deben revisarse antes de incorporarlas a una actuación oficial.

## Integridad de la evidencia

El paquete ZIP puede incluir DOM, metadatos, tráfico disponible, declaraciones públicas, resultados, notas y advertencias. `manifest.json` relaciona cada archivo con su SHA-256 y `manifest.sha256` permite comprobar el propio manifiesto.

El informe interpretado solo incorpora las líneas prioritarias de `ads.txt`. El archivo completo se conserva aparte en el paquete de evidencia, junto con `resultados/ads-prioritarios.txt`.

Los hashes permiten detectar modificaciones posteriores; no acreditan por sí solos autoría, autenticidad, licitud de obtención o fecha real. La extensión no aplica firma digital ni sello de tiempo cualificado.

## Desarrollo

El proyecto no utiliza dependencias de ejecución ni código remoto. Para una comprobación mínima:

```bash
for f in background.js content.js popup.js src/lib/*.js; do node --check "$f"; done
```

Pruebe siempre en páginas propias o respecto de las que esté autorizado a realizar la investigación.

## Licencia

El código de RASTRO-ADS se distribuye bajo licencia MIT. Las marcas, API, servicios, especificaciones y datos de terceros conservan sus propios términos. Consulte [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Novedades de la versión 0.8.0

- **Resumen de cobertura.** Muestra el modo de adquisición, los marcos examinados, el número de registros de tráfico conservados y las incidencias de las fuentes consultadas. El tráfico se agrupa por método y URL y conserva hasta 250 registros.
- **Atribución más precisa.** Un registro que solo aparece en ads.txt queda como declaración. La valoración contrasta los dominios por límites de etiqueta DNS y distingue vendedores confidenciales, vendedores con nombre público y declaraciones DIRECT/RESELLER contradictorias.
- **Matriz y procedencia.** El HTML y el CSV reúnen los indicadores por proveedor. Cada fila identifica la cuenta o etiqueta, su utilidad, la declaración asociada y la evidencia disponible. Los identificadores exclusivos de marcos descartados se conservan en el apartado de marcos.
- **Operativa.** El panel tiene mayor anchura. Nueva investigación limpia también los campos de actuación, las notas, los filtros y los resultados visibles. El análisis reutiliza la clasificación de cuentas y el índice de vendedores.

### Qué exportar

| Salida | Uso |
| --- | --- |
| TXT | Incorporar la lectura técnica, la adquisición y las limitaciones a un informe de investigación. |
| HTML | Revisar el informe sin conexión, navegar por sus secciones y examinar la matriz con su procedencia. Para PDF, abrir el HTML y elegir **Imprimir → Guardar como PDF**. |
| CSV | Comparar indicadores en Excel o LibreOffice. Usa UTF-8 con BOM y punto y coma. Cada fila incluye URL del objetivo y hora UTC del análisis. |
| ZIP de evidencia | Conservar los artefactos seleccionados y verificar sus hashes. Al marcar **Resultados y conclusiones** se incluyen el HTML, el TXT, la matriz CSV y los resultados JSON. |

Los nombres de las tres exportaciones individuales incluyen dominio y fecha/hora UTC. En **Evidencia**, active **Perfil España/UE** si desea incorporar los campos de actuación al TXT, al HTML y al manifiesto. Para incluir las notas, marque su casilla. El SHA-256 del ZIP se muestra completo después de generarlo.

### Lectura de un resultado

Si la misma pub-ID aparece en el tráfico y en una línea DIRECT, la matriz la sitúa en prioridad 1. Compruebe la URL o el elemento de origen y la línea concreta de ads.txt. Si aparece también como RESELLER, revise la contradicción antes de atribuir una relación. Un píxel de Meta o un contenedor GTM sirven para comparar administración o medición entre sitios. Identificar al receptor de pagos requiere corroboración adicional.

El DOM del ZIP corresponde al momento de exportar y lleva su propia fecha. El informe describe el análisis anterior. La disponibilidad de tráfico depende de la captura, la vida del proceso de la extensión, el consentimiento y los recursos cargados por el sitio.

Creado por **S3GAD3**.
