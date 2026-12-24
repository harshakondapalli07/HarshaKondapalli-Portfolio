import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { BudgetRange, ServiceName } from '../data/siteData';
import { db, handleFirestoreError, OperationType } from './firebase';

export type EnquiryStatus = 'new' | 'contacted' | 'scheduled' | 'archived';
export type SlotStatus = 'booked' | 'blocked';
export type TimeSlotLabel = '10:30 AM IST' | '04:00 PM IST' | '07:30 PM IST';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMin: 5,
  emailMax: 150,
  phoneMax: 25,
  descriptionMin: 10,
  descriptionMax: 2000,
  notesMax: 1500,
} as const;

export interface BookedSlotRecord {
  id: string;
  dateIso: string;
  timeSlot: TimeSlotLabel;
  status: SlotStatus;
  createdAt: Timestamp | null;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: ServiceName;
  budget: BudgetRange;
  description: string;
  callDateIso: string;
  callSlot: string;
  callSlotId: string;
  status: EnquiryStatus;
  notes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CreateEnquiryInput {
  name: string;
  email: string;
  phone: string;
  serviceType: ServiceName;
  budget: BudgetRange;
  description: string;
  callDateIso?: string;
  callTimeSlot?: TimeSlotLabel | null;
  callLabel?: string | null;
}

const SLOT_SUFFIX_MAP: Record<TimeSlotLabel, string> = {
  '10:30 AM IST': '1030',
  '04:00 PM IST': '1600',
  '07:30 PM IST': '1930',
};

export function makeSlotId(dateIso: string, timeSlot: TimeSlotLabel): string {
  return `${dateIso}_${SLOT_SUFFIX_MAP[timeSlot]}`;
}

export function generateEnquiryId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `enq_${hex}`;
}

export function subscribeBookedSlots(
  onUpdate: (slots: BookedSlotRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'bookedSlots';
  const q = query(
    collection(db, path),
    where('status', 'in', ['booked', 'blocked']),
    limit(150)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const records: BookedSlotRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          dateIso: String(data.dateIso ?? ''),
          timeSlot: String(data.timeSlot ?? '10:30 AM IST') as TimeSlotLabel,
          status: (data.status === 'blocked' ? 'blocked' : 'booked') as SlotStatus,
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
        };
      });
      records.sort((a, b) => a.id.localeCompare(b.id));
      onUpdate(records);
    },
    (error) => {
      console.error('Failed to subscribe booked slots:', error);
      onError?.(error);
    }
  );
}

export async function submitEnquiry(
  input: CreateEnquiryInput
): Promise<{ enquiryId: string; callSlotId: string }> {
  const enquiryId = generateEnquiryId();
  const hasCall = Boolean(input.callDateIso && input.callTimeSlot && input.callLabel);
  const callDateIso = hasCall ? String(input.callDateIso).slice(0, 10) : '';
  const callSlot = hasCall ? String(input.callTimeSlot).slice(0, 40) : '';
  const callSlotId = hasCall && input.callTimeSlot
    ? makeSlotId(callDateIso, input.callTimeSlot)
    : '';

  const enquiryPayload = {
    name: input.name.trim().slice(0, FIELD_LIMITS.nameMax),
    email: input.email.trim().slice(0, FIELD_LIMITS.emailMax),
    phone: input.phone.trim().slice(0, FIELD_LIMITS.phoneMax),
    serviceType: input.serviceType,
    budget: input.budget,
    description: input.description.trim().slice(0, FIELD_LIMITS.descriptionMax),
    callDateIso,
    callSlot,
    callSlotId,
    status: 'new' as const,
    notes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    if (hasCall && input.callTimeSlot && callSlotId) {
      const slotRef = doc(db, 'bookedSlots', callSlotId);
      batch.set(slotRef, {
        dateIso: callDateIso,
        timeSlot: input.callTimeSlot,
        status: 'booked',
        createdAt: serverTimestamp(),
      });
    }
    const enquiryRef = doc(db, 'enquiries', enquiryId);
    batch.set(enquiryRef, enquiryPayload);
    await batch.commit();
    return { enquiryId, callSlotId };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      hasCall ? `enquiries/${enquiryId} + bookedSlots/${callSlotId}` : `enquiries/${enquiryId}`
    );
  }
}

export function subscribeEnquiries(
  onUpdate: (enquiries: EnquiryRecord[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'enquiries';
  const q = query(
    collection(db, path),
    where('status', 'in', ['new', 'contacted', 'scheduled', 'archived']),
    limit(100)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const records: EnquiryRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          serviceType: String(data.serviceType ?? 'Website Development') as ServiceName,
          budget: String(data.budget ?? '₹15,000–₹35,000') as BudgetRange,
          description: String(data.description ?? ''),
          callDateIso: String(data.callDateIso ?? ''),
          callSlot: String(data.callSlot ?? ''),
          callSlotId: String(data.callSlotId ?? ''),
          status: String(data.status ?? 'new') as EnquiryStatus,
          notes: String(data.notes ?? ''),
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt : null,
        };
      });
      records.sort((a, b) => {
        const timeA = a.createdAt ? a.createdAt.toMillis() : 0;
        const timeB = b.createdAt ? b.createdAt.toMillis() : 0;
        return timeB - timeA;
      });
      onUpdate(records);
    },
    (error) => {
      onError(error);
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Error logged and forwarded via onError callback
      }
    }
  );
}

export async function updateEnquiryAdmin(
  enquiryId: string,
  status: EnquiryStatus,
  notes: string
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      notes: notes.trim().slice(0, FIELD_LIMITS.notesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryAdmin(enquiryId: string): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function blockSlotAdmin(
  dateIso: string,
  timeSlot: TimeSlotLabel
): Promise<void> {
  const slotId = makeSlotId(dateIso, timeSlot);
  const path = `bookedSlots/${slotId}`;
  try {
    await setDoc(doc(db, 'bookedSlots', slotId), {
      dateIso,
      timeSlot,
      status: 'blocked',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function releaseSlotAdmin(slotId: string): Promise<void> {
  const path = `bookedSlots/${slotId}`;
  try {
    await deleteDoc(doc(db, 'bookedSlots', slotId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
