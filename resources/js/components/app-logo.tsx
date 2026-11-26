
export default function AppLogo() {
    return (
        <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <span className="text-sm font-bold text-white">C</span>
            </div>

            <div className="grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-semibold">
                    CICS
                </span>
                <span className="truncate text-xs text-muted-foreground">
                    Consultation Appointment System
                </span>
            </div>
        </div>
    );
}
