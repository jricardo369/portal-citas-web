import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from 'src/app/services/util.service';
import { Paciente } from 'src/model/paciente';
import { PaginationManager } from 'src/util/pagination';
import { DialogoPagoComponent } from './../dialogo-pago/dialogo-pago.component';
import { Pago } from './../../../model/pago';
import { PagosService } from './../../services/pagos.service';
import { PacientesService } from 'src/app/services/pacientes.service';
import { ReportesService } from './../../services/reportes.service';
import { ReporteMovimiento } from './../../../model/reporteMovimiento';
import { Usuario } from './../../../model/usuario';
import { Pipe, PipeTransform } from '@angular/core';

@Component({
  selector: 'app-pagos',
  templateUrl: './pagos.component.html',
  styleUrls: ['./pagos.component.scss']
})
export class PagosComponent implements OnInit {

	sociedad;
	inicio: boolean = true;
	cargando: boolean = false;
	esPaciente: boolean = false;
	titulo: string = "";
	conData: boolean = false;
	pacientes: Paciente[] = [];
	paciente: Paciente = new Paciente();
	reporteMovimiento: ReporteMovimiento = {saldo: 0, totalAdeudos: 0, totalIngreso: 0};

	pagos: Pago[] = [];
	pagosCargos: Pago[] = [];
	pagosAbonos: Pago[] = [];
	pagosC: Pago[] = [];
	totalCargos: number;
	totalAbonos: number;
	totalSaldo: number;

	fechaInicio: string = "";
	fechaFin: string = "";

	paginacion: PaginationManager = new PaginationManager();

	constructor(
		private pagosService: PagosService,
		private pacientesService: PacientesService,
		private reportesService: ReportesService,
        activatedRoute: ActivatedRoute,
		private router: Router,
		public utilService: UtilService,
        private dialog: MatDialog) {

			let user: Usuario = JSON.parse(localStorage.getItem('objUsuario'));
			this.sociedad = user.sociedad.sociedad		

			this.fechaInicio = this.dateAsYYYYMMDD(this.obtenerPrimerDiaDeSemana(new Date(Date.now()), 0));
			this.fechaFin = this.dateAsYYYYMMDD(this.obtenerUltimoDiaDeSemana(new Date(Date.now()), 6));

			if (activatedRoute.routeConfig.path == 'pagos') {
				this.esPaciente = false;
				this.titulo = "Cobranza";
				this.obtenerPacientes();
				this.refrescar();
			}
			else if (activatedRoute.routeConfig.path == 'mis-pagos') {
				this.esPaciente = true;
				this.titulo = "Mi Cobranza";
				this.obtenerPaciente();
				
			}
		}

	ngOnInit(): void {
	}

	obtenerPrimerDiaDeSemana(hoy: Date, primerDia: number): Date {
		while (hoy.getDay() !== primerDia) {
			hoy.setDate(hoy.getDate() - 1);
		}
		return hoy;
	}

	obtenerUltimoDiaDeSemana(hoy: Date, ultimoDia: number): Date {
		while (hoy.getDay() !== ultimoDia) {
			hoy.setDate(hoy.getDate() + 1);
		}
		return hoy;
	}

	dateAsYYYYMMDD(date: Date): string {
		return '' + date.getFullYear() + '-' + this.withLeadingZeros((date.getMonth() + 1), 2) + '-' + this.withLeadingZeros((date.getDate()), 2);
	}

	withLeadingZeros(integer: number, digits: number): string {
		let n = '' + Number.parseInt('' + integer);
		for (let i = n.length; i < digits; i++) n = '0' + n;
		return n;
	}

	obtenerPacientes() {
        this.cargando = true;
        this.pacientesService
            .obtenerPacientes(this.sociedad)
            .then(pacientes => {
				this.pacientes = pacientes;
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	obtenerPaciente() {
		let usuario: Usuario = JSON.parse(localStorage.getItem('objUsuario'));		
        this.cargando = true;
        this.pacientesService
            .obtenerPaciente((usuario.paciente))
            .then(paciente => {
				this.paciente = paciente;
				console.log(this.paciente);
				this.refrescarPorPaciente();
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	obtenerReporte() {
        this.cargando = true;
        this.reportesService
            //.obtenerReporteTotalDeMovimientosDePaciente(this.paciente.idPaciente ,this.fechaInicio, this.fechaFin)
			.obtenerReporteTotalesMovimiento(this.sociedad)
            .then(reporteMovimiento => {
				this.reporteMovimiento = reporteMovimiento;
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	refrescar() {
		this.cargando = true;
		
        this.pagosService
            //.obtenerMovimientosDePacientePorFecha(this.paciente.idPaciente, this.fechaInicio, this.fechaFin)
            .obtenerTodosMovimientosPorSociedad(this.sociedad)
			.then(pagos => {
				this.pagos = pagos;
				this.pagosC = pagos;
				this.paginacion.setArray(this.pagos);
				if (pagos.length == 0) {
					this.conData = false;
				}else{
					this.conData = true;
				}
				this.inicio = false;
				console.log(this.pagos)
				this.obtenerReporte();
				
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false)

			
				
	}

	refrescarPorPaciente() {
		this.cargando = true;
		
        this.pagosService
            //.obtenerMovimientosDePacientePorFecha(this.paciente.idPaciente, this.fechaInicio, this.fechaFin)
            .obtenerMovimientosDePaciente(this.paciente.idPaciente)
			.then(pagos => {
				this.pagos = pagos;
				this.pagosC = pagos;
				this.paginacion.setArray(this.pagos);
				if (pagos.length == 0) {
					this.conData = false;
				}else{
					this.conData = true;
				}
				this.inicio = false;
				console.log(this.pagos)
				this.obtenerReporte();
				
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false)

			
				
	}

	crearPago(p: Paciente) {
		this.dialog.open(DialogoPagoComponent, {
            data: {
				paciente: p,
			},
            disableClose: true,
        }).afterClosed().toPromise().then(valor => {
            if (valor == 'creado') {
				 //if(this.paciente && this.paciente.idPaciente) {
				  this.refrescar(); 
				 //}
				}
        }).catch(reason => this.utilService.manejarError(reason));
	}

	abrirPago(idMovimiento: number) {
		this.dialog.open(DialogoPagoComponent, {
            data: {
				idMovimiento: idMovimiento,
				esPaciente: this.esPaciente
			},
            disableClose: true,
        }).afterClosed().toPromise().then(valor => {
            if (valor == 'editado') this.refrescar();
        }).catch(reason => this.utilService.manejarError(reason));
	}

	descargarPdfGeneral() {
		this.reportesService
			.obtenerPdfPagosGeneral(this.fechaInicio, this.fechaFin)
			.subscribe(
				data => {
				const file = new Blob([data], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				window.open(fileURL);
				}
			);
	}

	descargarPdfPaciente() {
		this.reportesService
			.obtenerPdfPagosPaciente(this.paciente.idPaciente, this.fechaInicio, this.fechaFin)
			.subscribe(
				data => {
				const file = new Blob([data], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				window.open(fileURL);
				}
			);
	}

	onChangePaciente(value: any) { 
		this.refrescar();
	 } 

	 buscarPaciente(event: any){
		console.log(event.target.value);
		//this.pagos = this.pagos.map(e => e).filter(e => e.paciente.nombre === event.target.value);

		if (event.target.value === '') {
			this.pagos = this.pagosC;
			this.obtenerReporte();
		  }else{
		this.pagos = this.pagos.filter((e: any) => {
			return e.paciente.nombre.includes(event.target.value);
		});

		this.pagosCargos =  this.pagos;
		this.pagosCargos = this.pagos.filter(a => a.tipoMovimiento.idTipo == 1)
		this.totalCargos = this.pagosCargos.map(({monto}) => monto).reduce((acc, value) => acc + value, 0);
		this.reporteMovimiento.totalAdeudos = this.totalCargos;

		this.pagosAbonos =  this.pagos;
		this.pagosAbonos = this.pagos.filter(a => a.tipoMovimiento.idTipo == 2)
		this.totalAbonos = this.pagosAbonos.map(({monto}) => monto).reduce((acc, value) => acc + value, 0);
		this.reporteMovimiento.totalIngreso = this.totalAbonos;

		this.totalSaldo = this.totalCargos - this.totalAbonos;
		this.reporteMovimiento.saldo = this.totalSaldo;

	}

	  }

}
