import { useEffect, useRef, useState } from 'react'
import JsBarcode from 'jsbarcode'
import QRCode from 'qrcode'
import { generateBarcodesPdf } from './generateBarcodesPdf'
import { generateQrCodesPdf } from './generateQrCodesPdf'

const items = [
  { description: 'Wireless Mouse',      barcode: 'WM-001-BLK'    },
  { description: 'USB-C Cable 1m',      barcode: 'USBC-100-WHT'  },
  { description: 'HDMI Adapter',        barcode: 'HDMI-AD-001'   },
  { description: 'Mechanical Keyboard', barcode: 'KB-MECH-TKL'   },
  { description: 'Monitor Stand',       barcode: 'MNTR-STND-01'  },
  { description: 'Webcam HD 1080p',     barcode: 'WC-1080P-USB'  },
  { description: 'USB Hub 4-Port',      barcode: 'USBHUB-4P-BK'  },
  { description: 'Laptop Stand',        barcode: 'LPTOP-STD-01'  },
  { description: 'Mousepad XL',         barcode: 'MPAD-XL-GRY'   },
]

function BarcodeImage({ value }: { value: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (ref.current) {
      JsBarcode(ref.current, value, {
        format: 'CODE128',
        width: 1.5,
        height: 50,
        displayValue: true,
        fontSize: 12,
        margin: 4,
      })
    }
  }, [value])

  return <svg ref={ref} className="w-full" />
}

function QrImage({ value }: { value: string }) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    QRCode.toDataURL(value, { width: 120, margin: 1 }).then(setSrc).catch(() => {})
  }, [value])

  return src ? <img src={src} alt={value} className="w-24 h-24" /> : null
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Items</h1>
          <div className="flex gap-3">
            <button
              onClick={() => generateBarcodesPdf(items)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors"
            >
              Print Barcodes to PDF
            </button>
            <button
              onClick={() => generateQrCodesPdf(items)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors"
            >
              Print QR Codes to PDF
            </button>
          </div>
        </div>

        <table className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="text-left px-4 py-3 w-1/4">Description</th>
              <th className="text-left px-4 py-3 w-1/4">Barcode</th>
              <th className="text-left px-4 py-3 w-1/4">Barcode Image</th>
              <th className="text-left px-4 py-3 w-1/4">QR Code</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={item.barcode} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3 text-gray-800 font-medium align-middle">{item.description}</td>
                <td className="px-4 py-3 text-gray-500 font-mono text-sm align-middle">{item.barcode}</td>
                <td className="px-4 py-2 align-middle">
                  <BarcodeImage value={item.barcode} />
                </td>
                <td className="px-4 py-2 align-middle">
                  <QrImage value={item.barcode} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
