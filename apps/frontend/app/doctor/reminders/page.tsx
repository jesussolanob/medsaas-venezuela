'use client';

import { useState, useEffect } from 'react';
import {
  Bell,
  Calendar,
  MessageCircle,
  Mail,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  CheckSquare,
  Square,
  Send,
  Info,
  X,
  Phone,
} from 'lucide-react';
import { getDoctorProfile } from '@/app/doctor/actions';
import {
  getUpcomingConsultations,
  getUpcomingAppointments,
  getAutomaticRemindersEnabled,
  setAutomaticRemindersEnabled,
} from './actions';
// L2 (2026-04-29): timezone helpers para que "Hoy" matchee el dia local Caracas.
import { toLocalYMD } from '@/lib/timezone';
// L6 (2026-04-29): normaliza telefonos venezolanos (legacy free-text + canonico).
import { normalizePhoneIntl } from '@/lib/phone-utils';
import { showToast } from '@/components/ui/Toaster';

type Consultation = {
  id: string;
  /** Discrimina la fuente: 'consultation' → id es UUID de consulta; 'appointment' → id es appt-<uuid> */
  source: 'consultation' | 'appointment';
  consultation_code: string;
  consultation_date: string;
  chief_complaint: string | null;
  patient_id: string | null;
  patient_name: string;
  patient_phone: string | null;
  patient_email: string | null;
  plan_name: string | null;
};

type ReminderSent = { id: string; channel: 'whatsapp' | 'email'; sentAt: string };

const DAYS_AHEAD = [0, 1, 3, 7];

export default function RemindersPage() {
  const [upcomingConsults, setUpcomingConsults] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [remindersSent, setRemindersSent] = useState<Record<string, ReminderSent[]>>({});
  const [filterDays, setFilterDays] = useState<number>(7);
  // PRUEBAS 12-07: filtro por DÍA de consulta específico para recordatorios masivos.
  // '' = usar la ventana "días adelante" (filterDays); YYYY-MM-DD = solo ese día.
  const [filterDate, setFilterDate] = useState<string>('');
  const [sending, setSending] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkChannel, setBulkChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [bulkSending, setBulkSending] = useState(false);
  const [doctorName, setDoctorName] = useState('');
  const [doctorPhone, setDoctorPhone] = useState('');
  const [showWhatsAppInfo, setShowWhatsAppInfo] = useState(false);
  // Automatic reminders (WhatsApp + email) on/off. null = still loading.
  const [autoEnabled, setAutoEnabled] = useState<boolean | null>(null);
  const [savingAuto, setSavingAuto] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getAutomaticRemindersEnabled()
      .then((enabled) => {
        if (!cancelled) setAutoEnabled(enabled);
      })
      .catch(() => {
        if (!cancelled) setAutoEnabled(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggleAutomaticReminders() {
    if (autoEnabled === null || savingAuto) return;
    const next = !autoEnabled;
    setSavingAuto(true);
    try {
      const result = await setAutomaticRemindersEnabled(next);
      if (!result.ok) {
        showToast({ type: 'error', message: result.error });
        return;
      }
      setAutoEnabled(next);
      showToast({
        type: 'success',
        message: next
          ? 'Recordatorios automáticos encendidos.'
          : 'Recordatorios automáticos apagados.',
      });
    } catch {
      showToast({ type: 'error', message: 'No se pudo guardar. Intenta de nuevo.' });
    } finally {
      setSavingAuto(false);
    }
  }

  useEffect(() => {
    async function load() {
      try {
        // Fetch doctor profile from NestJS backend (replaces supabase.from('profiles'))
        const profile = await getDoctorProfile();
        if (profile) {
          setDoctorName(`${profile.professionalTitle || ''} ${profile.fullName || ''}`.trim());
          setDoctorPhone(profile.phone || '');
        }

        // Fetch upcoming consultations with patient PII from NestJS backend.
        // Replaces: supabase.from('consultations').select('*, patients(...)').
        // Date filtering is handled in the server action (from today onwards).
        const consultItems = await getUpcomingConsultations();

        // Fetch upcoming appointments (scheduled + confirmed) with full patient PII.
        // Replaces: supabase.from('appointments').select(...).in('status', ['scheduled','confirmed']).
        // The server action performs individual fetches per appointment for unmasked PII.
        const apptItems = await getUpcomingAppointments();

        // Merge, deduplicating by same patient + time within 1 hour
        const combined: Consultation[] = [...consultItems];
        for (const appt of apptItems) {
          const isDup = consultItems.some((c) => {
            const diff = Math.abs(
              new Date(c.consultation_date).getTime() - new Date(appt.consultation_date).getTime(),
            );
            return c.patient_name === appt.patient_name && diff < 3600000;
          });
          if (!isDup) combined.push(appt);
        }
        combined.sort(
          (a, b) =>
            new Date(a.consultation_date).getTime() - new Date(b.consultation_date).getTime(),
        );

        setUpcomingConsults(combined);
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, []);

  // L2 (2026-04-29): diferencia en DIAS DE CALENDARIO en zona Caracas.
  function daysUntil(dateStr: string): number {
    const todayYMD = toLocalYMD(new Date());
    const apptYMD = toLocalYMD(new Date(dateStr));
    const todayMs = new Date(`${todayYMD}T00:00:00-04:00`).getTime();
    const apptMs = new Date(`${apptYMD}T00:00:00-04:00`).getTime();
    return Math.round((apptMs - todayMs) / 86400000);
  }

  function formatDateTime(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('es-VE', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatTime(dateStr: string) {
    return new Date(dateStr).toLocaleTimeString('es-VE', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('es-VE', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  function buildWAMessage(consult: Consultation) {
    const date = formatDate(consult.consultation_date);
    const time = formatTime(consult.consultation_date);
    const doc = doctorName || 'tu especialista';
    // Sin emojis: la pantalla intermedia de WhatsApp en escritorio los renderiza como
    // "�" (mojibake) en su vista previa, aunque la URL sea correcta. Se usan guiones
    // como viñeta hasta resolver el flujo con WhatsApp. Retomar emojis en Fase 5.
    let msg = `Hola ${consult.patient_name}\n\n`;
    msg += `Tu consulta con ${doc} está *confirmada* para:\n\n`;
    msg += `- *Fecha:* ${date}\n`;
    msg += `- *Hora:* ${time}\n`;
    if (consult.plan_name) msg += `- *Servicio:* ${consult.plan_name}\n`;
    msg += `- *Código:* ${consult.consultation_code}\n\n`;
    msg += `Por favor llega con 10 minutos de anticipación.\n\n`;
    msg += `¡Te esperamos!`;
    return encodeURIComponent(msg);
  }

  /** Devuelve el body correcto para POST /api/doctor/reminders/send-email */
  function buildSendEmailPayload(consult: Consultation): Record<string, string> {
    // Los items de citas tienen id con prefijo "appt-<uuid>"; los de consulta usan el UUID directo.
    if (consult.source === 'appointment') {
      const rawId = consult.id.startsWith('appt-') ? consult.id.slice(5) : consult.id;
      return { appointment_id: rawId };
    }
    return { consultation_id: consult.id };
  }

  function sendWhatsApp(consult: Consultation) {
    if (!consult.patient_phone) return;
    setSending(consult.id + '-wa');
    // Normaliza a canónico E.164 sin '+' — acepta VE ('0414…'/'+58…') e internacional.
    const phone = normalizePhoneIntl(consult.patient_phone);
    if (!phone) {
      showToast({ type: 'error', message: 'Teléfono inválido' });
      setSending(null);
      return;
    }
    window.open(`https://wa.me/${phone}?text=${buildWAMessage(consult)}`, '_blank');
    markSent(consult.id, 'whatsapp');
    setTimeout(() => setSending(null), 1000);
  }

  async function sendEmail(consult: Consultation) {
    if (!consult.patient_email) return;
    setSending(consult.id + '-em');
    try {
      const res = await fetch('/api/doctor/reminders/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildSendEmailPayload(consult)),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !json.success) {
        showToast({ type: 'error', message: json.error ?? 'Error al enviar el correo' });
      } else {
        markSent(consult.id, 'email');
        showToast({ type: 'success', message: 'Recordatorio enviado por correo' });
      }
    } catch {
      showToast({ type: 'error', message: 'Error de red al enviar el correo' });
    } finally {
      setSending(null);
    }
  }

  function markSent(consultId: string, channel: 'whatsapp' | 'email') {
    const sent: ReminderSent = {
      id: Date.now().toString(),
      channel,
      sentAt: new Date().toISOString(),
    };
    setRemindersSent((prev) => ({ ...prev, [consultId]: [...(prev[consultId] ?? []), sent] }));
  }

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((c) => c.id)));
  }

  async function sendBulk() {
    if (selected.size === 0) return;
    setBulkSending(true);
    const targets = filtered.filter((c) => selected.has(c.id));
    for (const consult of targets) {
      if (bulkChannel === 'whatsapp' && consult.patient_phone) {
        // Normaliza a canónico E.164 sin '+' — acepta VE e internacional.
        const phone = normalizePhoneIntl(consult.patient_phone);
        if (phone) {
          window.open(`https://wa.me/${phone}?text=${buildWAMessage(consult)}`, '_blank');
          markSent(consult.id, 'whatsapp');
          await new Promise((r) => setTimeout(r, 500));
        }
      } else if (bulkChannel === 'email' && consult.patient_email) {
        try {
          const res = await fetch('/api/doctor/reminders/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(buildSendEmailPayload(consult)),
          });
          const json = (await res.json()) as { success?: boolean; error?: string };
          if (!res.ok || !json.success) {
            // En un envío masivo el especialista necesita saber CUÁL falló; el
            // nombre ya está visible en esta pantalla y el toast es sólo UI suya.
            showToast({
              type: 'error',
              message: `${consult.patient_name}: ${json.error ?? 'no se pudo enviar el correo'}`,
            });
          } else {
            markSent(consult.id, 'email');
          }
        } catch {
          showToast({
            type: 'error',
            message: `${consult.patient_name}: error de red al enviar el correo`,
          });
        }
        await new Promise((r) => setTimeout(r, 300));
      }
    }
    showToast({ type: 'success', message: 'Recordatorios enviados' });
    setSelected(new Set());
    setBulkSending(false);
  }

  const filtered = upcomingConsults.filter((c) => {
    // Filtro por día específico tiene prioridad sobre la ventana "días adelante".
    if (filterDate) return toLocalYMD(new Date(c.consultation_date)) === filterDate;
    const d = daysUntil(c.consultation_date);
    return d >= 0 && d <= filterDays;
  });

  function urgencyBadge(days: number) {
    if (days === 0)
      return {
        label: 'Hoy',
        cls: 'bg-red-100 text-red-600',
        icon: <AlertCircle className="w-3 h-3" />,
      };
    if (days === 1)
      return {
        label: 'Mañana',
        cls: 'bg-orange-100 text-orange-600',
        icon: <Bell className="w-3 h-3" />,
      };
    if (days <= 3)
      return {
        label: `En ${days} días`,
        cls: 'bg-amber-100 text-amber-600',
        icon: <Clock className="w-3 h-3" />,
      };
    return {
      label: `En ${days} días`,
      cls: 'bg-blue-100 text-blue-600',
      icon: <Calendar className="w-3 h-3" />,
    };
  }

  return (
    <>
      <style>{`.g-bg{background:linear-gradient(135deg,#00C4CC 0%,#0891b2 100%)}`}</style>

      <div className="max-w-3xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Recordatorios</h1>
            <p className="text-sm text-slate-500">
              Envía confirmaciones y recordatorios a tus pacientes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowWhatsAppInfo(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Info className="w-3.5 h-3.5 text-teal-500" /> Configurar WhatsApp
            </button>
            <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
              {DAYS_AHEAD.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setFilterDays(d);
                    setFilterDate('');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    !filterDate && filterDays === d
                      ? 'bg-white text-teal-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {d === 0 ? 'Hoy' : `${d}d`}
                </button>
              ))}
            </div>
            {/* PRUEBAS 12-07: filtro por día de consulta para recordatorios masivos */}
            <div
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 transition-colors ${
                filterDate ? 'border-teal-300 bg-teal-50' : 'border-slate-200 bg-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-teal-500 shrink-0" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="text-xs font-semibold text-slate-600 bg-transparent outline-none"
                aria-label="Filtrar por día de consulta"
              />
              {filterDate && (
                <button
                  onClick={() => setFilterDate('')}
                  className="p-0.5 rounded hover:bg-teal-100"
                  title="Quitar filtro de día"
                >
                  <X className="w-3 h-3 text-teal-600" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Automatic reminders on/off */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-800">Recordatorios automáticos</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {autoEnabled === false
                ? 'Apagados: tus pacientes no reciben recordatorios automáticos. Puedes seguir enviándolos a mano desde esta pantalla.'
                : 'Encendidos: tus pacientes reciben por WhatsApp y por correo un recordatorio 24 horas antes y otro el día de la cita.'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoEnabled !== false}
            aria-label="Recordatorios automáticos"
            disabled={autoEnabled === null || savingAuto}
            onClick={toggleAutomaticReminders}
            className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 disabled:opacity-50 ${autoEnabled === false ? 'bg-slate-300' : 'bg-cyan-500'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${autoEnabled === false ? 'translate-x-0' : 'translate-x-5'}`}
            />
          </button>
        </div>

        {/* Automated WhatsApp message previews (read-only) */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
              Mensajes automáticos — vista previa
            </p>
            <span className="text-[10px] bg-slate-100 text-slate-500 font-medium px-2 py-0.5 rounded-full">
              No editables · Meta aprobados
            </span>
          </div>

          {/* 24h reminder */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              24 horas antes de la cita
            </p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-slate-700 leading-relaxed">
              <p>
                Hola <strong>[Paciente]</strong>, te recordamos que mañana tienes una cita con{' '}
                <strong>{doctorName || '[Especialista]'}</strong> a las <strong>[hora]</strong> en{' '}
                <strong>[consultorio]</strong>.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Si la cita ya está pagada, el mensaje de Cancelar no se incluye.
              </p>
              {/* Quick-reply button pills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(['Confirmar', 'Reagendar', 'Cancelar'] as const).map((label) => (
                  <span
                    key={label}
                    className="text-[11px] font-medium text-cyan-700 border border-cyan-200 bg-white rounded-full px-2.5 py-0.5"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Same-day (3h) reminder */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              El mismo día (≈ 3 horas antes)
            </p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-slate-700 leading-relaxed">
              <p>
                Hola <strong>[Paciente]</strong>, hoy tienes tu cita con{' '}
                <strong>{doctorName || '[Especialista]'}</strong> a las <strong>[hora]</strong> en{' '}
                <strong>[consultorio]</strong>. ¡Te esperamos!
              </p>
            </div>
          </div>
        </div>

        {/* Info box */}
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex items-start gap-3">
          <Bell className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
          <p className="text-sm text-teal-700">
            Selecciona las consultas y haz clic en <strong>Enviar recordatorio</strong> para
            notificar a tus pacientes por WhatsApp o Email.
          </p>
        </div>

        {/* Consults list */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-slate-400 text-sm">
            Cargando consultas...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-200 mb-3" />
            <p className="text-slate-600 font-semibold">Sin consultas próximas</p>
            <p className="text-slate-400 text-sm mt-1">
              {filterDate
                ? `No hay consultas para el ${formatDate(`${filterDate}T12:00:00`)}.`
                : `No hay consultas en los próximos ${filterDays} días.`}
            </p>
          </div>
        ) : (
          <>
            {/* Bulk action bar */}
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-3 flex-wrap">
              <button
                onClick={toggleAll}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
              >
                {selected.size === filtered.length && filtered.length > 0 ? (
                  <CheckSquare className="w-4 h-4 text-teal-500" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
                {selected.size > 0
                  ? `${selected.size} seleccionado${selected.size > 1 ? 's' : ''}`
                  : 'Seleccionar todos'}
              </button>
              {selected.size > 0 && (
                <>
                  <div className="flex items-center gap-1 ml-auto">
                    <button
                      onClick={() => setBulkChannel('whatsapp')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${bulkChannel === 'whatsapp' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}
                    >
                      WhatsApp
                    </button>
                    <button
                      onClick={() => setBulkChannel('email')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${bulkChannel === 'email' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'}`}
                    >
                      Email
                    </button>
                  </div>
                  <button
                    onClick={sendBulk}
                    disabled={bulkSending}
                    className="flex items-center gap-1.5 g-bg text-white px-4 py-1.5 rounded-lg text-xs font-bold disabled:opacity-60 transition-opacity"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {bulkSending ? 'Enviando...' : `Enviar a ${selected.size}`}
                  </button>
                </>
              )}
            </div>

            <div className="space-y-3">
              {filtered.map((consult) => {
                const days = daysUntil(consult.consultation_date);
                const badge = urgencyBadge(days);
                const sent = remindersSent[consult.id] ?? [];
                const isSelected = selected.has(consult.id);
                return (
                  <div
                    key={consult.id}
                    className={`bg-white border rounded-xl p-5 transition-all ${isSelected ? 'border-teal-300 shadow-sm' : 'border-slate-200'}`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <button onClick={() => toggleSelect(consult.id)} className="mt-0.5 shrink-0">
                        {isSelected ? (
                          <CheckSquare className="w-5 h-5 text-teal-500" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                        )}
                      </button>
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-teal-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="font-semibold text-slate-900 text-sm">
                            {consult.patient_name}
                          </p>
                          <span
                            className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${badge.cls}`}
                          >
                            {badge.icon}
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          {formatDateTime(consult.consultation_date)}
                        </p>
                        {consult.plan_name && (
                          <p className="text-xs text-teal-600 font-medium mt-0.5">
                            {consult.plan_name}
                          </p>
                        )}
                        {consult.chief_complaint && (
                          <p className="text-xs text-slate-400 mt-0.5">{consult.chief_complaint}</p>
                        )}

                        {/* Contact info */}
                        <div className="flex items-center gap-3 mt-1.5">
                          {consult.patient_phone && (
                            <span className="flex items-center gap-1 text-[10px] text-slate-400">
                              <Phone className="w-3 h-3" />
                              {consult.patient_phone}
                            </span>
                          )}
                          {consult.patient_email && (
                            <span className="flex items-center gap-1 text-[10px] text-slate-400">
                              <Mail className="w-3 h-3" />
                              {consult.patient_email}
                            </span>
                          )}
                        </div>

                        {/* Sent history */}
                        {sent.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {sent.map((s) => (
                              <span
                                key={s.id}
                                className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold"
                              >
                                <CheckCircle className="w-2.5 h-2.5" />
                                {s.channel === 'whatsapp' ? 'WhatsApp abierto' : 'Email abierto'}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => sendWhatsApp(consult)}
                          disabled={!consult.patient_phone || sending === consult.id + '-wa'}
                          title={
                            !consult.patient_phone
                              ? 'Sin teléfono registrado'
                              : 'Enviar por WhatsApp'
                          }
                          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </button>
                        <button
                          onClick={() => sendEmail(consult)}
                          disabled={!consult.patient_email || sending === consult.id + '-em'}
                          title={
                            !consult.patient_email ? 'Sin email registrado' : 'Enviar por email'
                          }
                          className="flex items-center gap-1.5 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* WhatsApp Setup Info Modal */}
      {showWhatsAppInfo && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setShowWhatsAppInfo(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-500" />
                <h3 className="text-base font-bold text-slate-900">Configurar WhatsApp</h3>
              </div>
              <button
                onClick={() => setShowWhatsAppInfo(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-5">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <p className="text-sm font-bold text-emerald-800 mb-1">¿Cómo funciona?</p>
                <p className="text-sm text-emerald-700">
                  Los recordatorios se envían mediante <strong>WhatsApp Web</strong>. Al hacer clic
                  en &quot;WhatsApp&quot;, se abre una ventana con el mensaje listo para enviar al
                  paciente.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800 mb-3">
                  Pasos para que funcione correctamente:
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full g-bg flex items-center justify-center text-white text-xs font-bold shrink-0">
                      1
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Abre WhatsApp Web en tu navegador
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Ve a{' '}
                        <a
                          href="https://web.whatsapp.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 underline font-medium"
                        >
                          web.whatsapp.com
                        </a>{' '}
                        y escanea el código QR con tu teléfono.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full g-bg flex items-center justify-center text-white text-xs font-bold shrink-0">
                      2
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Mantén la sesión activa
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Deja la pestaña de WhatsApp Web abierta para que los enlaces se abran
                        correctamente.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full g-bg flex items-center justify-center text-white text-xs font-bold shrink-0">
                      3
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Verifica los números de teléfono
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Los pacientes deben tener su número registrado con código de país (ej:
                        584141234567 para Venezuela).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full g-bg flex items-center justify-center text-white text-xs font-bold shrink-0">
                      4
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Haz clic en &quot;Enviar&quot;
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Al hacer clic en el botón WhatsApp, se abre la conversación con el mensaje
                        ya escrito. Solo debes presionar enviar.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-sm font-bold text-amber-800 mb-1">Envío masivo</p>
                <p className="text-xs text-amber-700">
                  Al enviar a múltiples pacientes, se abrirá una ventana de WhatsApp Web por cada
                  paciente. Esto es necesario porque WhatsApp no permite envío automatizado sin la
                  API Business. Deberás confirmar el envío de cada mensaje manualmente.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <p className="text-sm font-bold text-slate-800 mb-1">
                  ¿Quieres envío 100% automático?
                </p>
                <p className="text-xs text-slate-500">
                  Para recordatorios automáticos sin intervención manual, necesitas integrar la{' '}
                  <strong>WhatsApp Business API</strong> de Meta. Esto requiere una cuenta de
                  negocio verificada en Meta Business Suite. Próximamente estará disponible esta
                  integración.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100">
              <button
                onClick={() => setShowWhatsAppInfo(false)}
                className="w-full g-bg text-white py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
