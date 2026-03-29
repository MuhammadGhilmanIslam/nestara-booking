import { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type, exiting: false }])
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 300)
    }, 3000)
  }, [])

  const removeToast = (id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 300)
  }

  const icons = {
    success: <CheckCircle size={20} />,
    error: <XCircle size={20} />,
    info: <Info size={20} />,
    warning: <AlertTriangle size={20} />,
  }

  const colors = {
    success: { bg: '#E8F8F0', border: '#0D9B5C', text: '#065F38', icon: '#0D9B5C' },
    error: { bg: '#FDE8E8', border: '#E84855', text: '#9B1C1C', icon: '#E84855' },
    info: { bg: '#E8F0FE', border: '#2A5C8E', text: '#1A3C5E', icon: '#2A5C8E' },
    warning: { bg: '#FFF8E6', border: '#E8A838', text: '#7C5A10', icon: '#C17A15' },
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{
        position: 'fixed', top: 20, right: 20, zIndex: 10000,
        display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 400,
      }}>
        {toasts.map(toast => {
          const c = colors[toast.type] || colors.info
          return (
            <div key={toast.id} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 16px',
              background: c.bg, borderLeft: `4px solid ${c.border}`,
              borderRadius: 8, boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
              animation: toast.exiting ? 'slideOutRight 0.3s ease forwards' : 'slideInRight 0.3s ease',
              color: c.text, fontSize: 14, fontWeight: 500,
            }}>
              <span style={{ color: c.icon, flexShrink: 0 }}>{icons[toast.type]}</span>
              <span style={{ flex: 1 }}>{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} style={{
                background: 'none', border: 'none', color: c.text, cursor: 'pointer',
                padding: 2, flexShrink: 0, opacity: 0.6,
              }}>
                <X size={16} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
