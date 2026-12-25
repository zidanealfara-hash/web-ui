let dotNetHelper = null;
let handleUserAction = null;
let idleTimer = null;
let lastActivityAt = Date.now();
let idleTimeoutMilliseconds = 0;
let idleNotificationSent = false;
const lastActivityStorageKey = "paymentHubLastActivityAt";

export function initializeUserActionTracking(dotNetRef, timeoutMilliseconds) {
    disposeUserActionTracking();

    dotNetHelper = dotNetRef;
    idleTimeoutMilliseconds = timeoutMilliseconds;
    idleNotificationSent = false;

    // Membaca aktivitas terakhir dari localStorage saat inisialisasi
    const storedLastActivityAt = Number.parseInt(
        window.localStorage.getItem(lastActivityStorageKey) ?? "",
        10);

    if (Number.isFinite(storedLastActivityAt) && storedLastActivityAt > 0) {
        lastActivityAt = storedLastActivityAt;
    } else {
        lastActivityAt = Date.now();
        window.localStorage.setItem(lastActivityStorageKey, lastActivityAt.toString());
    }

    const notifyIdle = () => {
        if (!idleNotificationSent && dotNetHelper) {
            idleNotificationSent = true;
            dotNetHelper.invokeMethodAsync("OnIdleTimeout");
        }
    };

    handleUserAction = () => {
        if (Date.now() - lastActivityAt >= idleTimeoutMilliseconds) {
            notifyIdle();
            return;
        }

        lastActivityAt = Date.now();
        window.localStorage.setItem(lastActivityStorageKey, lastActivityAt.toString());
    };

    // Mengecek aktivitas user
    ["mousemove", "mousedown", "keydown", "touchstart", "scroll"].forEach(eventName =>
        window.addEventListener(eventName, handleUserAction, { passive: true }));

    idleTimer = window.setInterval(() => {
        if (Date.now() - lastActivityAt >= idleTimeoutMilliseconds)
            notifyIdle();
    }, 1000);

    if (Date.now() - lastActivityAt >= idleTimeoutMilliseconds)
        notifyIdle();
}

export function disposeUserActionTracking() {
    if (handleUserAction) {
        ["mousemove", "mousedown", "keydown", "touchstart", "scroll"].forEach(eventName =>
            window.removeEventListener(eventName, handleUserAction));
    }

    if (idleTimer)
        window.clearInterval(idleTimer);

    handleUserAction = null;
    idleTimer = null;
    dotNetHelper = null;
}
