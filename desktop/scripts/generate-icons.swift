import AppKit
import CoreGraphics
import Foundation

func makeBitmapContext(width: Int, height: Int) -> CGContext {
    let colorSpace = CGColorSpaceCreateDeviceRGB()
    let bitmapInfo = CGImageAlphaInfo.premultipliedLast.rawValue
    guard let ctx = CGContext(
        data: nil,
        width: width,
        height: height,
        bitsPerComponent: 8,
        bytesPerRow: width * 4,
        space: colorSpace,
        bitmapInfo: bitmapInfo
    ) else {
        fatalError("Failed to create CGContext")
    }
    ctx.setAllowsAntialiasing(true)
    ctx.setShouldAntialias(true)
    return ctx
}

func savePNG(_ ctx: CGContext, to path: String) {
    guard let image = ctx.makeImage() else {
        fatalError("Failed to make CGImage")
    }
    let url = URL(fileURLWithPath: path)
    let dir = url.deletingLastPathComponent()
    try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
    let rep = NSBitmapImageRep(cgImage: image)
    guard let data = rep.representation(using: .png, properties: [:]) else {
        fatalError("Failed to encode PNG")
    }
    try! data.write(to: url)
}

func color(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat, _ a: CGFloat = 1.0) -> CGColor {
    CGColor(srgbRed: r / 255.0, green: g / 255.0, blue: b / 255.0, alpha: a)
}

func drawAppIcon(to path: String) {
    let size = 1024
    let ctx = makeBitmapContext(width: size, height: size)
    let cs = CGColorSpaceCreateDeviceRGB()

    // Clear transparent canvas
    ctx.clear(CGRect(x: 0, y: 0, width: size, height: size))

    // macOS HIG squircle bounds
    let sqRect = CGRect(x: 100, y: 100, width: 824, height: 824)
    let sqPath = CGPath(roundedRect: sqRect, cornerWidth: 185, cornerHeight: 185, transform: nil)

    // Soft outer drop shadow
    ctx.saveGState()
    ctx.setShadow(offset: CGSize(width: 0, height: -18), blur: 36, color: color(2, 6, 23, 0.36))
    ctx.addPath(sqPath)
    ctx.setFillColor(color(15, 23, 42, 1.0))
    ctx.fillPath()
    ctx.restoreGState()

    // Clip to squircle and draw deep slate gradient
    ctx.saveGState()
    ctx.addPath(sqPath)
    ctx.clip()

    let bgColors = [color(30, 41, 59), color(15, 23, 42)] as CFArray
    let bgGrad = CGGradient(colorsSpace: cs, colors: bgColors, locations: [0.0, 1.0])!
    ctx.drawLinearGradient(
        bgGrad,
        start: CGPoint(x: 512, y: 924),
        end: CGPoint(x: 512, y: 100),
        options: []
    )

    // Subtle icy-sky radial glow near top center
    let glowColors = [color(56, 189, 248, 0.24), color(56, 189, 248, 0.0)] as CFArray
    let glowGrad = CGGradient(colorsSpace: cs, colors: glowColors, locations: [0.0, 1.0])!
    ctx.drawRadialGradient(
        glowGrad,
        startCenter: CGPoint(x: 512, y: 760),
        startRadius: 0,
        endCenter: CGPoint(x: 512, y: 720),
        endRadius: 520,
        options: [.drawsAfterEndLocation]
    )

    // Subtle inner rim highlight
    ctx.addPath(sqPath)
    ctx.setStrokeColor(color(226, 232, 240, 0.14))
    ctx.setLineWidth(6)
    ctx.strokePath()

    // Sculpted keyboard deck
    let kbRect = CGRect(x: 212, y: 322, width: 600, height: 368)
    let kbPath = CGPath(roundedRect: kbRect, cornerWidth: 56, cornerHeight: 56, transform: nil)

    ctx.saveGState()
    ctx.setShadow(offset: CGSize(width: 0, height: -18), blur: 32, color: color(2, 6, 23, 0.55))
    ctx.addPath(kbPath)
    ctx.setFillColor(color(241, 245, 249))
    ctx.fillPath()
    ctx.restoreGState()

    ctx.saveGState()
    ctx.addPath(kbPath)
    ctx.clip()
    let kbColors = [color(248, 250, 252), color(218, 228, 240)] as CFArray
    let kbGrad = CGGradient(colorsSpace: cs, colors: kbColors, locations: [0.0, 1.0])!
    ctx.drawLinearGradient(
        kbGrad,
        start: CGPoint(x: 512, y: kbRect.maxY),
        end: CGPoint(x: 512, y: kbRect.minY),
        options: []
    )
    ctx.restoreGState()

    // Subtle keyboard bevel stroke
    ctx.addPath(kbPath)
    ctx.setStrokeColor(color(255, 255, 255, 0.8))
    ctx.setLineWidth(4)
    ctx.strokePath()

    // Keycap helper (origin bottom-left)
    func drawKey(_ rect: CGRect, fill: CGColor, shadowAlpha: CGFloat = 0.22) {
        let p = CGPath(roundedRect: rect, cornerWidth: 15, cornerHeight: 15, transform: nil)
        ctx.saveGState()
        ctx.setShadow(offset: CGSize(width: 0, height: -4), blur: 6, color: color(15, 23, 42, shadowAlpha))
        ctx.addPath(p)
        ctx.setFillColor(fill)
        ctx.fillPath()
        ctx.restoreGState()

        ctx.addPath(p)
        ctx.setStrokeColor(color(255, 255, 255, 0.16))
        ctx.setLineWidth(2)
        ctx.strokePath()
    }

    let darkKey = color(30, 41, 59)
    let midKey = color(51, 65, 85)
    let accentKey = color(56, 189, 248)

    // Row 1 (top row inside keyboard): 6 uniform keys
    let padX: CGFloat = 252
    let gap: CGFloat = 16
    let keyH: CGFloat = 68
    let row1Y: CGFloat = 582
    let keyW6: CGFloat = (520 - gap * 5) / 6.0
    for i in 0..<6 {
        let x = padX + CGFloat(i) * (keyW6 + gap)
        drawKey(CGRect(x: x, y: row1Y, width: keyW6, height: keyH), fill: darkKey)
    }

    // Row 2 (middle row): staggered feel, 5 keys + 1 sky-blue accent Enter/Highlight key
    let row2Y: CGFloat = 492
    let row2Widths: [CGFloat] = [88, 72, 72, 72, 72, 64]
    var curX = padX
    for (idx, w) in row2Widths.enumerated() {
        let fill = idx == 5 ? accentKey : (idx == 0 ? midKey : darkKey)
        drawKey(CGRect(x: curX, y: row2Y, width: w, height: keyH), fill: fill)
        curX += w + gap
    }

    // Row 3 (bottom row): left mod, wide spacebar, right two mods
    let row3Y: CGFloat = 398
    drawKey(CGRect(x: padX, y: row3Y, width: 92, height: keyH), fill: midKey)
    drawKey(CGRect(x: padX + 92 + gap, y: row3Y, width: 292, height: keyH), fill: darkKey)
    drawKey(CGRect(x: padX + 92 + gap + 292 + gap, y: row3Y, width: 104, height: keyH), fill: midKey)

    // Tiny icy light bar at bottom of keyboard (nod to bottom typing glow)
    let barRect = CGRect(x: 342, y: 242, width: 340, height: 14)
    let barPath = CGPath(roundedRect: barRect, cornerWidth: 7, cornerHeight: 7, transform: nil)
    ctx.saveGState()
    ctx.setShadow(offset: .zero, blur: 18, color: color(56, 189, 248, 0.7))
    ctx.addPath(barPath)
    ctx.setFillColor(color(125, 211, 252, 0.92))
    ctx.fillPath()
    ctx.restoreGState()

    ctx.restoreGState()
    savePNG(ctx, to: path)
}

func drawTrayTemplateIcon(to path: String) {
    let size = 44
    let ctx = makeBitmapContext(width: size, height: size)
    ctx.clear(CGRect(x: 0, y: 0, width: size, height: size))

    let black = color(0, 0, 0, 1.0)
    // Outer rounded keyboard frame: 36x24 centered in 44x44
    let frameRect = CGRect(x: 4.5, y: 10.5, width: 35.0, height: 23.0)
    let framePath = CGPath(roundedRect: frameRect, cornerWidth: 4.5, cornerHeight: 4.5, transform: nil)
    ctx.addPath(framePath)
    ctx.setStrokeColor(black)
    ctx.setLineWidth(2.8)
    ctx.strokePath()

    // Keycaps row 1 (top inside frame)
    ctx.setFillColor(black)
    for i in 0..<5 {
        let kx = 8.5 + CGFloat(i) * 5.8
        let p = CGPath(roundedRect: CGRect(x: kx, y: 26.0, width: 3.8, height: 3.4), cornerWidth: 1.0, cornerHeight: 1.0, transform: nil)
        ctx.addPath(p)
        ctx.fillPath()
    }

    // Keycaps row 2 (middle)
    for i in 0..<4 {
        let kx = 10.4 + CGFloat(i) * 6.2
        let p = CGPath(roundedRect: CGRect(x: kx, y: 20.6, width: 4.2, height: 3.4), cornerWidth: 1.0, cornerHeight: 1.0, transform: nil)
        ctx.addPath(p)
        ctx.fillPath()
    }

    // Spacebar row (bottom)
    let spacePath = CGPath(roundedRect: CGRect(x: 11.5, y: 14.8, width: 21.0, height: 3.4), cornerWidth: 1.4, cornerHeight: 1.4, transform: nil)
    ctx.addPath(spacePath)
    ctx.fillPath()

    savePNG(ctx, to: path)
}

let args = CommandLine.arguments
let scriptDir = URL(fileURLWithPath: args[0]).deletingLastPathComponent()
let desktopDir = scriptDir.deletingLastPathComponent()
let appIconPath = scriptDir.appendingPathComponent("icon-source.png").path
let trayIconPath = desktopDir.appendingPathComponent("src-tauri/icons/tray.png").path

drawAppIcon(to: appIconPath)
drawTrayTemplateIcon(to: trayIconPath)
print("Generated:", appIconPath)
print("Generated:", trayIconPath)
