CICS FRONTEND REACT CONVERSION

Copy these files into your existing Laravel project:

1) resources/js/pages/appointments/index.tsx
2) resources/css/cics.css

Then add this import near the top of resources/js/app.tsx:
import '../css/cics.css';

Do not replace app.tsx. Only add the import.

The React page expects Laravel Inertia props:
- appointments: array of appointment records
- filters: { search, status }

It expects these Laravel routes to be created in the backend step:
GET     /appointments
POST    /appointments
PUT     /appointments/{appointment}
DELETE  /appointments/{appointment}
PATCH   /appointments/{appointment}/status

The backend routes/controller/database have not yet been added. Until they are added, the page will not load appointment data or save records.
