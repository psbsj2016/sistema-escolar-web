import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import DOMPurify from 'dompurify';

// ♿ Remove foco ativo antes de abrir alertas para eliminar avisos de aria-hidden
const _swalFireOriginal = Swal.fire.bind(Swal);
Swal.fire = (...args) => {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
    }
    return _swalFireOriginal(...args);
};

window.Swal = Swal;
window.DOMPurify = DOMPurify;