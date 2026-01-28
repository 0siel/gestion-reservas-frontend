import { ElementRef, AfterViewInit, Component, OnInit, ViewChild, ChangeDetectorRef,NgZone } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HuespedRequest, HuespedResponse } from '../../models/Huesped';
import { HuespedesService } from '../../services/huespedes.service';
import Swal from 'sweetalert2';
import { Auth } from '../../services/auth';
import { Roles } from '../../constants/Roles';

declare var bootstrap: any;

@Component({
  selector: 'app-huespedes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './huespedes.html',
  styleUrl: './huespedes.css',
})
export class Huespedes implements OnInit, AfterViewInit {

  isEditing: boolean = false;
  selectedHuesped: HuespedResponse | null = null;
  showActions: boolean = false;
  listadoHuespedes: HuespedResponse[] = []; // Única variable para la tabla
  huespedForm: FormGroup;
  modalText: string = 'Registrar Huesped';
  
  @ViewChild('huespedModalRef') huespedModalEl!: ElementRef;
  private modalInstance: any;

  constructor(
    private fb: FormBuilder, 
    private huespedesService: HuespedesService,
    private authService: Auth,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone) {
    this.huespedForm = this.fb.group({
      id: [null],
      nombre: ['', [Validators.required, Validators.maxLength(100), Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$')]],
      apellidoPaterno: ['', [Validators.required, Validators.maxLength(100), Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$')]], 
      apellidoMaterno: ['', [Validators.required, Validators.maxLength(100), Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$')]], 
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], 
      documento: ['', [Validators.required, Validators.maxLength(50)]],
      nacionalidad: ['', [Validators.required, Validators.maxLength(50)]]
    });
  }

  ngOnInit(): void {
    this.listarHuespedes();
    if(this.authService.hasRole(Roles.ADMIN)) {
      this.showActions = true;
    }
  }

  ngAfterViewInit(): void {
    if (this.huespedModalEl) {
      this.modalInstance = new bootstrap.Modal(this.huespedModalEl.nativeElement, { 
        keyboard: false 
      });
    }
  }

  listarHuespedes(): void {
    this.huespedesService.getHuespedes().subscribe({
      next: resp => {
        // Asignación directa: Angular detectará el cambio de referencia y renderizará la tabla
        this.listadoHuespedes = resp;
        console.table(this.listadoHuespedes);
        this.cdr.detectChanges();
      },
      error: err => console.error('Error al obtener huéspedes:', err)
    });
  }

  toggleForm(): void {
    this.resetForm();
    this.modalText = 'Registrar Huesped';
    this.ngZone.run(() => {
      this.modalInstance?.show();
    });
  }

  editHuesped(huesped: HuespedResponse): void {
    this.isEditing = true;
    this.selectedHuesped = huesped;
    this.modalText = 'Editando Huesped';
    this.huespedForm.patchValue(huesped);
    this.modalInstance?.show();
  }

  onSubmit(): void {
    if (this.huespedForm.invalid) {
      this.huespedForm.markAllAsTouched();

      return;
    }

    // Extraemos el id y el resto de los datos por separado (Desestructuración)
    const { id, ...huespedData } = this.huespedForm.value;

    if (this.isEditing && this.selectedHuesped) {
      const idActual = this.selectedHuesped.id;
      this.huespedesService.putHuesped(huespedData, idActual).subscribe({
        next: (updatedHuesped) => {
          const index = this.listadoHuespedes.findIndex(h => h.id === idActual);
          if (index !== -1) {
            this.listadoHuespedes[index] = updatedHuesped;
            // Forzamos actualización de referencia para que el @for reaccione
            this.listadoHuespedes = [...this.listadoHuespedes];
          }

          Swal.fire('Actualizado', 'Huésped actualizado correctamente', 'success');
          this.modalInstance?.hide();
        }
      });
    } else {
      this.huespedesService.postHuesped(huespedData).subscribe({
        next: (nuevoHuesped) => {
          // Agregamos al inicio y actualizamos referencia
          this.listadoHuespedes = [nuevoHuesped, ...this.listadoHuespedes];
          Swal.fire('Registrado', 'Huésped guardado con éxito', 'success');
          this.modalInstance?.hide();
        }
      });
    }
  }

  resetForm(): void {
    this.huespedForm.reset();
    this.isEditing = false;
    this.selectedHuesped = null;
  }

  deleteHuesped(idHuesped: number): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción eliminará al huésped de forma permanente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.huespedesService.deleteHuesped(idHuesped).subscribe({
          next: () => {
            this.listadoHuespedes = this.listadoHuespedes.filter(h => h.id !== idHuesped);
            Swal.fire('Eliminado', 'El huésped ha sido eliminado.', 'success');
          }
        });
      }
    });
  }
}