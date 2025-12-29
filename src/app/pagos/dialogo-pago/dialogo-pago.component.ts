import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PacientesService } from 'src/app/services/pacientes.service';
import { UtilService } from 'src/app/services/util.service';
import { Paciente } from './../../../model/paciente';
import { Pago } from './../../../model/pago';
import { TipoPago } from './../../../model/tipoPago';
import { MetodoPago } from './../../../model/metodoPago';
import { PagosService } from './../../services/pagos.service';

@Component({
  selector: 'app-dialogo-pago',
  templateUrl: './dialogo-pago.component.html',
  styleUrls: ['./dialogo-pago.component.css']
})
export class DialogoPagoComponent implements OnInit {

	user

	cargando: boolean = false;
	creando: boolean = false;
	esPaciente: boolean = false;
	titulo: string = '';
	sociedad;
	pago: Pago = new Pago();
	pacientes: Paciente[] = [];
	tiposPago: TipoPago[] = [];
	metodosPago: MetodoPago[] = [];
	enviarNot: boolean;
	credito: boolean;
	nuevo: boolean;
	abono: number;

	constructor(
		private pagosService: PagosService,
		private pacientesService: PacientesService,
		public utilService: UtilService,
		private dialog: MatDialog,
		public dialogRef: MatDialogRef<DialogoPagoComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any) {
			// this.tiposPago.push({ idTipo: 1, descripcion: "Cargo"});
			// this.tiposPago.push({ idTipo: 2, descripcion: "Abono"});

			console.log('espaciente:'+data.paciente);
			this.pago.fecha = this.dateAsYYYYMMDD(new Date(Date.now()));
			//console.log('fecha actual:'+this.pago.fecha);
			
			

			if (data.idMovimiento) {
				this.titulo = "Pago"
				this.creando = false;
				this.pago.idMovimiento = data.idMovimiento;
				this.esPaciente = data.esPaciente;
				this.pago.metodoPago = data.idMetodoPago;
				this.nuevo = false;
				
			} else {
				this.titulo = "Nuevo Pago";
				this.creando = true;
				this.pago.paciente = data.paciente;
				this.nuevo = true;
			}


			let user = JSON.parse(localStorage.getItem('objUsuario'));
			this.sociedad = user.sociedad.sociedad;

			this.ejecutarServicios();
			
			
		}

	ngOnInit(): void {
		this.enviarNot = false;
		this.abono = 0;
		this.credito = false;
	}

	dateAsYYYYMMDD(date: Date): string {
		return '' + date.getFullYear() + '-' + this.withLeadingZeros((date.getMonth() + 1), 2) + '-' + this.withLeadingZeros((date.getDate()), 2);
	}

	withLeadingZeros(integer: number, digits: number): string {
		let n = '' + Number.parseInt('' + integer);
		for (let i = n.length; i < digits; i++) n = '0' + n;
		return n;
	}

	ejecutarServicios() {
		let promises = [];
		promises.push(this.pacientesService.obtenerPacientes(this.sociedad));
		promises.push(this.pagosService.obtenerTiposMovimientos());
		promises.push(this.pagosService.obtenerTiposMetodosPagos());

		this.cargando = true;
		Promise
            .all(promises)
            .then(results => {
                console.log(results)
				this.pacientes = results[0];
				this.tiposPago = results[1];
				this.metodosPago = results[2];

				if (!this.creando) {
					this.refrescar();
					
				}else{
					this.pago.tipoMovimiento = this.tiposPago.find(e => e.idTipo == 1);
					this.pago.metodoPago = this.metodosPago.find(e => e.idMetodoPago == 1);
				}
            }).catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);

			
	}

	refrescar() {
		this.cargando = true;
        this.pagosService
            .obtenerMovimientoPorId(this.pago.idMovimiento)
            .then(pago => {
				this.pago = pago;

				this.pago.fecha = this.pago.fecha.split(' ')[0];

				// console.log(this.pacientes);
				if (this.pago.paciente && this.pago.paciente.idPaciente) this.pago.paciente = this.pacientes.find(e => e.idPaciente == this.pago.paciente.idPaciente);
				if (this.pago.tipoMovimiento && this.pago.tipoMovimiento.idTipo) this.pago.tipoMovimiento = this.tiposPago.find(e => e.idTipo == this.pago.tipoMovimiento.idTipo);
				if (this.pago.metodoPago && this.pago.metodoPago.idMetodoPago) this.pago.metodoPago = this.metodosPago.find(e => e.idMetodoPago == this.pago.metodoPago.idMetodoPago);
				console.log(this.pago);
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false)
	}

	crear() {
        this.cargando = true;
		console.log('Enviar not:'+this.enviarNot);
        this.pagosService
            .insertarMovimiento(this.pago,this.enviarNot,this.credito,this.abono)
            .then(pago => {
				this.cerrar('creado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	editar() {
		this.cargando = true;
        this.pagosService
            .editarMovimiento(this.pago)
            .then(pago => {
				this.cerrar('editado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
	}

	eliminar() {
		this.cargando = true;
        this.pagosService
            .eliminarMovimiento(this.pago.idMovimiento)
            .then(pago => {
				this.cerrar('editado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
	}

	cerrar(accion: string = "") { this.dialogRef.close(accion); }

	

}
