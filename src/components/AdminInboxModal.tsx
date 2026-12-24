import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  Loader2,
  LogOut,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CALENDAR_WEEKS, TIME_SLOTS } from '../data/siteData';
import {
  blockSlotAdmin,
  BookedSlotRecord,
  deleteEnquiryAdmin,
  EnquiryRecord,
  EnquiryStatus,
  FIELD_LIMITS,
  makeSlotId,
  releaseSlotAdmin,
  subscribeBookedSlots,
  subscribeEnquiries,
  TimeSlotLabel,
  updateEnquiryAdmin,
} from '../lib/enquiryService';
import { ADMIN_EMAIL } from '../lib/firebase';

interface AdminInboxModalProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: EnquiryStatus[] = [
  'new',
  'contacted',
  'scheduled',
  'archived',
];

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  scheduled: 'Scheduled',
  archived: 'Archived',
};

function formatDate(timestamp: EnquiryRecord['createdAt']): string {
  if (!timestamp) return 'Just now';
  try {
    return timestamp.toDate().toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export function AdminInboxModal({ open, onClose }: AdminInboxModalProps) {
  const { authReady, user, isAdmin, authBusy, authError, signInWithGoogle, signOutUser, clearAuthError } =
    useAuth();

  const [tab, setTab] = useState<'enquiries' | 'slots'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [bookedSlots, setBookedSlots] = useState<BookedSlotRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [slotBusyId, setSlotBusyId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !authReady || !isAdmin) {
      setEnquiries([]);
      setDataError(null);
      return;
    }

    setDataLoading(true);
    setDataError(null);

    const unsubEnquiries = subscribeEnquiries(
      (records) => {
        setEnquiries(records);
        setDataLoading(false);
        setDataError(null);
      },
      () => {
        setDataLoading(false);
        setDataError('Could not load enquiries. Check Firestore permissions and try again.');
      }
    );

    const unsubSlots = subscribeBookedSlots(
      (records) => setBookedSlots(records),
      () => {
        // Non-fatal; enquiry list error already surfaces connectivity problems
      }
    );

    return () => {
      unsubEnquiries();
      unsubSlots();
    };
  }, [open, authReady, isAdmin]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.serviceType.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, searchQuery]);

  const selectedEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedId) ?? filteredEnquiries[0] ?? null,
    [enquiries, filteredEnquiries, selectedId]
  );

  useEffect(() => {
    if (!selectedEnquiry) return;
    setDraftStatus(selectedEnquiry.status);
    setDraftNotes(selectedEnquiry.notes);
    setSaveFeedback(null);
    setConfirmDeleteId(null);
  }, [selectedEnquiry?.id]);

  const counts = useMemo(() => {
    const next = { total: enquiries.length, new: 0, scheduled: 0, archived: 0 };
    for (const item of enquiries) {
      if (item.status === 'new') next.new += 1;
      if (item.status === 'scheduled') next.scheduled += 1;
      if (item.status === 'archived') next.archived += 1;
    }
    return next;
  }, [enquiries]);

  const bookedSlotMap = useMemo(() => {
    const map = new Map<string, BookedSlotRecord>();
    for (const slot of bookedSlots) {
      map.set(slot.id, slot);
    }
    return map;
  }, [bookedSlots]);

  const handleSaveEnquiry = async () => {
    if (!selectedEnquiry || saving) return;
    setSaving(true);
    setSaveFeedback(null);
    setDataError(null);
    try {
      await updateEnquiryAdmin(selectedEnquiry.id, draftStatus, draftNotes);
      setSaveFeedback('Saved');
    } catch {
      setDataError('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEnquiry = async (enquiryId: string) => {
    if (saving) return;
    setSaving(true);
    setDataError(null);
    try {
      await deleteEnquiryAdmin(enquiryId);
      setConfirmDeleteId(null);
      if (selectedId === enquiryId) setSelectedId(null);
    } catch {
      setDataError('Failed to delete enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSlot = async (
    dateIso: string,
    timeSlot: TimeSlotLabel
  ) => {
    const slotId = makeSlotId(dateIso, timeSlot);
    setSlotBusyId(slotId);
    setDataError(null);
    try {
      if (bookedSlotMap.has(slotId)) {
        await releaseSlotAdmin(slotId);
      } else {
        await blockSlotAdmin(dateIso, timeSlot);
      }
    } catch {
      setDataError('Failed to update slot availability.');
    } finally {
      setSlotBusyId(null);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-inbox-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-surface/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-surface-card border border-border-strong rounded-DEFAULT flex flex-col overflow-hidden animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border-subtle bg-surface">
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="admin-inbox-title"
                className="font-headline text-title-md text-on-surface truncate"
              >
                Nexora Labs Admin
              </h2>
              <p className="font-mono text-mono-xs text-on-surface-muted truncate">
                {user ? user.email : 'Enquiries & Call Availability'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user && (
              <button
                type="button"
                disabled={authBusy}
                onClick={signOutUser}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-DEFAULT border border-border-subtle bg-surface-card text-on-surface-muted hover:text-on-surface hover:border-border-strong font-label text-label-lg whitespace-nowrap transition-colors duration-150"
              >
                <LogOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="w-9 h-9 rounded-DEFAULT bg-surface-card border border-border-subtle hover:border-primary text-on-surface inline-flex items-center justify-center transition-colors duration-150"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!authReady ? (
          <div className="p-12 flex items-center justify-center gap-2 font-mono text-mono-xs text-on-surface-muted">
            <Loader2 className="w-4 h-4 animate-spin text-primary" aria-hidden="true" />
            <span>Checking session...</span>
          </div>
        ) : !user ? (
          <div className="p-8 sm:p-12 flex flex-col items-center text-center gap-5">
            <div className="w-12 h-12 rounded-DEFAULT bg-surface border border-border-subtle flex items-center justify-center text-primary">
              <ShieldCheck className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="max-w-md flex flex-col gap-2">
              <h3 className="font-headline text-headline-md text-on-surface">
                Studio Owner Sign-In
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Sign in with your Google account ({ADMIN_EMAIL}) to review submitted enquiries, update lead statuses, and manage discovery call slots.
              </p>
            </div>
            {authError && (
              <div
                role="alert"
                className="flex items-center gap-2 font-mono text-mono-xs text-error bg-surface border border-error/60 px-4 py-2.5 rounded-DEFAULT"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}
            <button
              type="button"
              disabled={authBusy}
              onClick={() => {
                clearAuthError();
                void signInWithGoogle();
              }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-70 px-6 py-3 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150"
            >
              {authBusy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign in with Google</span>
              )}
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="p-8 sm:p-12 flex flex-col items-center text-center gap-4">
            <AlertCircle className="w-8 h-8 text-error" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-headline text-headline-md text-on-surface">
              Access Restricted
            </h3>
            <p className="font-body text-body-md text-on-surface-muted max-w-md">
              You are signed in as <span className="text-on-surface">{user.email}</span>. Client enquiries are private to the studio owner ({ADMIN_EMAIL}).
            </p>
            <button
              type="button"
              onClick={signOutUser}
              className="inline-flex items-center gap-2 bg-surface border border-border-subtle hover:border-primary text-on-surface px-5 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
            >
              <LogOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Switch Account</span>
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Summary strip + Tabs */}
            <div className="px-5 py-4 border-b border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5 font-mono text-mono-xs tabular-nums">
                <div>
                  <span className="text-on-surface-muted">TOTAL </span>
                  <span className="text-on-surface font-semibold">{counts.total}</span>
                </div>
                <div>
                  <span className="text-on-surface-muted">NEW </span>
                  <span className="text-primary font-semibold">{counts.new}</span>
                </div>
                <div>
                  <span className="text-on-surface-muted">SCHEDULED </span>
                  <span className="text-accent-teal font-semibold">{counts.scheduled}</span>
                </div>
                <div>
                  <span className="text-on-surface-muted">SLOTS LOCKED </span>
                  <span className="text-on-surface font-semibold">{bookedSlots.length}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 p-1 bg-surface rounded-sm border border-border-subtle w-fit">
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                    tab === 'enquiries'
                      ? 'bg-surface-elevated text-on-surface'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  Enquiries
                </button>
                <button
                  type="button"
                  onClick={() => setTab('slots')}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                    tab === 'slots'
                      ? 'bg-surface-elevated text-on-surface'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  Call Slots
                </button>
              </div>
            </div>

            {dataError && (
              <div
                role="alert"
                className="mx-5 mt-4 flex items-center gap-2 bg-surface border border-error/70 rounded-DEFAULT px-4 py-2.5 font-mono text-mono-xs text-error"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{dataError}</span>
              </div>
            )}

            {tab === 'enquiries' ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden min-h-[380px]">
                {/* Left list */}
                <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-border-subtle flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-border-subtle flex flex-col gap-3">
                    <div className="relative">
                      <Search className="w-4 h-4 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search name, email, service..."
                        className="w-full bg-surface border border-border-subtle rounded-DEFAULT pl-9 pr-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', ...STATUS_OPTIONS] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setStatusFilter(status)}
                          className={`px-2.5 py-1 rounded-sm font-mono text-mono-xs border transition-colors duration-150 ${
                            statusFilter === status
                              ? 'border-primary text-primary bg-surface'
                              : 'border-border-subtle text-on-surface-muted hover:text-on-surface'
                          }`}
                        >
                          {status === 'all' ? 'All' : STATUS_LABELS[status]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-border-subtle max-h-[260px] md:max-h-none">
                    {dataLoading ? (
                      <div className="p-8 flex items-center justify-center gap-2 font-mono text-mono-xs text-on-surface-muted">
                        <Loader2 className="w-4 h-4 animate-spin text-primary" aria-hidden="true" />
                        <span>Loading enquiries...</span>
                      </div>
                    ) : filteredEnquiries.length === 0 ? (
                      <div className="p-8 text-center font-body text-body-md text-on-surface-muted">
                        No enquiries match this filter yet.
                      </div>
                    ) : (
                      filteredEnquiries.map((item) => {
                        const active = selectedEnquiry?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className={`w-full text-left p-4 flex flex-col gap-1 transition-colors duration-150 ${
                              active
                                ? 'bg-surface-elevated'
                                : 'hover:bg-surface/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-title text-title-md text-on-surface truncate">
                                {item.name}
                              </span>
                              <span
                                className={`font-mono text-mono-xs shrink-0 ${
                                  item.status === 'new'
                                    ? 'text-primary'
                                    : item.status === 'scheduled'
                                      ? 'text-accent-teal'
                                      : 'text-on-surface-muted'
                                }`}
                              >
                                {STATUS_LABELS[item.status]}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 font-mono text-mono-xs text-on-surface-muted truncate">
                              <span className="truncate">{item.serviceType}</span>
                              <span aria-hidden="true">·</span>
                              <span className="shrink-0">{item.budget}</span>
                            </div>
                            <span className="font-mono text-mono-xs text-on-surface-muted/80 tabular-nums">
                              {formatDate(item.createdAt)}
                              {item.callSlot ? ` · Call: ${item.callDateIso}` : ''}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Right detail */}
                <div className="md:col-span-7 p-5 overflow-y-auto flex flex-col gap-5">
                  {!selectedEnquiry ? (
                    <div className="flex-1 flex items-center justify-center text-on-surface-muted font-body text-body-md py-12">
                      Select an enquiry to view details and reply.
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline text-headline-md text-on-surface">
                            {selectedEnquiry.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-mono-xs text-on-surface-muted">
                            <span>{selectedEnquiry.email}</span>
                            {selectedEnquiry.phone && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{selectedEnquiry.phone}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                              `Re: ${selectedEnquiry.serviceType} — Nexora Labs`
                            )}`}
                            className="inline-flex items-center gap-1 bg-surface border border-border-subtle hover:border-primary hover:text-primary px-3 py-1.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
                          >
                            <span>Email</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          {selectedEnquiry.phone && (
                            <a
                              href={`https://wa.me/${selectedEnquiry.phone.replace(/[^\d]/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 bg-surface border border-border-subtle hover:border-primary hover:text-primary px-3 py-1.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
                            >
                              <span>WhatsApp</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-surface border border-border-subtle rounded-DEFAULT font-mono text-mono-xs">
                        <div>
                          <dt className="text-on-surface-muted">SERVICE</dt>
                          <dd className="text-on-surface mt-1">{selectedEnquiry.serviceType}</dd>
                        </div>
                        <div>
                          <dt className="text-on-surface-muted">BUDGET</dt>
                          <dd className="text-on-surface mt-1">{selectedEnquiry.budget}</dd>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <dt className="text-on-surface-muted">DISCOVERY CALL</dt>
                          <dd className="text-primary mt-1">
                            {selectedEnquiry.callSlot
                              ? `${selectedEnquiry.callDateIso} · ${selectedEnquiry.callSlot}`
                              : 'None requested'}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex flex-col gap-1.5">
                        <span className="font-mono text-mono-xs text-primary">
                          PROJECT BRIEF
                        </span>
                        <p className="font-body text-body-md text-on-surface whitespace-pre-wrap">
                          {selectedEnquiry.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border-subtle flex flex-col gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="flex flex-col gap-1.5">
                            <span className="font-mono text-mono-xs text-on-surface-muted">
                              STATUS
                            </span>
                            <select
                              value={draftStatus}
                              onChange={(e) => {
                                setDraftStatus(e.target.value as EnquiryStatus);
                                setSaveFeedback(null);
                              }}
                              className="bg-surface border border-border-subtle rounded-DEFAULT px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                            >
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                  {STATUS_LABELS[status]}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>

                        <label className="flex flex-col gap-1.5">
                          <span className="font-mono text-mono-xs text-on-surface-muted">
                            PRIVATE NOTES
                          </span>
                          <textarea
                            rows={3}
                            maxLength={FIELD_LIMITS.notesMax}
                            value={draftNotes}
                            onChange={(e) => {
                              setDraftNotes(e.target.value);
                              setSaveFeedback(null);
                            }}
                            placeholder="Add quote notes, follow-up date, or call outcomes..."
                            className="bg-surface border border-border-subtle rounded-DEFAULT px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
                          />
                        </label>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => void handleSaveEnquiry()}
                              className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-70 px-4 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
                            >
                              {saving ? (
                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                              ) : (
                                <Save className="w-4 h-4" aria-hidden="true" />
                              )}
                              <span>Save Changes</span>
                            </button>
                            {saveFeedback && (
                              <span className="inline-flex items-center gap-1 font-mono text-mono-xs text-accent-teal">
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                {saveFeedback}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            {selectedEnquiry.callSlotId &&
                              bookedSlotMap.has(selectedEnquiry.callSlotId) && (
                                <button
                                  type="button"
                                  disabled={slotBusyId === selectedEnquiry.callSlotId}
                                  onClick={async () => {
                                    setSlotBusyId(selectedEnquiry.callSlotId);
                                    try {
                                      await releaseSlotAdmin(selectedEnquiry.callSlotId);
                                    } catch {
                                      setDataError('Could not release call slot.');
                                    } finally {
                                      setSlotBusyId(null);
                                    }
                                  }}
                                  className="px-3 py-2 rounded-DEFAULT border border-border-subtle bg-surface text-on-surface-muted hover:text-on-surface hover:border-primary font-label text-label-lg transition-colors duration-150"
                                >
                                  Release Slot
                                </button>
                              )}

                            {confirmDeleteId === selectedEnquiry.id ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => void handleDeleteEnquiry(selectedEnquiry.id)}
                                  className="px-3 py-2 rounded-DEFAULT bg-error text-on-error font-label text-label-lg transition-colors duration-150"
                                >
                                  Confirm Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-2 font-label text-label-lg text-on-surface-muted hover:text-on-surface"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(selectedEnquiry.id)}
                                aria-label="Delete enquiry"
                                className="w-9 h-9 rounded-DEFAULT border border-border-subtle bg-surface text-on-surface-muted hover:text-error hover:border-error inline-flex items-center justify-center transition-colors duration-150"
                              >
                                <Trash2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* Call Slots Manager */
              <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-5 max-h-[65vh]">
                <div className="flex items-center gap-2 font-body text-body-md text-on-surface-muted">
                  <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>
                    Click any slot to block it from public bookings or reopen a reserved/blocked slot.
                  </span>
                </div>

                <div className="flex flex-col gap-6">
                  {CALENDAR_WEEKS.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-mono-xs text-primary">
                        {week[0].monthHeading} · WEEK OF {week[0].label.toUpperCase()}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {week
                          .filter((d) => d.available)
                          .map((day) => (
                            <div
                              key={day.iso}
                              className="bg-surface border border-border-subtle rounded-DEFAULT p-3.5 flex flex-col gap-2.5"
                            >
                              <span className="font-title text-title-md text-on-surface">
                                {day.label} ({day.weekday})
                              </span>
                              <div className="flex flex-col gap-1.5">
                                {TIME_SLOTS.map((slot) => {
                                  const slotId = makeSlotId(day.iso, slot.full);
                                  const existing = bookedSlotMap.get(slotId);
                                  const busy = slotBusyId === slotId;
                                  return (
                                    <button
                                      key={slotId}
                                      type="button"
                                      disabled={busy}
                                      onClick={() => void handleToggleSlot(day.iso, slot.full)}
                                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-sm border font-mono text-mono-xs transition-colors duration-150 ${
                                        existing?.status === 'booked'
                                          ? 'border-primary/60 bg-primary/10 text-primary'
                                          : existing?.status === 'blocked'
                                            ? 'border-border-strong bg-surface-elevated text-on-surface-muted'
                                            : 'border-border-subtle bg-surface-card text-on-surface hover:border-primary'
                                      }`}
                                    >
                                      <span>{slot.full}</span>
                                      <span>
                                        {busy
                                          ? '...'
                                          : existing?.status === 'booked'
                                            ? 'Booked · Release'
                                            : existing?.status === 'blocked'
                                              ? 'Closed · Open'
                                              : 'Open · Block'}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
