use std::env;

/// Which Os clipboard backend we should talk to.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ClipboardBackend {
    /// Native wayhland session  - use the 'wl-clipboard' tools (wl-paste / wl-copy)
    Wayland,
    /// Everything else: X11 on Linux, macOS, Windows — use arboard / clipboard-master.
    Native,
}

/// Decide the backend once at runtime, from the environment.
pub fn detect_backend() -> ClipboardBackend {
    // A Wayland compositor exports WAYLKAND_DISPLAY (e.g. " wayland-1")
    // IF it's present and non=empty we're on Wayland.

    backend_for(env::var("WAYLAND_DISPLAY").ok().as_deref())
}

/// The backend for a given `WAYLAND_DISPLAY` value, kept apart from the
/// environment so tests don't race on a process-wide variable.
fn backend_for(wayland_display: Option<&str>) -> ClipboardBackend {
    match wayland_display {
        Some(val) if !val.is_empty() => ClipboardBackend::Wayland,
        _ => ClipboardBackend::Native,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wayland_display_set_selects_wayland() {
        assert_eq!(backend_for(Some("wayland-1")), ClipboardBackend::Wayland);
    }

    #[test]
    fn empty_wayland_display_selects_native() {
        assert_eq!(backend_for(Some("")), ClipboardBackend::Native);
    }

    #[test]
    fn missing_wayland_display_selects_native() {
        assert_eq!(backend_for(None), ClipboardBackend::Native);
    }
}
