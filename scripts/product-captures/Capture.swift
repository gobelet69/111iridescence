import AppKit

@MainActor
func pump(_ window: NSWindow, _ seconds: Double = 0.18) {
    autoreleasepool {
        window.contentView?.layoutSubtreeIfNeeded()
        window.contentView?.displayIfNeeded()
        RunLoop.current.run(until: Date().addingTimeInterval(seconds))
    }
}

@MainActor
func capture(_ window: NSWindow, name: String, output: URL) throws {
    for (mode, appearance) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
        window.appearance = NSAppearance(named: appearance)
        pump(window, 0.7)
        let chrome = window.contentView!.superview!
        chrome.layoutSubtreeIfNeeded()
        let pixels = chrome.bitmapImageRepForCachingDisplay(in: chrome.bounds)!
        chrome.cacheDisplay(in: chrome.bounds, to: pixels)
        try pixels.representation(using: .png, properties: [:])!.write(to: output.appendingPathComponent("\(name)-\(mode).png"))
    }
}
