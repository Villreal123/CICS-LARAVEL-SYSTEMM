import { useEffect, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'sonner';

type Appointment = {
    id: number;
    student_name: string;
    student_id: string;
    course_section: string;
    instructor: string;
    consult_date: string;
    consult_time: string;
    reason: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
};

type Props = {
    appointments: Appointment[];
    filters?: { search?: string; status?: string };
};

type AppointmentForm = {
    student_name: string;
    student_id: string;
    course_section: string;
    instructor: string;
    consult_date: string;
    consult_time: string;
    reason: string;
};

const emptyForm: AppointmentForm = {
    student_name: '',
    student_id: '',
    course_section: '',
    instructor: '',
    consult_date: '',
    consult_time: '',
    reason: '',
};

const statuses = ['pending', 'confirmed', 'completed', 'cancelled'] as const;

function formatDate(value: string) {
    if (!value) return '';
    return new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString(undefined, {
        year: 'numeric', month: 'short', day: 'numeric',
    });
}

function formatTime(value: string) {
    if (!value) return '';
    const [hour, minute] = value.split(':');
    const date = new Date();
    date.setHours(Number(hour), Number(minute), 0, 0);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function AppointmentIndex({ appointments = [], filters = {} }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? 'all');

    const form = useForm<AppointmentForm>(emptyForm);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            router.get('/appointments', { search, status }, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ['appointments', 'filters'],
            });
        }, 300);
        return () => window.clearTimeout(timer);
    }, [search, status]);

    function resetForm() {
        form.reset();
        form.clearErrors();
        setEditingId(null);
    }

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(editingId ? 'Appointment updated.' : 'Appointment created.');
                resetForm();
            },
            onError: () => toast.error('Please check the form for errors.'),
        };

        if (editingId) {
            form.put(`/appointments/${editingId}`, options);
        } else {
            form.post('/appointments', options);
        }
    }

    function startEdit(appointment: Appointment) {
        setEditingId(appointment.id);
        form.setData({
            student_name: appointment.student_name,
            student_id: appointment.student_id,
            course_section: appointment.course_section,
            instructor: appointment.instructor,
            consult_date: appointment.consult_date.slice(0, 10),
            consult_time: appointment.consult_time.slice(0, 5),
            reason: appointment.reason,
        });
        form.clearErrors();
        document.getElementById('appointment-form')?.scrollIntoView({ behavior: 'smooth' });
    }

    function deleteAppointment(appointment: Appointment) {
        if (!window.confirm(`Delete the appointment for ${appointment.student_name}?`)) return;
        router.delete(`/appointments/${appointment.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (editingId === appointment.id) resetForm();
                toast.success('Appointment deleted.');
            },
            onError: () => toast.error('Unable to delete this appointment.'),
        });
    }

    function changeStatus(appointment: Appointment, nextStatus: string) {
        router.patch(`/appointments/${appointment.id}/status`, { status: nextStatus }, {
            preserveScroll: true,
            onSuccess: () => toast.success('Appointment status updated.'),
            onError: () => toast.error('Unable to update appointment status.'),
        });
    }

    const fieldError = (name: keyof AppointmentForm) => form.errors[name];

    return (
        <div className="cics-app">
            <header className="topbar">
                <div className="brand-mark">CICS</div>
                <div>
                    <h1>College of Information and Computing Sciences</h1>
                    <p>Consultation Appointment System</p>
                </div>
            </header>

            <main className="container">
                <section className="welcome">
                    <div>
                        <p className="eyebrow">STUDENT SERVICES</p>
                        <h2>Manage Your Consultations</h2>
                        <p className="muted">Schedule, view, update, and cancel your appointments.</p>
                    </div>
                    <div className="welcome-icon" aria-hidden="true">▦</div>
                </section>

                <section className="panel" id="appointment-form">
                    <div className="section-heading">
                        <div>
                            <h2>{editingId ? 'Update Appointment' : 'Book a Consultation'}</h2>
                            <p className="muted">Fill out the appointment details.</p>
                        </div>
                        <span className="tag">Appointment Form</span>
                    </div>

                    <form onSubmit={submit} noValidate>
                        <div className="form-grid">
                            <label>Student Name
                                <input value={form.data.student_name} onChange={e => form.setData('student_name', e.target.value)} placeholder="Enter your full name" required />
                                {fieldError('student_name') && <small className="field-error">{fieldError('student_name')}</small>}
                            </label>
                            <label>Student ID
                                <input value={form.data.student_id} onChange={e => form.setData('student_id', e.target.value)} placeholder="Enter your student ID" required />
                                {fieldError('student_id') && <small className="field-error">{fieldError('student_id')}</small>}
                            </label>
                            <label>Course / Year &amp; Section
                                <input value={form.data.course_section} onChange={e => form.setData('course_section', e.target.value)} placeholder="e.g., BSIT 2A" required />
                                {fieldError('course_section') && <small className="field-error">{fieldError('course_section')}</small>}
                            </label>
                            <label>Instructor
                                <input value={form.data.instructor} onChange={e => form.setData('instructor', e.target.value)} placeholder="Enter instructor's name" required />
                                {fieldError('instructor') && <small className="field-error">{fieldError('instructor')}</small>}
                            </label>
                            <label>Consultation Date
                                <input type="date" min={new Date().toISOString().slice(0, 10)} value={form.data.consult_date} onChange={e => form.setData('consult_date', e.target.value)} required />
                                {fieldError('consult_date') && <small className="field-error">{fieldError('consult_date')}</small>}
                            </label>
                            <label>Consultation Time
                                <input type="time" value={form.data.consult_time} onChange={e => form.setData('consult_time', e.target.value)} required />
                                {fieldError('consult_time') && <small className="field-error">{fieldError('consult_time')}</small>}
                            </label>
                            <label className="full">Reason for Consultation
                                <textarea rows={3} value={form.data.reason} onChange={e => form.setData('reason', e.target.value)} placeholder="Why do you need a consultation?" required />
                                {fieldError('reason') && <small className="field-error">{fieldError('reason')}</small>}
                            </label>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn primary" disabled={form.processing}>
                                {form.processing ? 'Saving...' : editingId ? 'Save Changes' : 'Create Appointment'}
                            </button>
                            {editingId !== null && <button type="button" className="btn secondary" onClick={resetForm}>Cancel Edit</button>}
                        </div>
                    </form>
                </section>

                <section className="panel">
                    <div className="section-heading list-heading">
                        <div>
                            <h2>Appointment Records</h2>
                            <p className="muted">View and manage scheduled consultations.</p>
                        </div>
                        <div className="count"><span>{appointments.length}</span><small>appointments</small></div>
                    </div>

                    <div className="toolbar">
                        <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by student, ID, or instructor" aria-label="Search appointments" />
                        <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status">
                            <option value="all">All statuses</option>
                            {statuses.map(item => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
                        </select>
                    </div>

                    <div className="table-wrap">
                        <table>
                            <thead><tr><th>Student</th><th>Instructor</th><th>Date &amp; Time</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
                            <tbody>
                                {appointments.map(appointment => (
                                    <tr key={appointment.id}>
                                        <td><strong>{appointment.student_name}</strong><span className="subtext">{appointment.student_id}<br />{appointment.course_section}</span></td>
                                        <td>{appointment.instructor}</td>
                                        <td><strong>{formatDate(appointment.consult_date)}</strong><span className="subtext">{formatTime(appointment.consult_time)}</span></td>
                                        <td>{appointment.reason}</td>
                                        <td>
                                            <span className={`badge badge-${appointment.status}`}>{appointment.status}</span>
                                            <select className="status-select" value={appointment.status} onChange={e => changeStatus(appointment, e.target.value)} aria-label={`Change status for ${appointment.student_name}`}>
                                                {statuses.map(item => <option key={item} value={item}>{item}</option>)}
                                            </select>
                                        </td>
                                        <td className="action-cell">
                                            <button type="button" className="action-btn edit-btn" onClick={() => startEdit(appointment)}>Edit</button>
                                            <button type="button" className="action-btn delete-btn" onClick={() => deleteAppointment(appointment)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {appointments.length === 0 && <p className="empty">No appointments found. Create your first appointment above.</p>}
                </section>

                <p className="footnote">CICS Consultation Appointment System | Student Services</p>
            </main>
        </div>
    );
}
