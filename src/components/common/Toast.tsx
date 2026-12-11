import type { Toast as ToastData } from "@/types/toast";

export default function Toast({ toast, loggedIn }: { toast: ToastData; loggedIn: boolean }) {
  return (
    <div
      className={`toast-container ${
        loggedIn ? "toast-logged-in" : ""
      }`}
    >
      <div className="toast">
        <span role="status">{toast.message}</span>

        {toast.action && (
          <button
            type="button"
            className="toast-action"
            onClick={toast.action.onClick}
          >
            {toast.action.label}
          </button>
        )}
      </div>
    </div>
  );
}
