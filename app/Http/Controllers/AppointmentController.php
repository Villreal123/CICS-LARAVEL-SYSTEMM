<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    // Display and search appointments
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status', 'all');

        $appointments = Appointment::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('student_name', 'like', "%{$search}%")
                        ->orWhere('student_id', 'like', "%{$search}%")
                        ->orWhere('instructor', 'like', "%{$search}%");
                });
            })
            ->when($status !== 'all', function ($query) use ($status) {
                $query->whereRaw('LOWER(status) = ?', [$status]);
            })
            ->latest()
            ->get()
            ->map(function ($appointment) {
                return [
                    'id' => $appointment->id,
                    'student_name' => $appointment->student_name,
                    'student_id' => $appointment->student_id,
                    'course_section' => $appointment->course_section,
                    'instructor' => $appointment->instructor,
                    'consult_date' => $appointment->appointment_date->format('Y-m-d'),
                    'consult_time' => substr($appointment->appointment_time, 0, 5),
                    'reason' => $appointment->purpose,
                    'status' => strtolower($appointment->status),
                ];
            });

        return Inertia::render('appointments/index', [
            'appointments' => $appointments,
            'filters' => [
                'search' => $search ?? '',
                'status' => $status,
            ],
        ]);
    }

    // Create appointment
    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_name' => 'required|string|max:255',
            'student_id' => 'required|string|max:255',
            'course_section' => 'required|string|max:255',
            'instructor' => 'required|string|max:255',
            'consult_date' => 'required|date|after_or_equal:today',
            'consult_time' => 'required',
            'reason' => 'required|string',
        ]);

        Appointment::create([
            'user_id' => $request->user()?->id,
            'student_name' => $validated['student_name'],
            'student_id' => $validated['student_id'],
            'course_section' => $validated['course_section'],
            'instructor' => $validated['instructor'],
            'appointment_date' => $validated['consult_date'],
            'appointment_time' => $validated['consult_time'],
            'purpose' => $validated['reason'],
            'status' => 'pending',
        ]);

        return redirect()->route('appointments.index');
    }

    // Update appointment details
    public function update(Request $request, Appointment $appointment)
    {
        $validated = $request->validate([
            'student_name' => 'required|string|max:255',
            'student_id' => 'required|string|max:255',
            'course_section' => 'required|string|max:255',
            'instructor' => 'required|string|max:255',
            'consult_date' => 'required|date',
            'consult_time' => 'required',
            'reason' => 'required|string',
        ]);

        $appointment->update([
            'student_name' => $validated['student_name'],
            'student_id' => $validated['student_id'],
            'course_section' => $validated['course_section'],
            'instructor' => $validated['instructor'],
            'appointment_date' => $validated['consult_date'],
            'appointment_time' => $validated['consult_time'],
            'purpose' => $validated['reason'],
        ]);

        return redirect()->route('appointments.index');
    }

    // Update appointment status
    public function updateStatus(Request $request, Appointment $appointment)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $appointment->update([
            'status' => $validated['status'],
        ]);

        return redirect()->route('appointments.index');
    }

    // Delete appointment
    public function destroy(Appointment $appointment)
    {
        $appointment->delete();

        return redirect()->route('appointments.index');
    }
}
