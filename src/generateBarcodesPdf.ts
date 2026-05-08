import jsPDF from 'jspdf'
import JsBarcode from 'jsbarcode'

interface Item {
  description: string
  barcode: string
}

function toBarcodeDataUrl(value: string): string | null {
  try {
    const canvas = document.createElement('canvas')
    JsBarcode(canvas, value, {
      format: 'CODE128',
      width: 2,
      height: 80,
      displayValue: true,
      fontSize: 18,
      margin: 6,
      background: '#ffffff',
      lineColor: '#000000',
    })
    return canvas.toDataURL('image/png')
  } catch {
    return null
  }
}

export function generateBarcodesPdf(items: Item[]): void {
  const PAGE_W    = 210
  const PAGE_H    = 297
  const MARGIN    = 10
  const COLS      = 4
  const CELL_W    = (PAGE_W - MARGIN * 2) / COLS
  const CELL_H    = 42
  const BAR_W     = CELL_W - 6
  const BAR_H     = 22
  const PAD_X     = 3
  const PAD_TOP   = 4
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

    const dataUrl = toBarcodeDataUrl(item.barcode)
    if (dataUrl) {
      doc.addImage(dataUrl, 'PNG', x + PAD_X, y + PAD_TOP + 3, BAR_W, BAR_H)
    } else {
      doc.setFont('courier', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(100, 100, 100)
      doc.text(item.barcode, x + CELL_W / 2, y + PAD_TOP + BAR_H / 2, { align: 'center' })
    }

    col++
    if (col === COLS) { col = 0; row++ }
  }

  doc.save('barcodes.pdf')
}
