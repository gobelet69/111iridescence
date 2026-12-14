import AppKit
import PDFKit

let root = URL(fileURLWithPath: CommandLine.arguments[1])
let folder = root.appendingPathComponent("Field Notes")
try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
let subfolder = folder.appendingPathComponent("Methods")
try FileManager.default.createDirectory(at: subfolder, withIntermediateDirectories: true)

func page(title: String, subtitle: String, paragraphs: [String], raster: Bool = false) -> PDFPage {
    let size = NSSize(width: 612, height: 792)
    let view = NSView(frame: NSRect(origin: .zero, size: size))
    func label(_ text: String, at x: CGFloat, _ y: CGFloat, font: NSFont, width: CGFloat, height: CGFloat) {
        let field = NSTextField(wrappingLabelWithString: text)
        field.frame = NSRect(x: x, y: y, width: width, height: height)
        field.font = font
        field.textColor = .black
        view.addSubview(field)
    }
    view.wantsLayer = true
    view.layer?.backgroundColor = NSColor.white.cgColor
    label(subtitle, at: 56, 706, font: .monospacedSystemFont(ofSize: 12, weight: .medium), width: 500, height: 20)
    label(title, at: 56, 630, font: NSFont(name: "Georgia", size: 33) ?? .systemFont(ofSize: 33), width: 500, height: 60)
    for (index, paragraph) in paragraphs.enumerated() {
        label(paragraph, at: 56, CGFloat(530 - index * 80), font: .systemFont(ofSize: 17), width: 500, height: 65)
    }
    let white = NSBox(frame: view.bounds)
    white.boxType = .custom
    white.borderColor = .clear
    white.fillColor = .white
    view.addSubview(white, positioned: .below, relativeTo: nil)
    if raster {
        let bitmap = view.bitmapImageRepForCachingDisplay(in: view.bounds)!
        view.cacheDisplay(in: view.bounds, to: bitmap)
        let image = NSImage(size: size)
        image.addRepresentation(bitmap)
        return PDFPage(image: image)!
    }
    return PDFDocument(data: view.dataWithPDF(inside: view.bounds))!.page(at: 0)!
}

func document(_ file: URL, title: String, paragraphs: [String]) {
    let pdf = PDFDocument()
    pdf.insert(page(title: title, subtitle: "COASTAL MATERIALS LAB    /    FIELD NOTES", paragraphs: paragraphs), at: 0)
    pdf.insert(page(title: "Methods and follow-up", subtitle: "COASTAL MATERIALS LAB    /    DISCUSSION", paragraphs: [
        "Repeat surface measurements at the same tide level.",
        "Check the surface profile along the north jetty before the next sampling round."
    ]), at: 1)
    precondition(pdf.write(to: file))
}

document(folder.appendingPathComponent("Research Notes.pdf"), title: "Research Notes", paragraphs: [
    "The coastal survey compares surface texture at the north jetty and along the outer bank.",
    "Record surface temperature alongside each sample. Compare wet and dry measurements separately."
])
document(folder.appendingPathComponent("Surface Studies.pdf"), title: "Surface Studies", paragraphs: [
    "Surface preparation changes the way the samples retain water.",
    "Compare the grain size and surface profile across the three stations.",
    "Photograph each surface before cleaning and repeat after the next tide."
])
document(subfolder.appendingPathComponent("Sampling Protocol.pdf"), title: "Sampling Protocol", paragraphs: [
    "Use the same surface sampling interval at every station.",
    "Record the sample time, station code, wind and tide before collecting water."
])
let scan = PDFDocument()
scan.insert(page(title: "Field notebook", subtitle: "FORM C-04    /    SHORELINE SURVEY", paragraphs: [
    "North jetty. Low tide at 06:42. Wind from the southwest.",
    "The surface at station N02 was damp. Collect a fresh sample at the next low tide.",
    "Check the outer-bank station before replacing the depth marker.",
    "Retain the original sheet with the spring survey records."
], raster: true), at: 0)
precondition(scan.write(to: folder.appendingPathComponent("Scan Archive.pdf")))

let lab = root.appendingPathComponent("Lab Methods")
try FileManager.default.createDirectory(at: lab, withIntermediateDirectories: true)
document(lab.appendingPathComponent("Instrument Checklist.pdf"), title: "Instrument Checklist", paragraphs: [
    "Inspect the handheld meter, batteries and sample containers.",
    "Record each sensor reading using the same measurement interval."
])
