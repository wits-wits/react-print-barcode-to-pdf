import jsPDF from 'jspdf'
import QRCode from 'qrcode'

interface Item {
  description: string
  barcode: string
}

async function toQrDataUrl(value: string): Promise<string | null> {
  try {
    return await QRCode.toDataURL(value, { width: 200, margin: 1 })
  } catch {
    return null
  }
}

export async function generateQrCodesPdf(items: Item[]): Promise<void> {
  const PAGE_W      = 210
  const PAGE_H      = 297
  const MARGIN      = 10
  const COLS        = 4
  const CELL_W      = (PAGE_W - MARGIN * 2) / COLS
  const CELL_H      = 55
  const QR_SIZE     = CELL_W - 10
  const PAD_X       = 5
  const ROWS_PER_PAGE = Math.floor((PAGE_H - MARGIN * 2) / CELL_H)

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  let col = 0
  let row = 0

  for (let i = 0; i < items.length; i++) {
    const item = items[i]

    if (i > 0 && col === 0 && row === ROWS_PER_PAGE) {
      doc.addPage()
      row = 0
    }

    const x = MARGIN + col * CELL_W
    const y = MARGIN + row * CELL_H

    doc.setDrawColor(220, 220, 220)
    doc.setLineWidth(0.3)
    doc.rect(x, y, CELL_W, CELL_H, 'S')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7)
    doc.setTextColor(30, 30, 30)
    doc.text(item.description, x + PAD_X, y + 5, { maxWidth: CELL_W - PAD_X * 2 })

    const dataUrl = await toQrDataUrl(item.barcode)
    if (dataUrl) {
      doc.addImage(dataUrl, 'PNG', x + PAD_X, y + 8, QR_SIZE, QR_SIZE)
    }

    col++
    if (col === COLS) { col = 0; row++ }
  }

  doc.save('qrcodes.pdf')
}
