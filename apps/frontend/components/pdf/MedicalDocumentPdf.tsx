/**
 * components/pdf/MedicalDocumentPdf.tsx
 *
 * Componente PDF reutilizable para los documentos médicos del doctor.
 * Genera documentos de tipo: informe, receta, indicaciones, reposo, y cualquier
 * bloque printable (el docType es flexible — coincide con el template_type del doctor).
 *
 * SIEMPRE se debe importar con dynamic({ ssr: false }) desde un client component.
 * @react-pdf/renderer no soporta SSR; importarlo en un server component rompe el build.
 *
 * Props:
 *  - docType          : tipo de documento ('informe' | 'receta' | 'indicaciones' | string)
 *  - templateConfig   : config de plantilla del doctor (colores, logo, firma, textos)
 *  - doctor           : nombre, especialidad, matrícula (del perfil, no de la plantilla)
 *  - patient          : nombre y cédula del paciente
 *  - docDate          : fecha del documento (default: hoy)
 *  - consultationCode : código de la consulta (opcional)
 *  - content          : bloques de contenido del documento (clave → texto o lista)
 */

import { Document, Page, View, Text, Image, StyleSheet, Font } from '@react-pdf/renderer';
import type { RichTextBlock, RichTextRun } from '@delta/shared-utils';
import { RecipeLandscapeSheet, MEDS_PER_LANDSCAPE_SHEET } from './RecipeLandscapeSheet';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Codes of documents issued WITHOUT a consultation (REC-/PAR-/REP-YYYYMM-NNNN). */
const STANDALONE_CODE_RE = /^(REC|PAR|REP)-\d{6}-\d+$/;

export interface TemplateConfigPdf {
  header_text: string;
  footer_text: string;
  primary_color: string;
  font_family: string;
  logo_url: string | null;
  signature_url: string | null;
  show_logo: boolean;
  show_signature: boolean;
  /**
   * PDF page orientation for the recipe document.
   * 'portrait' (default): two A4 portrait pages (hoja 1 + hoja 2).
   * 'landscape': one LETTER landscape page split in half — left = Récipe, right = Indicaciones.
   * Only affects documents of docType 'recipe' / 'indications'. All other types stay portrait.
   */
  page_orientation?: 'portrait' | 'landscape';
}

export interface DoctorInfoPdf {
  fullName: string;
  specialty: string | null;
  licenseNumber: string | null;
}

export interface PatientInfoPdf {
  fullName: string;
  cedula: string | null;
}

/** Un bloque de contenido del documento. value puede ser texto libre, array de ítems, o null. */
export interface ContentBlock {
  key: string;
  label: string;
  value: string | string[] | null;
  /**
   * Contenido enriquecido parseado del HTML del editor (negrita, cursiva, subrayado, viñetas).
   * Cuando está presente, el PDF lo renderiza con formato. Cuando no, el PDF usa `value` (texto
   * plano). Solo se fija para bloques que provienen de campos de texto del editor rico.
   *
   * ADR-039 rev.2 (2026-08-28): se decidió sí llevar formato al PDF.
   */
  richValue?: RichTextBlock[];
}

/** Una página del documento multi-página (una por tipo de documento). */
export interface DocumentPage {
  docType: string;
  content: ContentBlock[];
}

export interface MedicalDocumentPdfProps {
  docType: string;
  templateConfig: TemplateConfigPdf;
  doctor: DoctorInfoPdf;
  patient: PatientInfoPdf;
  docDate?: string;
  consultationCode?: string | null;
  content: ContentBlock[];
  /**
   * Cuando se pasa, el PDF tiene una página por entrada (una por tipo de
   * documento seleccionado). La prop `content` se ignora cuando `documents`
   * está presente. Mantener la firma actual para no romper usos existentes.
   */
  documents?: DocumentPage[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Mapeo de tipos de documento a etiquetas en español venezolano. */
const DOC_TYPE_LABELS: Record<string, string> = {
  informe: 'Informe Médico',
  recipe: 'Récipe',
  receta: 'Receta Médica',
  prescripciones: 'Prescripción Médica',
  // Hoja 2 del récipe — detalles completos por medicamento
  indications: 'Indicaciones',
  // legacy keys
  indicaciones: 'Indicaciones Médicas',
  reposo: 'Constancia de Reposo Médico',
  nutrition_plan: 'Plan Nutricional',
  exercises: 'Plan de Ejercicios',
  tasks: 'Tareas / Indicaciones',
  requested_exams: 'Exámenes Solicitados',
  paraclinical: 'Exámenes Paraclínicos',
  history: 'Historia Clínica',
  rest: 'Constancia de Reposo Médico',
  recommendations: 'Recomendaciones Médicas',
  diagnosis: 'Diagnóstico',
  treatment: 'Tratamiento',
};

function getDocLabel(docType: string): string {
  return DOC_TYPE_LABELS[docType] ?? docType.charAt(0).toUpperCase() + docType.slice(1);
}

/**
 * Resuelve la URL de una imagen (logo/firma) para que @react-pdf/renderer la
 * pueda cargar con fetch() en el navegador.
 *
 * 2026-07-08: se configuró **CORS en el bucket GCS** (`delta-files-...` permite
 * GET/HEAD desde deltasalud.app + la URL de Cloud Run), así que react-pdf puede
 * bajar la imagen **directo de GCS** — devolvemos la URL tal cual (sin salto extra).
 *
 * El proxy BFF `/api/storage/image-proxy` se DEJA en el repo como fallback: si el
 * CORS del bucket llegara a fallar, re-habilitarlo es descomentar la línea de abajo.
 */
function proxyGcsUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  // Fallback (proxy): descomentar si se cae el CORS del bucket GCS.
  // if (url.startsWith('https://storage.googleapis.com/')) {
  //   return `/api/storage/image-proxy?url=${encodeURIComponent(url)}`;
  // }
  return url;
}

function formatDateVE(dateStr?: string): string {
  const d = dateStr ? new Date(dateStr) : new Date();
  return new Intl.DateTimeFormat('es-VE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

/**
 * Devuelve el estilo de fuente para un RichTextRun.
 * Usa las variantes built-in de Helvetica que react-pdf incluye sin registro adicional.
 */
function getRunStyle(run: RichTextRun): {
  fontFamily: string;
  textDecoration?: 'underline';
} {
  const fontFamily =
    run.bold && run.italic
      ? 'Helvetica-BoldOblique'
      : run.bold
        ? 'Helvetica-Bold'
        : run.italic
          ? 'Helvetica-Oblique'
          : 'Helvetica';
  return {
    fontFamily,
    ...(run.underline ? { textDecoration: 'underline' as const } : {}),
  };
}

// ---------------------------------------------------------------------------
// Styles factory — recibe el color primario dinámicamente
// ---------------------------------------------------------------------------

function makeStyles(primaryColor: string) {
  return StyleSheet.create({
    page: {
      fontFamily: 'Helvetica',
      backgroundColor: '#ffffff',
      paddingTop: 40,
      paddingBottom: 60,
      paddingHorizontal: 44,
    },

    // -- Header --
    header: {
      paddingBottom: 14,
      borderBottomWidth: 3,
      borderBottomColor: primaryColor,
      marginBottom: 18,
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      marginBottom: 10,
    },
    headerLeft: {
      flex: 1,
    },
    // headerRight kept for API compatibility but no longer used in layout
    headerRight: {
      alignItems: 'flex-end',
      flexShrink: 0,
    },
    logo: {
      width: 72,
      height: 40,
      objectFit: 'contain',
      marginBottom: 6,
    },
    headerTitle: {
      fontSize: 15,
      fontFamily: 'Helvetica-Bold',
      color: primaryColor,
      marginBottom: 2,
    },
    headerSubtitle: {
      fontSize: 8.5,
      color: '#64748b',
      marginBottom: 1,
    },
    docTypeLabel: {
      fontSize: 13,
      fontFamily: 'Helvetica-Bold',
      color: primaryColor,
      textTransform: 'uppercase',
      letterSpacing: 1.2,
      textAlign: 'center',
    },

    // -- Meta row (paciente / fecha / código) --
    metaRow: {
      flexDirection: 'row',
      gap: 24,
      backgroundColor: '#f8fafc',
      borderRadius: 6,
      padding: 10,
      marginBottom: 20,
    },
    metaItem: {
      flex: 1,
    },
    metaLabel: {
      fontSize: 7,
      fontFamily: 'Helvetica-Bold',
      color: '#94a3b8',
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      marginBottom: 2,
    },
    metaValue: {
      fontSize: 9.5,
      fontFamily: 'Helvetica-Bold',
      color: '#1e293b',
    },
    metaValueMono: {
      fontSize: 9,
      fontFamily: 'Courier',
      color: '#475569',
    },

    // -- Content blocks --
    section: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 8,
      fontFamily: 'Helvetica-Bold',
      color: primaryColor,
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 6,
      paddingBottom: 3,
      borderBottomWidth: 1,
      borderBottomColor: primaryColor,
      borderBottomStyle: 'solid',
    },
    sectionBody: {
      fontSize: 10,
      color: '#334155',
      lineHeight: 1.55,
    },
    listItem: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 5,
      alignItems: 'flex-start',
    },
    listBullet: {
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: primaryColor,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    listBulletText: {
      fontSize: 7,
      fontFamily: 'Helvetica-Bold',
      color: '#ffffff',
    },
    listNumber: {
      width: 16,
      fontSize: 9.5,
      lineHeight: 1.45,
      color: '#64748b',
      textAlign: 'right',
      flexShrink: 0,
    },
    listItemText: {
      fontSize: 9.5,
      color: '#334155',
      lineHeight: 1.45,
      flex: 1,
    },

    // -- Signature area --
    signatureArea: {
      marginTop: 28,
      borderTopWidth: 1,
      borderTopColor: '#e2e8f0',
      paddingTop: 16,
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
    },
    signatureBlock: {
      alignItems: 'center',
      minWidth: 160,
    },
    signatureImage: {
      width: 120,
      height: 50,
      objectFit: 'contain',
      marginBottom: 6,
    },
    signatureLine: {
      width: 140,
      height: 1.5,
      backgroundColor: '#94a3b8',
      marginBottom: 5,
    },
    signatureName: {
      fontSize: 9,
      fontFamily: 'Helvetica-Bold',
      color: '#1e293b',
      textAlign: 'center',
    },
    signatureSpecialty: {
      fontSize: 8,
      color: '#64748b',
      textAlign: 'center',
      marginTop: 1,
    },
    signatureLicense: {
      fontSize: 7.5,
      color: '#94a3b8',
      textAlign: 'center',
      marginTop: 1,
    },

    // -- Footer --
    footer: {
      position: 'absolute',
      bottom: 24,
      left: 44,
      right: 44,
      borderTopWidth: 1,
      borderTopColor: '#e2e8f0',
      paddingTop: 8,
    },
    footerText: {
      fontSize: 7.5,
      color: '#94a3b8',
      textAlign: 'center',
    },
    pageNumber: {
      fontSize: 7,
      color: '#cbd5e1',
      textAlign: 'right',
      marginTop: 3,
    },
  });
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Shared sub-components (used by both single-page and multi-page variants)
// ---------------------------------------------------------------------------

interface PageContentProps {
  styles: ReturnType<typeof makeStyles>;
  headerTitle: string;
  docLabel: string;
  formattedDate: string;
  templateConfig: TemplateConfigPdf;
  doctor: DoctorInfoPdf;
  patient: PatientInfoPdf;
  consultationCode?: string | null;
  visibleBlocks: ContentBlock[];
  /** Numbered lists without the colored circle (récipe and indicaciones). */
  plainNumbers?: boolean;
}

/** Doc types whose numbered lists use plain numbers. */
const PLAIN_NUMBER_DOC_TYPES = new Set(['recipe', 'receta', 'indications']);

function PageContent({
  styles,
  headerTitle,
  docLabel,
  formattedDate,
  templateConfig,
  doctor,
  patient,
  consultationCode,
  visibleBlocks,
  plainNumbers = false,
}: PageContentProps) {
  return (
    <>
      {/* ── HEADER ── */}
      <View style={styles.header}>
        {/* Fila superior: logo (opcional) + datos del médico */}
        <View style={styles.headerTop}>
          {templateConfig.show_logo && templateConfig.logo_url ? (
            <Image
              src={proxyGcsUrl(templateConfig.logo_url) ?? templateConfig.logo_url}
              style={styles.logo}
            />
          ) : null}
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>{headerTitle}</Text>
            {doctor.specialty ? (
              <Text style={styles.headerSubtitle}>{doctor.specialty}</Text>
            ) : null}
            {doctor.licenseNumber ? (
              <Text style={styles.headerSubtitle}>M.P.P.S. {doctor.licenseNumber}</Text>
            ) : null}
          </View>
        </View>
        {/* Título del documento — centrado debajo de los datos del médico */}
        <Text style={styles.docTypeLabel}>{docLabel}</Text>
      </View>

      {/* ── META ROW ── */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Paciente</Text>
          <Text style={styles.metaValue}>{patient.fullName}</Text>
          {patient.cedula ? (
            <Text
              style={[styles.metaValue, { fontSize: 8, fontFamily: 'Helvetica', marginTop: 1 }]}
            >
              C.I. {patient.cedula}
            </Text>
          ) : null}
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Fecha</Text>
          <Text style={styles.metaValue}>{formattedDate}</Text>
        </View>
        {consultationCode ? (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>
              {STANDALONE_CODE_RE.test(consultationCode) ? 'N° Documento' : 'N° Consulta'}
            </Text>
            <Text style={styles.metaValueMono}>{consultationCode}</Text>
          </View>
        ) : null}
      </View>

      {/* ── CONTENT BLOCKS ── */}
      {visibleBlocks.length === 0 ? (
        <View style={styles.section}>
          <Text style={styles.sectionBody}>—</Text>
        </View>
      ) : (
        visibleBlocks.map((block) => (
          <View key={block.key} style={styles.section}>
            <Text style={styles.sectionTitle}>{block.label}</Text>

            {block.richValue && block.richValue.length > 0 ? (
              /*
               * Rich-text rendering: preserva negrita, cursiva, subrayado y viñetas
               * del editor del especialista (ADR-039 rev.2, 2026-08-28).
               */
              <View>
                {block.richValue.map((rBlock: RichTextBlock, rIdx: number) =>
                  rBlock.type === 'listItem' ? (
                    /* Lista: viñeta circular de color + texto con formato */
                    <View key={rIdx} style={styles.listItem}>
                      <View style={styles.listBullet}>
                        <Text style={styles.listBulletText}>{'•'}</Text>
                      </View>
                      <Text style={styles.listItemText}>
                        {rBlock.runs.map((run: RichTextRun, runIdx: number) => (
                          <Text key={runIdx} style={getRunStyle(run)}>
                            {run.text}
                          </Text>
                        ))}
                      </Text>
                    </View>
                  ) : (
                    /* Párrafo: texto con formato; pequeño gap entre párrafos intermedios */
                    <Text
                      key={rIdx}
                      style={[
                        styles.sectionBody,
                        rIdx < block.richValue!.length - 1 ? { marginBottom: 4 } : {},
                      ]}
                    >
                      {rBlock.runs.map((run: RichTextRun, runIdx: number) => (
                        <Text key={runIdx} style={getRunStyle(run)}>
                          {run.text}
                        </Text>
                      ))}
                    </Text>
                  ),
                )}
              </View>
            ) : Array.isArray(block.value) ? (
              /* Lista numerada (medicamentos, exámenes) — comportamiento original */
              block.value.map((item, idx) => (
                <View key={idx} style={styles.listItem}>
                  {plainNumbers ? (
                    <Text style={styles.listNumber}>{idx + 1}.</Text>
                  ) : (
                    <View style={styles.listBullet}>
                      <Text style={styles.listBulletText}>{idx + 1}</Text>
                    </View>
                  )}
                  <Text style={styles.listItemText}>{item}</Text>
                </View>
              ))
            ) : (
              /* Texto plano — comportamiento original */
              <Text style={styles.sectionBody}>{block.value}</Text>
            )}
          </View>
        ))
      )}

      {/* ── FIRMA ── */}
      {templateConfig.show_signature ? (
        <View style={styles.signatureArea}>
          <View style={styles.signatureBlock}>
            {templateConfig.signature_url ? (
              <Image
                src={proxyGcsUrl(templateConfig.signature_url) ?? templateConfig.signature_url}
                style={styles.signatureImage}
              />
            ) : (
              <View style={styles.signatureLine} />
            )}
            <Text style={styles.signatureName}>{doctor.fullName}</Text>
            {doctor.specialty ? (
              <Text style={styles.signatureSpecialty}>{doctor.specialty}</Text>
            ) : null}
            {doctor.licenseNumber ? (
              <Text style={styles.signatureLicense}>M.P.P.S. {doctor.licenseNumber}</Text>
            ) : null}
          </View>
        </View>
      ) : null}

      {/* ── FOOTER ── */}
      <View style={styles.footer} fixed>
        {templateConfig.footer_text ? (
          <Text style={styles.footerText}>{templateConfig.footer_text}</Text>
        ) : null}
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </>
  );
}

export function MedicalDocumentPdf({
  docType,
  templateConfig,
  doctor,
  patient,
  docDate,
  consultationCode,
  content,
  documents,
}: MedicalDocumentPdfProps) {
  const primaryColor = templateConfig.primary_color || '#0891b2';
  const styles = makeStyles(primaryColor);
  const headerTitle = templateConfig.header_text || doctor.fullName || 'Delta Salud';
  const formattedDate = formatDateVE(docDate);

  /** Filtra bloques con contenido real. */
  function filterVisible(blocks: ContentBlock[]): ContentBlock[] {
    return blocks.filter((b) => {
      if (!b.value) return false;
      if (typeof b.value === 'string') return b.value.trim().length > 0;
      if (Array.isArray(b.value)) return b.value.length > 0;
      return true;
    });
  }

  // ── MODO MULTI-PÁGINA: una Page por tipo de documento ──────────────────
  if (documents && documents.length > 0) {
    const isLandscapeRecipe = templateConfig.page_orientation === 'landscape';

    if (isLandscapeRecipe) {
      // ── LANDSCAPE: pair recipe + indications into letter-landscape sheets ─
      // All other docTypes (informe, paraclinical, rest, history…) stay A4 portrait.
      const recipePage = documents.find((d) => d.docType === 'recipe');
      const indicationsPage = documents.find((d) => d.docType === 'indications');
      const otherPages = documents.filter(
        (d) => d.docType !== 'recipe' && d.docType !== 'indications',
      );

      // Extract medication string[] from the first content block of each page.
      // buildRecetasContent and buildRecipeHoja2Content always produce exactly one
      // ContentBlock with value: string[] (one entry per medication).
      function extractMedItems(page: DocumentPage | undefined): string[] {
        if (!page) return [];
        const block = page.content[0];
        if (!block) return [];
        return Array.isArray(block.value) ? (block.value as string[]) : [];
      }

      const recipeItems = extractMedItems(recipePage);
      const indicationItems = extractMedItems(indicationsPage);

      // Chunk into groups of MEDS_PER_LANDSCAPE_SHEET.
      // If recipe has 0 items (fallback prescription block), show 1 sheet.
      const totalItems = Math.max(recipeItems.length, indicationItems.length, 1);
      const sheetCount = Math.ceil(totalItems / MEDS_PER_LANDSCAPE_SHEET);

      const docTitleLandscape = ['Récipe', 'Indicaciones']
        .concat(otherPages.map((d) => getDocLabel(d.docType)))
        .join(' + ');

      return (
        <Document
          title={`${docTitleLandscape} — ${patient.fullName}`}
          author={doctor.fullName}
          subject={docTitleLandscape}
          creator="Delta Salud"
        >
          {/* Landscape sheets: recipe on left, indications on right */}
          {Array.from({ length: sheetCount }, (_, sheetIdx) => {
            const start = sheetIdx * MEDS_PER_LANDSCAPE_SHEET;
            const recipeChunk =
              recipeItems.length > 0
                ? recipeItems.slice(start, start + MEDS_PER_LANDSCAPE_SHEET)
                : [];
            const indicationChunk =
              indicationItems.length > 0
                ? indicationItems.slice(start, start + MEDS_PER_LANDSCAPE_SHEET)
                : [];

            return (
              <RecipeLandscapeSheet
                key={`landscape-sheet-${sheetIdx}`}
                templateConfig={templateConfig}
                doctor={doctor}
                patient={patient}
                formattedDate={formattedDate}
                consultationCode={consultationCode}
                recipeItems={recipeChunk}
                indicationItems={indicationChunk}
                itemOffset={start}
                hasNextSheet={sheetIdx < sheetCount - 1}
              />
            );
          })}

          {/* Non-recipe pages stay as A4 portrait */}
          {otherPages.map((doc, idx) => {
            const pageDocLabel = getDocLabel(doc.docType);
            const visibleBlocks = filterVisible(doc.content);
            return (
              <Page key={`portrait-${doc.docType}-${idx}`} size="A4" style={styles.page}>
                <PageContent
                  styles={styles}
                  headerTitle={headerTitle}
                  docLabel={pageDocLabel}
                  formattedDate={formattedDate}
                  templateConfig={templateConfig}
                  doctor={doctor}
                  patient={patient}
                  consultationCode={consultationCode}
                  visibleBlocks={visibleBlocks}
                  plainNumbers={PLAIN_NUMBER_DOC_TYPES.has(doc.docType)}
                />
              </Page>
            );
          })}
        </Document>
      );
    }

    // ── PORTRAIT multi-page (default) ──────────────────────────────────────
    const docTitle = documents.map((d) => getDocLabel(d.docType)).join(' + ');
    return (
      <Document
        title={`${docTitle} — ${patient.fullName}`}
        author={doctor.fullName}
        subject={docTitle}
        creator="Delta Salud"
      >
        {documents.map((doc, idx) => {
          const pageDocLabel = getDocLabel(doc.docType);
          const visibleBlocks = filterVisible(doc.content);
          return (
            <Page key={`${doc.docType}-${idx}`} size="A4" style={styles.page}>
              <PageContent
                styles={styles}
                headerTitle={headerTitle}
                docLabel={pageDocLabel}
                formattedDate={formattedDate}
                templateConfig={templateConfig}
                doctor={doctor}
                patient={patient}
                consultationCode={consultationCode}
                visibleBlocks={visibleBlocks}
                plainNumbers={PLAIN_NUMBER_DOC_TYPES.has(doc.docType)}
              />
            </Page>
          );
        })}
      </Document>
    );
  }

  // ── MODO SINGLE-PÁGINA: comportamiento original ─────────────────────────
  const docLabel = getDocLabel(docType);
  const visibleBlocks = filterVisible(content);

  // Single-page landscape: recipe on left, empty right half.
  if (templateConfig.page_orientation === 'landscape' && docType === 'recipe') {
    const recipeItems = Array.isArray(content[0]?.value) ? (content[0].value as string[]) : [];
    return (
      <Document
        title={`Récipe — ${patient.fullName}`}
        author={doctor.fullName}
        subject="Récipe"
        creator="Delta Salud"
      >
        <RecipeLandscapeSheet
          templateConfig={templateConfig}
          doctor={doctor}
          patient={patient}
          formattedDate={formattedDate}
          consultationCode={consultationCode}
          recipeItems={recipeItems}
          indicationItems={[]}
          itemOffset={0}
          hasNextSheet={false}
        />
      </Document>
    );
  }

  return (
    <Document
      title={`${docLabel} — ${patient.fullName}`}
      author={doctor.fullName}
      subject={docLabel}
      creator="Delta Salud"
    >
      <Page size="A4" style={styles.page}>
        <PageContent
          styles={styles}
          headerTitle={headerTitle}
          docLabel={docLabel}
          formattedDate={formattedDate}
          templateConfig={templateConfig}
          doctor={doctor}
          patient={patient}
          consultationCode={consultationCode}
          visibleBlocks={visibleBlocks}
          plainNumbers={PLAIN_NUMBER_DOC_TYPES.has(docType)}
        />
      </Page>
    </Document>
  );
}
