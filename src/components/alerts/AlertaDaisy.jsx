function AlertaDaisy({ mensaje, tipo = 'info', onCerrar }) {
    if (!mensaje) return null;
  
    const variantes = {
      info: 'alert-info',
      exito: 'alert-success',
      aviso: 'alert-warning',
      error: 'alert-error',
    };
  
    const claseTipo = variantes[tipo] || variantes.info;
  
    return (
      <div
        role="alert"
        className={`alert ${claseTipo} alert-soft rounded-2xl text-sm font-medium flex items-center justify-between gap-3`}
      >
        <span>{mensaje}</span>
        {onCerrar && (
          <button
            type="button"
            onClick={onCerrar}
            className="btn btn-ghost btn-xs btn-circle"
            aria-label="Cerrar alerta"
          >
            ✕
          </button>
        )}
      </div>
    );
  }
  
  export default AlertaDaisy;
  