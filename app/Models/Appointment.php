<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Appointment extends Model
{
protected $fillable = [
    'user_id',
    'student_name',
    'student_id',
    'email',
    'phone',
    'department',
    'course_section',
    'instructor',
    'purpose',
    'appointment_date',
    'appointment_time',
    'notes',
    'status',
];

    protected function casts(): array
    {
        return [
            'appointment_date' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
