import AppKit
import PDFKit

@MainActor
func run() throws {
    let output = URL(fileURLWithPath: CommandLine.arguments[2])
    let workspace = URL(fileURLWithPath: CommandLine.arguments[3])
    let application = NSApplication.shared
    application.setActivationPolicy(.prohibited)
    application.finishLaunching()
    let settings = SettingsManager.shared
    settings.rememberRecents = true
    settings.restoreWorkspaceDocument = false
    settings.restoreWorkspaceTabs = false
    settings.restoreReadingPos = false
    settings.documentTabsEnabled = true
    settings.deepWorkspaceSearch = true
    let app = AppDelegate()
    app.applicationDidFinishLaunching(Notification(name: NSApplication.didFinishLaunchingNotification))
    let win = app.window!
    win.setContentSize(NSSize(width: 1180, height: 720))
    app.openFolder(at: workspace)
    app.openFile(at: workspace.appendingPathComponent("Research Notes.pdf"), fromWorkspaceSidebar: true)
    app.openFile(at: workspace.appendingPathComponent("Surface Studies.pdf"), fromWorkspaceSidebar: true)
    precondition(app.tabManager.tabCount == 2)
    app.toggleRightSidebar(nil)
    app.switchSidebarToIndex(0)
    try capture(win, name: "workspace", output: output)
    app.switchSidebarToIndex(2)
    if let scope = app.pdfSearchController.searchField.searchMenuTemplate?.items.first(where: { $0.tag == 2 }),
       let action = scope.action {
        NSApp.sendAction(action, to: scope.target, from: scope)
    }
    let query = "surface"
    app.pdfSearchController.performSearch(query)
    pump(win, 1.4)
    try capture(win, name: "search", output: output)
    app.pdfView.clearSelection()
    if let document = app.pdfView.document,
       let page = document.page(at: 0),
       let selection = document.findString("Surface preparation", withOptions: [.caseInsensitive]).first {
        app.pdfView.setCurrentSelection(selection, animate: false)
        precondition(AnnotationsManager.addAnnotationToSelection(
            in: app.pdfView, type: .highlight, noteText: "Review the surface preparation notes."
        ))
        app.pdfView.clearSelection()
        app.pdfView.go(to: page)
    }
    app.switchSidebarToIndex(4)
    app.refreshBookmarksView()
    try capture(win, name: "annotations", output: output)
    app.commandPalette(nil)
    try capture(app.commandPaletteController.panel, name: "palette", output: output)
    app.commandPaletteController.dismiss()
    app.toggleDocumentTabs(nil)
    app.switchSidebarToIndex(0)
    try capture(win, name: "single", output: output)
    app.homeScreenController.toggleFavorite(forPath: workspace.path, isWorkspace: true)
    for name in ["Research Notes.pdf", "Surface Studies.pdf", "Scan Archive.pdf"] {
        app.homeScreenController.toggleFavorite(forPath: workspace.appendingPathComponent(name).path)
    }
    app.openFile(at: workspace.appendingPathComponent("Scan Archive.pdf"), fromWorkspaceSidebar: true)
    app.switchSidebarToIndex(0)
    try capture(win, name: "scan", output: output)
    if let page = app.pdfView.document?.page(at: 0) {
        let result = try OCRService.recognizeText(on: page, pageIndex: 0)
        precondition(!result.text.isEmpty)
        OCRService.shared.showResultPanel(result: result, autoCopy: false)
        if let panel = OCRService.shared.resultWindow {
            try capture(panel, name: "ocr", output: output)
            panel.orderOut(nil)
        }
    }
    let methods = workspace.deletingLastPathComponent().appendingPathComponent("Lab Methods")
    app.openFolder(at: methods)
    app.homeScreenController.toggleFavorite(forPath: methods.path, isWorkspace: true)
    app.showHomeScreen(nil)
    try capture(win, name: "library", output: output)
}
try MainActor.assumeIsolated { try run() }
