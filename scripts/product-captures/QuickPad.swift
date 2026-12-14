import AppKit

@MainActor
func run() throws {
    let output = URL(fileURLWithPath: CommandLine.arguments[1])
    let fixtures = URL(fileURLWithPath: CommandLine.arguments[2])
    let application = NSApplication.shared
    application.setActivationPolicy(.prohibited)
    application.finishLaunching()
    let controller = MainWindowController()
    let win = controller.window!
    win.appearance = NSAppearance(named: .aqua)
    win.setContentSize(NSSize(width: 1240, height: 650))
    controller.openURLs([fixtures.appendingPathComponent("Field Notes.txt"), fixtures.appendingPathComponent("Survey.json")])
    controller.switchToDocument(at: 0)
    try capture(win, name: "main", output: output)
    controller.splitVC.editorView.showFind()
    try capture(win, name: "find", output: output)
    controller.splitVC.editorView.closeFindBar()
    controller.switchToDocument(at: 1)
    try capture(win, name: "json", output: output)
    controller.openURLs([fixtures.appendingPathComponent("Samples.csv")])
    try capture(win, name: "csv", output: output)
    for (file, label) in [
        ("Project.md", "markdown"), ("Capture.yaml", "yaml"), ("Manifest.xml", "xml"),
        ("Capture.toml", "toml"), ("Summary.html", "html")
    ] {
        win.appearance = NSAppearance(named: .aqua)
        controller.openURLs([fixtures.appendingPathComponent(file)])
        pump(win, 0.6)
        try capture(win, name: label, output: output)
    }
}
try MainActor.assumeIsolated { try run() }
