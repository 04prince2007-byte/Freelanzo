(() => {
    const listeners = new Set();
    const pendingQueue = [];
    let counter = 0;

    function dispatchToast(payload) {
        const toast = {
            id: ++counter + "-" + Date.now(),
            title: payload?.title || "Notification",
            message: payload?.message || "",
            type: payload?.type || "success",
            duration: typeof payload?.duration === "number" ? payload.duration : 4000
        };

        if (listeners.size === 0) {
            pendingQueue.push(toast);
            return toast.id;
        }
        listeners.forEach(fn => fn(toast));
        return toast.id;
    }

    window.showToast = (options, type) => {
        if (typeof options === "string") {
            return dispatchToast({ title: options, type: type || "success" });
        }
        return dispatchToast(options);
    };

    window.queueNextPageToast = options => {
        try {
            sessionStorage.setItem("pendingToast", JSON.stringify(options));
        } catch (_) {}
    };

    function createIconSvg(type) {
        if (!window.React) return null;
        const h = React.createElement;
        const svgProps = {
            width: 18,
            height: 18,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true"
        };

        if (type === "error") {
            return h(
                "svg",
                svgProps,
                h("circle", { cx: 12, cy: 12, r: 10 }),
                h("line", { x1: 15, y1: 9, x2: 9, y2: 15 }),
                h("line", { x1: 9, y1: 9, x2: 15, y2: 15 })
            );
        }
        if (type === "warning") {
            return h(
                "svg",
                svgProps,
                h("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
                h("line", { x1: 12, y1: 9, x2: 12, y2: 13 }),
                h("line", { x1: 12, y1: 17, x2: 12.01, y2: 17 })
            );
        }
        if (type === "info") {
            return h(
                "svg",
                svgProps,
                h("circle", { cx: 12, cy: 12, r: 10 }),
                h("line", { x1: 12, y1: 16, x2: 12, y2: 12 }),
                h("line", { x1: 12, y1: 8, x2: 12.01, y2: 8 })
            );
        }
        return h(
            "svg",
            svgProps,
            h("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
            h("polyline", { points: "22 4 12 14.01 9 11.01" })
        );
    }

    function ToastItem({ toast, onRemove }) {
        const h = React.createElement;
        const [leaving, setLeaving] = React.useState(false);

        const triggerClose = React.useCallback(() => {
            setLeaving(true);
            window.setTimeout(() => onRemove(toast.id), 220);
        }, [toast.id, onRemove]);

        React.useEffect(() => {
            if (toast.duration <= 0) return;
            const timer = window.setTimeout(triggerClose, toast.duration);
            return () => window.clearTimeout(timer);
        }, [toast.duration, triggerClose]);

        return h(
            "div",
            {
                className: `toast-popup toast-popup--${toast.type}${leaving ? " is-leaving" : ""}`,
                role: "status",
                "aria-live": "polite"
            },
            h("span", { className: "toast-popup__icon" }, createIconSvg(toast.type)),
            h(
                "div",
                { className: "toast-popup__body" },
                h("div", { className: "toast-popup__title" }, toast.title),
                toast.message ? h("div", { className: "toast-popup__msg" }, toast.message) : null
            ),
            h(
                "button",
                {
                    type: "button",
                    className: "toast-popup__close",
                    onClick: triggerClose,
                    "aria-label": "Close notification"
                },
                h(
                    "svg",
                    {
                        width: 14,
                        height: 14,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 2.2,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        "aria-hidden": "true"
                    },
                    h("line", { x1: 18, y1: 6, x2: 6, y2: 18 }),
                    h("line", { x1: 6, y1: 6, x2: 18, y2: 18 })
                )
            )
        );
    }

    function ToastContainer() {
        const h = React.createElement;
        const [toasts, setToasts] = React.useState([]);

        const removeToast = React.useCallback(id => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, []);

        React.useEffect(() => {
            const onToast = toast => {
                setToasts(prev => [...prev.slice(-3), toast]);
            };
            listeners.add(onToast);

            while (pendingQueue.length > 0) {
                onToast(pendingQueue.shift());
            }

            try {
                const raw = sessionStorage.getItem("pendingToast");
                if (raw) {
                    sessionStorage.removeItem("pendingToast");
                    dispatchToast(JSON.parse(raw));
                }
            } catch (_) {}

            return () => listeners.delete(onToast);
        }, []);

        if (toasts.length === 0) return null;

        return h(
            "div",
            { className: "toast-stack", "aria-label": "Notifications" },
            toasts.map(toast => h(ToastItem, { key: toast.id, toast, onRemove: removeToast }))
        );
    }

    function mountToastRoot() {
        let host = document.getElementById("toast-root");
        if (!host) {
            host = document.createElement("div");
            host.id = "toast-root";
            document.body.appendChild(host);
        }

        if (window.React && window.ReactDOM?.createRoot) {
            ReactDOM.createRoot(host).render(React.createElement(ToastContainer));
            return;
        }

        // Fallback if React CDN is unavailable (e.g., offline)
        const fallbackStack = document.createElement("div");
        fallbackStack.className = "toast-stack";
        host.appendChild(fallbackStack);

        const renderFallback = toast => {
            const item = document.createElement("div");
            item.className = `toast-popup toast-popup--${toast.type}`;
            item.setAttribute("role", "status");

            const body = document.createElement("div");
            body.className = "toast-popup__body";
            const title = document.createElement("div");
            title.className = "toast-popup__title";
            title.textContent = toast.title;
            body.appendChild(title);
            if (toast.message) {
                const msg = document.createElement("div");
                msg.className = "toast-popup__msg";
                msg.textContent = toast.message;
                body.appendChild(msg);
            }

            const close = document.createElement("button");
            close.type = "button";
            close.className = "toast-popup__close";
            close.setAttribute("aria-label", "Close notification");
            close.textContent = "×";
            const dismiss = () => item.remove();
            close.addEventListener("click", dismiss);

            item.append(body, close);
            fallbackStack.appendChild(item);
            if (toast.duration > 0) window.setTimeout(dismiss, toast.duration);
        };

        listeners.add(renderFallback);
        while (pendingQueue.length > 0) renderFallback(pendingQueue.shift());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountToastRoot);
    } else {
        mountToastRoot();
    }
})();
